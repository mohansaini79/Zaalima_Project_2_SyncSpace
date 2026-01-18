import { Router } from 'express';
import { requireAuth } from '../middleware/requireAuth.js';
import { requireWorkspaceMember } from '../middleware/requireMember.js';
import Doc from '../models/Doc.js';

const router = Router();

// ...existing routes

router.post('/:docId/snapshot', requireAuth, async (req, res) => {
  const { snapshot } = req.body;
  const d = await Doc.findById(req.params.docId);
  if (!d) return res.status(404).json({ message: 'Not found' });
  d.content = snapshot;
  d.versions.push({ snapshot, authorId: req.user.userId });
  await d.save();
  res.json({ ok: true });
});

export default router;
