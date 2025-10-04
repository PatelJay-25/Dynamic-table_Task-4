const express = require('express');
const router = express.Router();
const Table = require('../models/Table');

// Get all tables
router.get('/', async (req, res) => {
  try {
    const tables = await Table.find().sort({ createdAt: -1 });
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single table by ID
router.get('/:id', async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    res.json(table);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new table
router.post('/', async (req, res) => {
  try {
    const { name, description, columns, data } = req.body;
    
    const table = new Table({
      name,
      description,
      columns: columns || [],
      data: data || []
    });
    
    const savedTable = await table.save();
    res.status(201).json(savedTable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update table
router.put('/:id', async (req, res) => {
  try {
    const { name, description, columns, data } = req.body;
    
    const table = await Table.findByIdAndUpdate(
      req.params.id,
      { name, description, columns, data, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    res.json(table);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Add new row to table
router.post('/:id/rows', async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    table.data.push(req.body);
    const updatedTable = await table.save();
    res.json(updatedTable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update specific row
router.put('/:id/rows/:rowIndex', async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    const rowIndex = parseInt(req.params.rowIndex);
    if (rowIndex < 0 || rowIndex >= table.data.length) {
      return res.status(404).json({ message: 'Row not found' });
    }
    
    table.data[rowIndex] = req.body;
    const updatedTable = await table.save();
    res.json(updatedTable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete specific row
router.delete('/:id/rows/:rowIndex', async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    
    const rowIndex = parseInt(req.params.rowIndex);
    if (rowIndex < 0 || rowIndex >= table.data.length) {
      return res.status(404).json({ message: 'Row not found' });
    }
    
    table.data.splice(rowIndex, 1);
    const updatedTable = await table.save();
    res.json(updatedTable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete table
router.delete('/:id', async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    res.json({ message: 'Table deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
