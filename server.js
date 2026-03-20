const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const sequelize = new Sequelize(':memory:', {
  logging: false
});

// Import models
const List = require('./models/List')(sequelize, DataTypes);
const Item = require('./models/Item')(sequelize, DataTypes);
const Template = require('./models/Template')(sequelize, DataTypes);

// Model associations
List.associate({ Item, Template });
Item.associate({ List });
Template.associate({ List });

// Sync database
sequelize.sync();

// API Routes
app.get('/api/lists', async (req, res) => {
  try {
    const lists = await List.findAll({
      include: [{ model: Item }],
      order: [['id', 'ASC']]
    });
    res.json(lists);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/lists', async (req, res) => {
  try {
    const list = await List.create(req.body);
    res.status(201).json(list);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/lists/:id', async (req, res) => {
  try {
    const list = await List.findByPk(req.params.id, {
      include: [{ model: Item }]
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
    const list = await List.findByPk(req.params.id);
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }
    await list.update(req.body);
    res.json(list);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/lists/:id', async (req, res) => {
  try {
    const list = await List.findByPk(req.params.id);
    if (!list) {
      return res.status(404).json({ error: 'List not found' });
    }
    await list.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/templates', async (req, res) => {
  try {
    const templates = await Template.findAll();
    res.json(templates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/templates', async (req, res) => {
  try {
    const template = await Template.create(req.body);
    res.status(201).json(template);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});