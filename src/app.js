const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const healthRoute = require('./routes/health');
const exhibitsRoute = require('./routes/exhibits');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', healthRoute);
app.use('/api/exhibits', exhibitsRoute);

app.listen(PORT, () => {
  console.log(`🚀 Serveur du Musée démarré sur http://localhost:${PORT}`);
});