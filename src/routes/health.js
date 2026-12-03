const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API Musée 2026 opérationnelle' });
});

module.exports = router;