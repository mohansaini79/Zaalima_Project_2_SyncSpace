import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireWorkspaceMember } from '../middleware/requireMember.js';
import Board from '../models/Board.js';
import Column from '../models/Column.js';

const router = Router();

router.post('/workspace/:workspaceId', requireAuth, requireWorkspaceMember, async (req, res) => {
  const board = await Board.create({
    workspaceId: req.params.workspaceId,
    name: req.body.name || 'Board',
    columns: [],
    order: []
  });
  res.status(201).json(board);
});

router.get('/workspace/:workspaceId', requireAuth, requireWorkspaceMember, async (req, res) => {
  const boards = await Board.find({ workspaceId: req.params.workspaceId }).populate({
    path: 'columns',
    populate: { path: 'tasks' }
  });
  res.json(boards);
});

router.post('/:boardId/columns', requireAuth, async (req, res) => {
  const { name } = req.body;
  const col = await Column.create({ boardId: req.params.boardId, name: name || 'Column', order: Date.now(), tasks: [] });
  await Board.findByIdAndUpdate(req.params.boardId, { $push: { columns
