import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  try {
    const hdr = req.headers.authorization || '';
    const token = req.cookies.token || (hdr.startsWith('Bearer ') ? hdr.slice(7) : null);
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ message: 'Unauthorized' });
  }
}
