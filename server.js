const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Database
const prisma = new PrismaClient();

// Helper to parse JSON strings safely
const parseJSON = (str, fallback = {}) => {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
};

const stringifyJSON = (obj) => {
  return typeof obj === 'string' ? obj : JSON.stringify(obj);
};

// API Routes
app.get('/api/lists', async (req, res) => {
  try {
    const lists = await prisma.list.findMany({
      include: { items: true }
    });
    // Parse JSON fields
    const parsed = lists.map(list => ({
      ...list,
      metadata: parseJSON(list.metadata),
      items: list.items.map(item => ({
        ...item,
        value: parseJSON(item.value),
        properties: parseJSON(item.properties)
      }))
    }));
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/lists', async (req, res) => {
  try {
    const list = await prisma.list.create({
      data: {
        ...req.body,
        metadata: stringifyJSON(req.body.metadata || {})
      }
    });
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
    // Parse JSON fields
    const parsed = {
      ...list,
      metadata: parseJSON(list.metadata),
      items: list.items.map(item => ({
        ...item,
        value: parseJSON(item.value),
        properties: parseJSON(item.properties)
      }))
    };
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/lists/:id', async (req, res) => {
  try {
    const updateData = {
      ...req.body
    };
    if (req.body.metadata !== undefined) {
      updateData.metadata = stringifyJSON(req.body.metadata);
    }
    const list = await prisma.list.update({
      where: { id: parseInt(req.params.id) },
      data: updateData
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
    const parsed = items.map(item => ({
      ...item,
      value: parseJSON(item.value),
      properties: parseJSON(item.properties)
    }));
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const item = await prisma.item.create({
      data: {
        ...req.body,
        value: stringifyJSON(req.body.value),
        properties: stringifyJSON(req.body.properties || {})
      }
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/items/:id', async (req, res) => {
  try {
    const item = await prisma.item.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/items/:id', async (req, res) => {
  try {
    const updateData = {
      ...req.body
    };
    if (req.body.value !== undefined) {
      updateData.value = stringifyJSON(req.body.value);
    }
    if (req.body.properties !== undefined) {
      updateData.properties = stringifyJSON(req.body.properties);
    }
    const item = await prisma.item.update({
      where: { id: parseInt(req.params.id) },
      data: updateData
    });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/items/:id', async (req, res) => {
  try {
    await prisma.item.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/templates', async (req, res) => {
  try {
    const templates = await prisma.template.findMany();
    const parsed = templates.map(t => ({
      ...t,
      schema: parseJSON(t.schema)
    }));
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/templates', async (req, res) => {
  try {
    const template = await prisma.template.create({
      data: {
        ...req.body,
        schema: stringifyJSON(req.body.schema)
      }
    });
    res.status(201).json(template);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});