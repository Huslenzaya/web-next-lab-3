import express from 'express';
import cors from 'cors';
import { prisma } from './prisma';

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.get('/yellow-books', async (_req, res) => {
  const items = await prisma.yellowBook.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(items);
});

const port = 3001;
app.listen(port, () => console.log(`API listening on port ${port}`));