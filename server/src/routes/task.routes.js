import { z } from 'zod';
const MoveSchema = z.object({
  fromColumnId: z.string(),
  toColumnId: z.string(),
  newIndex: z.number().int().min(0)
});

// inside PATCH /:taskId/move
const parse = MoveSchema.safeParse(req.body);
if (!parse.success) return res.status(400).json({ message: 'Invalid input' });
const { fromColumnId, toColumnId, newIndex } = parse.data;
