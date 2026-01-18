import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { docApi } from '../api/docs';
import { socket } from '../socket';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

export default function DocsView() {
  const { workspaceId } = useParams();
  const [docs, setDocs] = useState<any[]>([]);
  const [current, setCurrent] = useState<any>(null);
  const applying = useRef(false);
  const [saved, setSaved] = useState(true);

  useEffect(() => { if (workspaceId) docApi.list(workspaceId).then(setDocs); }, [workspaceId]);

  const create = async () => {
    if (!workspaceId) return;
    const d = await docApi.create(workspaceId, 'Untitled');
    setDocs([d, ...docs]); setCurrent(d);
  };

  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p></p>',
    onUpdate: ({ editor }) => {
      if (!current || applying.current) return;
      const html = editor.getHTML();
      setSaved(false);
      socket.emit('doc:change', { docId: current._id, html });
    }
  });

  useEffect(() => {
    if (!current) return;
    socket.emit('join', { rooms: [`doc:${current._id}`] });
    const handler = (delta: any) => {
      if (delta.docId !== current._id) return;
      applying.current = true;
      editor?.commands.setContent(delta.html, false);
      applying.current = false;
    };
    socket.on('doc:change', handler);
    return () => { socket.off('doc:change', handler); };
  }, [current, editor]);

  useEffect(() => {
    if (!current || !editor) return;
    const interval = setInterval(async () => {
      const snapshot = editor.getJSON();
      await fetch(`${import.meta.env.VITE_API_URL}/docs/${current._id}/snapshot`, {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ snapshot })
      });
      setSaved(true);
    }, 15000);
    return () => clearInterval(interval);
  }, [current, editor]);

  return (
    <div className="flex gap-4">
      <div className="w-64 shrink-0 card p-3 space-y-2">
        <button className="btn w-full" onClick={create}>New Doc</button>
        {docs.map(d => (
          <button key={d._id} className={`w-full text-left p-2 rounded ${current?._id===d._id?'bg-primary/30':''}`} onClick={()=>setCurrent(d)}>{d.title}</button>
        ))}
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between">
          <div className="h2">{current?.title || 'Untitled'}</div>
          <div className={`text-sm ${saved?'text-green-400':'text-yellow-300'}`}>{saved?'Saved':'Saving...'}</div>
        </div>
        <div className="card p-4 min-h-[60vh]">
          {current ? <EditorContent editor={editor} /> : <div className="text-gray-400">Select a doc to start editing</div>}
        </div>
      </div>
    </div>
  );
}
