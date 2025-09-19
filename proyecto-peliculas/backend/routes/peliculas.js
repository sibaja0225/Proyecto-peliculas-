const express = require('express');
const router = express.Router();
const Pelicula = require('../models/Pelicula');
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');

// Crear película
router.post('/', auth, upload.single('imagen'), async (req, res) => {
  try {
    const nueva = new Pelicula({
      titulo: req.body.titulo,
      descripcion: req.body.descripcion,
      imagen: req.file.filename
    });
    await nueva.save();
    res.json(nueva);
  } catch (err) {
    res.status(500).send('Error en el servidor');
  }
});

// Listar películas
router.get('/', async (req, res) => {
  try {
    const peliculas = await Pelicula.find();
    res.json(peliculas);
  } catch (err) {
    res.status(500).send('Error en el servidor');
  }
});

// Actualizar película
router.put('/:id', auth, async (req, res) => {
  try {
    const pelicula = await Pelicula.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(pelicula);
  } catch (err) {
    res.status(500).send('Error en el servidor');
  }
});

// Eliminar película
router.delete('/:id', auth, async (req, res) => {
  try {
    await Pelicula.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Película eliminada' });
  } catch (err) {
    res.status(500).send('Error en el servidor');
  }
});

module.exports = router;
