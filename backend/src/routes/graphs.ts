import { Router, Request, Response } from 'express';
import prisma from '../db';

const router = Router();

// Get all graphs for a project
router.get('/project/:projectId', async (req: Request, res: Response) => {
  try {
    const graphs = await prisma.graph.findMany({
      where: { projectId: req.params.projectId },
      include: {
        dataPoints: true,
      },
    });
    res.json(graphs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch graphs' });
  }
});

// Get single graph
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const graph = await prisma.graph.findUnique({
      where: { id: req.params.id },
      include: {
        dataPoints: true,
      },
    });
    if (!graph) {
      res.status(404).json({ error: 'Graph not found' });
      return;
    }
    res.json(graph);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch graph' });
  }
});

// Create graph
router.post('/', async (req: Request, res: Response) => {
  const { title, type, projectId } = req.body;
  try {
    const graph = await prisma.graph.create({
      data: {
        title,
        type: type || 'line',
        projectId,
      },
    });
    res.status(201).json(graph);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create graph' });
  }
});

// Update graph
router.put('/:id', async (req: Request, res: Response) => {
  const { title, type } = req.body;
  try {
    const graph = await prisma.graph.update({
      where: { id: req.params.id },
      data: { title, type },
    });
    res.json(graph);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update graph' });
  }
});

// Delete graph
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await prisma.graph.delete({
      where: { id: req.params.id },
    });
    res.json({ message: 'Graph deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete graph' });
  }
});

export default router;
