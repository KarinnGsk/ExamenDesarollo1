const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/productos', (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

router.post('/productos', (req, res) => {
  const { nombre, descripcion, precio, estado, categoria, url } = req.body;
  db.query('INSERT INTO productos (nombre, descripcion, precio, estado, categoria, url) VALUES (?,?,?,?,?,?)',
    [nombre, descripcion, precio, estado, categoria, url], (err, result) => {
      if (err) throw err;
      res.json({ id: result.insertId, nombre, descripcion, precio, estado, categoria, url });
    });
});

router.delete('/items/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM productos WHERE id=?', [id], (err) => {
    if (err) throw err;
    res.json({ success: true });
  });
});

module.exports = router;
