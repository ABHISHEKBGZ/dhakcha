const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth.routes');
const schemesRoutes = require('./routes/schemes.routes');
const complaintsRoutes = require('./routes/complaints.routes');
const noticesRoutes = require('./routes/notices.routes');
const contactsRoutes = require('./routes/contacts.routes');
const usersRoutes = require('./routes/users.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Serve citizen portal static files from 'public'
app.use(express.static(path.join(__dirname, '../public')));

// Serve admin dashboard static files from 'admin' at '/admin' route path
app.use('/admin', express.static(path.join(__dirname, '../admin')));

// ─── HEALTH-CHECK STATUS ENDPOINT (GET /api/) ───
app.get('/api', (req, res) => {
  return res.json({
    status: 'healthy',
    name: 'Dhakcha VillageOS API',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
});

// Map routes
app.use('/api/auth', authRoutes);
app.use('/api/schemes', schemesRoutes);
app.use('/api/complaints', complaintsRoutes);
app.use('/api/notices', noticesRoutes);
app.use('/api/contacts', contactsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/admin', adminRoutes);

// Fallback for HTML5 history routing
app.get('*', (req, res) => {
  if (req.path.startsWith('/admin')) {
    return res.sendFile(path.join(__dirname, '../admin/dashboard.html'));
  }
  return res.sendFile(path.join(__dirname, '../public/index.html'));
});

module.exports = app;
