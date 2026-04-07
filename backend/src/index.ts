import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

// Global in-memory counter
let likeCount = 0;

app.use(cors());
app.use(express.json());

// GET /api/likes → returns the current like count
app.get('/api/likes', (req: Request, res: Response) => {
  res.json({ count: likeCount });
});

// POST /api/likes/increment → increments the count by 1 and returns the updated count
app.post('/api/likes/increment', (req: Request, res: Response) => {
  likeCount += 1;
  res.json({ count: likeCount });
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
