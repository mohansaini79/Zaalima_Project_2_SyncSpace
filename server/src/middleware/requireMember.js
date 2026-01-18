import Workspace from '../models/Workspace.js';
import Team from '../models/Team.js';

export async function requireWorkspaceMember(req, res, next) {
  try {
    const wsId = req.params.workspaceId || req.params.id || req.body.workspaceId || req.query.workspaceId;
    if (!wsId) return res.status(400).json({ message: 'workspaceId required' });
    const ws = await Workspace.findById(wsId);
    if (!ws) return res.status(404).json({ message: 'Workspace not found' });
    const team = await Team.findById(ws.teamId);
    const member = team?.members?.some((m) => String(m.userId) === req.user.userId);
    if (!member) return res.status(403).json({ message: 'Forbidden' });
    req.workspace = ws; req.team = team;
    next();
  } catch { res.status(500).json({ message: 'RBAC check failed' }); }
}
