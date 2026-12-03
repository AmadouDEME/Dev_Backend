const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    project: 'Musée des Réussites de l\'Humanité (2006-2046)',
    edition: 'Nuit de l\'Info 2026',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;