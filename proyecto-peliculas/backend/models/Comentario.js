const mongoose = require('mongoose');

const ComentarioSchema = new mongoose.Schema({
  texto: { type: String, required: true },
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  pelicula: { type: mongoose.Schema.Types.ObjectId, ref: 'Pelicula' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comentario', ComentarioSchema);
