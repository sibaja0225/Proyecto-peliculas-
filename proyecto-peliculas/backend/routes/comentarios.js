const express = require('express');
const router = express.Router();
const Comentario = require('../models/Comentario');
const auth = require('../middleware/auth');

// Crear comentario
router.post('/', auth, async (req, res) => {
  try {
    const nuevo = new Comentario({
      texto: req.body.texto,
      usuario: req.user.id,
      pelicula: req.body.pelicula
    });
    await nuevo.save();
    res.json(nuevo);
  } catch (err) {
    res.status(500).send('Error en el servidor');
  }
});

// Listar comentarios de película
router.get('/:peliculaId', async (req, res) => {
  try {
    const comentarios = await Comentario.find({ pelicula: req.params.peliculaId }).populate('usuario', 'nombre');
    res.json(comentarios);
  } catch (err) {
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;
