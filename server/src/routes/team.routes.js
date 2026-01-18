import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import Team from '../models/Team.js';
import User from '../models/User.js';

const router = Router();

router.post('/', requireAuth, async (req, res) => {
  const { name } = req.body;
  const team = await Team.create({ name, ownerId: req.user.userId, members: [{ userId: req.user.userId, role: 'admin' }] });
  await User.findByIdAndUpdate(req.user.userId, { $push: { teams: { teamId: team._id, role: 'admin' } } });
  res.status(201).json(team);
});

router.get('/', requireAuth, async (req, res) => {
  const teams = await Team.find({ 'members.userId': req.user.userId });
  res.json(teams);
});

router.post('/:id/members', requireAuth, async (req, res) => {
  const { userId, role } = req.body;
  const team = await Team.findById(req.params.id);
  if (!team) return res.status(404).json({ message: 'Not found' });
  const isAdmin = team.members.some(m => String(m.userId) === req.user.userId && m.role === 'admin');
  if (!isAdmin) return res.status(403).json({ message: 'Forbidden' });
  if (!team.members.some(m => String(m.userId) === userId)) {
    team.members.push({ userId, role: role || 'member' });
    await team.save();
    await User.findByIdAndUpdate(userId, { $push: { teams: { teamId: team._id, role: role || 'member' } } });
  }
  res.json(team);
});

export default router;
