// Mock Backend Server for CRM System
// This is a simple example - in production, use a proper backend framework

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Mock data
let issues = [
  {
    id: '1',
    title: 'Cannot login to system',
    description: 'User reports unable to access dashboard',
    status: 'open',
    priority: 'high',
    createdBy: '1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Payment processing issue',
    description: 'Transaction failing at checkout',
    status: 'in-progress',
    priority: 'urgent',
    createdBy: '1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

let contacts = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1-555-0101',
    company: 'Acme Corp',
    position: 'CEO',
    tags: ['VIP', 'Enterprise'],
    createdAt: new Date().toISOString(),
  }
];

// Issues API
app.get('/api/issues', (req, res) => {
  res.json(issues);
});

app.post('/api/issues', (req, res) => {
  const newIssue = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  issues.push(newIssue);
  io.emit('issue_created', newIssue);
  res.status(201).json(newIssue);
});

app.put('/api/issues/:id', (req, res) => {
  const { id } = req.params;
  const index = issues.findIndex(i => i.id === id);
  if (index !== -1) {
    issues[index] = { ...issues[index], ...req.body, updatedAt: new Date().toISOString() };
    io.emit('issue_updated', issues[index]);
    res.json(issues[index]);
  } else {
    res.status(404).json({ error: 'Issue not found' });
  }
});

app.delete('/api/issues/:id', (req, res) => {
  const { id } = req.params;
  issues = issues.filter(i => i.id !== id);
  io.emit('issue_deleted', { id });
  res.status(204).send();
});

app.get('/api/issues/stats', (req, res) => {
  res.json({
    totalOpenIssues: issues.filter(i => i.status === 'open').length,
    totalClosedIssues: issues.filter(i => i.status === 'closed').length,
    totalInProgress: issues.filter(i => i.status === 'in-progress').length,
  });
});

// Contacts API
app.get('/api/contacts', (req, res) => {
  const { search } = req.query;
  let filtered = contacts;
  if (search) {
    filtered = contacts.filter(c => 
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
    );
  }
  res.json(filtered);
});

app.post('/api/contacts', (req, res) => {
  const newContact = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  contacts.push(newContact);
  res.status(201).json(newContact);
});

app.put('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  const index = contacts.findIndex(c => c.id === id);
  if (index !== -1) {
    contacts[index] = { ...contacts[index], ...req.body };
    res.json(contacts[index]);
  } else {
    res.status(404).json({ error: 'Contact not found' });
  }
});

app.delete('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  contacts = contacts.filter(c => c.id !== id);
  res.status(204).send();
});

// Users API
app.get('/api/users/me', (req, res) => {
  res.json({
    id: '1',
    email: 'user@example.com',
    name: 'Demo User',
    role: 'admin'
  });
});

// WebSocket
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });

  // WebRTC signaling
  socket.on('call-signal', (data) => {
    socket.broadcast.emit('call-signal', data);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Mock backend server running on http://localhost:${PORT}`);
});
