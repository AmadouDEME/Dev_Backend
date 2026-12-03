const express = require('express');
const router = express.Router();

// Données de démonstration classées par : santé, éducation, science, mystère
const exhibits = [
  { 
    id: '1', 
    title: 'Édition Génétique CRISPR-Cas9', 
    year: 2012, 
    category: 'sante',
    description: 'Traitement novateur des maladies génétiques complexes.' 
  },
  { 
    id: '2', 
    title: 'Université Mondiale Virtuelle', 
    year: 2025, 
    category: 'education',
    description: 'Accès universel et gratuit au savoir via des tuteurs IA autonomes.' 
  },
  { 
    id: '3', 
    title: 'Première Fusion Nucléaire Commerciale', 
    year: 2034, 
    category: 'science',
    description: 'Énergie propre, sûre et inépuisable pour toute la planète.' 
  },
  { 
    id: '4', 
    title: 'Le Signal Énigmatique de 2042', 
    year: 2042, 
    category: 'mystere',
    description: 'Une transmission spatiale captée mais encore inexpliquée à ce jour.' 
  }
];

// GET : Lister toutes les œuvres (avec filtre par catégorie ?category=sante)
router.get('/', (req, res) => {
  const { category } = req.query;
  if (category) {
    const filtered = exhibits.filter(item => item.category.toLowerCase() === category.toLowerCase());
    return res.json(filtered);
  }
  res.json(exhibits);
});

// GET : Détail d'une œuvre par son ID
router.get('/:id', (req, res) => {
  const exhibit = exhibits.find(item => item.id === req.params.id);
  if (!exhibit) return res.status(404).json({ error: 'Œuvre non trouvée' });
  res.json(exhibit);
});

// POST : Ajouter une nouvelle œuvre
router.post('/', (req, res) => {
  const newExhibit = { id: Date.now().toString(), ...req.body };
  exhibits.push(newExhibit);
  res.status(201).json(newExhibit);
});

module.exports = router;