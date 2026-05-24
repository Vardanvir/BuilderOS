const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

router.get('/health', (req, res) => {
  const dbState = ['disconnected', 'connected', 'connecting', 'disconnecting'];

  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    db: dbState[mongoose.connection.readyState] || 'unknown',
    uptime: `${Math.floor(process.uptime())}s`,
  });
});

module.exports = router;
