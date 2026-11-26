const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { PrismaClient } = require('@prisma/client');

const app = express();
const PORT = process.env.PORT || 5000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

const dbPath = path.resolve(__dirname, 'prisma', 'omnistock.db');

// Dashboard Stats
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const totalInventory = await prisma.inventoryItem.count();
    const totalShipments = await prisma.shipment.count();
    const openTickets = await prisma.supportTicket.count({ where: { status: { not: 'Closed' } } });
    const totalSuppliers = await prisma.supplier.count();

    res.json({
      success: true,
      stats: {
        totalInventory,
        totalShipments,
        openTickets,
        totalSuppliers
      }
    });
  } catch (err) {
    console.error('Dashboard stats error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Inventory List with Intentional SQL Injection in category filter
app.get('/api/inventory', (req, res) => {
  const categoryFilter = req.query.category || '';

  const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
      console.error('Database connection error:', err.message);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  });

  let query = '';
  if (categoryFilter) {
    // INTENTIONAL SQL INJECTION VULNERABILITY:
    // Direct string concatenation of categoryFilter into the SQL query.
    // Allows ORDER BY, UNION SELECT column count probing, and string column discovery.
    query = `SELECT id, item_code, name, category, stock_quantity, warehouse_location, status FROM inventory_items WHERE category = '${categoryFilter}'`;
  } else {
    query = `SELECT id, item_code, name, category, stock_quantity, warehouse_location, status FROM inventory_items`;
  }

  console.log(`[SQL Query Executed]: ${query}`);

  db.all(query, [], (err, rows) => {
    db.close();
    if (err) {
      console.error(`[SQL Error]: ${err.message}`);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
    res.json({
      success: true,
      items: rows
    });
  });
});

// Shipments list
app.get('/api/shipments', async (req, res) => {
  try {
    const shipments = await prisma.shipment.findMany({
      orderBy: { dispatchedAt: 'desc' }
    });
    res.json({ success: true, shipments });
  } catch (err) {
    console.error('Shipments error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Support Tickets list
app.get('/api/support', async (req, res) => {
  try {
    const tickets = await prisma.supportTicket.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json({ success: true, tickets });
  } catch (err) {
    console.error('Support tickets error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Create Support Ticket (Intentional Stored XSS via message)
app.post('/api/support', async (req, res) => {
  try {
    const { customerName, subject, message } = req.body;

    if (!customerName || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    // INTENTIONAL STORED XSS: message is stored exactly as provided without sanitization.
    const ticket = await prisma.supportTicket.create({
      data: {
        customerName,
        subject,
        message,
        status: 'Open'
      }
    });

    res.status(201).json({ success: true, ticket });
  } catch (err) {
    console.error('Create support ticket error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Suppliers list
app.get('/api/suppliers', async (req, res) => {
  try {
    const suppliers = await prisma.supplier.findMany();
    res.json({ success: true, suppliers });
  } catch (err) {
    console.error('Suppliers error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`OmniStock Backend running on http://0.0.0.0:${PORT}`);
});
