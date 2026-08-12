module.exports = (sequelize, Sequelize) => {
  const Pelicula = sequelize.define("pelicula", {
    nombre: {
      type: Sequelize.STRING,
      allowNull: false
    },
    sinopsis: {
      type: Sequelize.TEXT
    },
    actores: {
      type: Sequelize.STRING
    },
    duracion: {
      type: Sequelize.INTEGER
    },
    tipo: {
      type: Sequelize.STRING // 'Serie' o 'Pelicula'
    },
    categoria: {
      type: Sequelize.STRING
    },
    anio_lanzamiento: {
      type: Sequelize.INTEGER
    }
  });

  return Pelicula;
};