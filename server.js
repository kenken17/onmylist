const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
const prisma = new PrismaClient();

// API Routes
app.get('/api/lists', async (req, res) => {
  try {
    const lists = await prisma.list.findMany({
      include: { items: true }
    });
    res.json(lists);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/lists', async (req, res) => {
  try {
    const list = await prisma.list.create({ data: req.body });
    res.status(201).json(list);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/lists/:id', async (req, res) => {
  try {
    const list = await prisma.list.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { items: true }
    });
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/lists/:id', async (req, res) => {
  try {
    const list = await prisma.list.update({
      where: { id: parseInt(req.params.id) },
      data: req.body
    });
    res.json(list);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/lists/:id', async (req, res) => {
  try {
    await prisma.list.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/items', async (req, res) => {
  try {
    const items = await prisma.item.findMany();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const item = await prisma.item.create({ data: req.body });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/templates', async (req, res) => {
  try {
    const templates = await prisma.template.findMany();
    res.json(templates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/templates', async (req, res) => {
  try {
    const template = await prisma.template.create({ data: req.body });
    res.status(201).json(template);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});