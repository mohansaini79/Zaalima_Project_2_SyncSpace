import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { boardApi, taskApi } from '../api/boards';
import { socket } from '../socket';
import { DndContext, useSensor, useSensors, PointerSensor, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';

export default function BoardView() {
  const { workspaceId } = useParams();
  const [boards, setBoards] = useState<any[]>([]);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 }}));

  useEffect(() => {
    if (!workspaceId) return;
    boardApi.list(workspaceId).then(setBoards);
    socket.emit('join', { rooms: [`workspace:${workspaceId}`] });
    const onMoved = (p:any) => setBoards(bs => bs.map(b => b._id===p.boardId ? applyRemoteMove(b, p) : b));
    socket.on('board:task.moved', onMoved);
    return () => socket.off('board:task.moved', onMoved);
  }, [workspaceId]);

  const board = boards[0];
  const columns = useMemo(() => board?.columns || [], [board]);

  const createBoard = async () => {
    if (!workspaceId) return;
    const b = await boardApi.create(workspaceId, 'Sprint Board');
    setBoards([b, ...boards]);
  };

  const addColumn = async (boardId: string) => {
    const col = await boardApi.addColumn(boardId, 'Todo');
    setBoards(bs => bs.map(b => b._id===boardId ? { ...b, columns: [...(b.columns||[]), col], order: [...(b.order||[]), col._id] } : b));
  };

  const addTask = async (boardId: string, columnId: string) => {
    const t = await taskApi.create(boardId, 'New task', columnId);
    setBoards(bs => bs.map(b => b._id===boardId ? {
      ...b,
      columns: b.columns.map((c:any)=> c._id===columnId ? { ...c, tasks: [...(c.tasks||[]), t] } : c)
    } : b));
    socket.emit('board:task.created', { boardId, task: t });
  };

  const onDragEnd = async (e: DragEndEvent) => {
    const activeId = String(e.active.id);
    const overId = e.over?.id ? String(e.over.id) : '';
    if (!activeId || !overId || !board) return;

    const fromCol = columns.find((c:any)=> (c.tasks||[]).some((t:any)=>t._id===activeId));
    const toCol = columns.find((c:any)=> c._id===overId) ||
                  columns.find((c:any)=> (c.tasks||[]).some((t:any)=>t._id===overId));
    if (!fromCol || !toCol) return;

    const destIndex = (toCol.tasks||[]).findIndex((t:any)=>t._id===overId);
    const newIndex = destIndex >= 0 ? destIndex : (toCol.tasks?.length || 0);

    // optimistic UI
    setBoards(bs => bs.map(b => b._id===board._id ? applyLocalMove(b, {
      taskId: activeId, fromColumnId: fromCol._id, toColumnId: toCol._id, newIndex
    }) : b));

    await taskApi.move(activeId, { fromColumnId: fromCol._id, toColumnId: toCol._id, newIndex });
    socket.emit('board:task.moved', { boardId: board._id, taskId: activeId, fromColumnId: fromCol._id, toColumnId: toCol._id, newIndex });
  };

  return (
    <div className="space-y-3">
      {!board && <button className="btn" onClick={createBoard}>New Board</button>}
      {board && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="h2">{board.name}</div>
            <button className="btn" onClick={()=>addColumn(board._id)}>Add Column</button>
          </div>
          <DndContext sensors={sensors} onDragEnd={onDragEnd}>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {columns.map((c:any) => (
                <div key={c._id} className="w-80 shrink-0 card p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold">{c.name}</div>
                    <button className="btn-ghost text-sm" onClick={()=>addTask(board._id, c._id)}>+ Task</button>
                  </div>
                  <SortableContext items={(c.tasks||[]).map((t:any)=>t._id)} strategy={verticalListSortingStrategy}>
                    <div className="space-y-2">
                      {(c.tasks||[]).map((t:any) => (
                        <div key={t._id} id={t._id} className="p-3 rounded-lg bg-white/10 hover:bg-white/15 transition">
                          <div className="font-medium">{t.title}</div>
                        </div>
                      ))}
                    </div>
                  </SortableContext>
                </div>
              ))}
            </div>
          </DndContext>
        </div>
      )}
    </div>
  );
}

function applyLocalMove(b:any, { taskId, fromColumnId, toColumnId, newIndex }: any) {
  const cols = b.columns.map((c:any) => ({ ...c, tasks: [...(c.tasks||[])] }));
  const from = cols.find((c:any)=>c._id===fromColumnId);
  const to = cols.find((c:any)=>c._id===toColumnId);
  if (!from || !to) return b;
  const idx = from.tasks.findIndex((t:any)=>t._id===taskId);
  if (idx<0) return b;
  const [task] = from.tasks.splice(idx, 1);
  to.tasks.splice(newIndex, 0, task);
  return { ...b, columns: cols };
}
function applyRemoteMove(b:any, p:any) { return applyLocalMove(b, p); }
