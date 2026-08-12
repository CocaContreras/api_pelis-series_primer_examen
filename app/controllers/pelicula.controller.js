const db = require("../models");
const Pelicula = db.peliculas;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.nombre) {
    return res.status(400).send({ message: "El nombre no puede estar vacío." });
  }

  const pelicula = {
    nombre: req.body.nombre,
    sinopsis: req.body.sinopsis,
    actores: req.body.actores,
    duracion: req.body.duracion,
    tipo: req.body.tipo,
    categoria: req.body.categoria,
    anio_lanzamiento: req.body.anio_lanzamiento
  };

  Pelicula.create(pelicula)
    .then(data => res.status(201).send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al crear la película/serie."
      });
    });
};

exports.findAll = (req, res) => {
  const nombre = req.query.nombre;
  var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

  Pelicula.findAll({ where: condition })
    .then(data => res.status(200).send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error al obtener las películas/series."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Pelicula.findByPk(id)
    .then(data => {
      if (data) {
        res.status(200).send(data);
      } else {
        res.status(404).send({ message: `No se encontró el recurso con id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error al obtener el recurso con id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  Pelicula.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.status(200).send({ message: "Actualizado exitosamente." });
      } else {
        res.status(404).send({ message: `No se pudo actualizar el recurso con id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error actualizando recurso con id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Pelicula.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.status(200).send({ message: "Eliminado exitosamente." });
      } else {
        res.status(404).send({ message: `No se encontró el recurso con id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error al eliminar el recurso con id=" + id });
    });
};