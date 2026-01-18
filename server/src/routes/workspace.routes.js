import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import Workspace from '../models/Workspace.js';

const router = Router();

router.post('/', requireAuth, async (req, res) => {
  const { teamId, name } = req.body;
  const ws = await Workspace.create({ teamId, name, members: [req.user.userId] });
  res.status(201).json(ws);
});

router.get('/team/:teamId', requireAuth, async (req, res) => {
  const w = await Workspace.find({ teamId: req.params.teamId });
  res.json(w);
});

router.get('/:id', requireAuth, async (req, res) => {
  const ws = await Workspace.findById(req.params.id);
  if (!ws) return res.status(404).json({ message: 'Not found' });
  res.json(ws);
});

export default router;
