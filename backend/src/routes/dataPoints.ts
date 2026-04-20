import { Router, Request, Response } from 'express';
import prisma from '../db';

const router = Router();

// Get all data points for a graph
router.get('/graph/:graphId', async (req: Request, res: Response) => {
  try {
    const dataPoints = await prisma.dataPoint.findMany({
      where: { graphId: req.params.graphId },
      orderBy: { timestamp: 'asc' },
    });
    res.json(dataPoints);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch data points' });
  }
});

// Create data point
router.post('/', async (req: Request, res: Response) => {
  const { name, value, graphId } = req.body;
  try {
    const dataPoint = await prisma.dataPoint.create({
      data: {
        name,
        value: parseFloat(value),
        graphId,
      },
    });
    res.status(201).json(dataPoint);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create data point' });
  }
});

// Create multiple data points
router.post('/batch', async (req: Request, res: Response) => {
  const { graphId, dataPoints } = req.body;
  try {
    const created = await prisma.dataPoint.createMany({
      data: dataPoints.map((dp: any) => ({
        name: dp.name,
        value: parseFloat(dp.value),
        graphId,
      })),
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create data points' });
  }
});

// Update data point
router.put('/:id', async (req: Request, res: Response) => {
  const { name, value } = req.body;
  try {
    const dataPoint = await prisma.dataPoint.update({
      where: { id: req.params.id },
      data: { name, value: parseFloat(value) },
    });
    res.json(dataPoint);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update data point' });
  }
});

// Delete data point
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await prisma.dataPoint.delete({
      where: { id: req.params.id },
    });
    res.json({ message: 'Data point deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete data point' });
  }
});

export default router;
