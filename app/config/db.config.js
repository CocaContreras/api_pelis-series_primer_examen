module.exports = {
  HOST: process.env.DB_HOST,
  USER: process.env.DB_USER,
  PASSWORD: process.env.DB_PASSWORD,
  DB: process.env.DB_NAME,
  PORT: process.env.DB_PORT,
  dialect: "postgres",
  ssl: process.env.DB_SSL === "true",

  dialectOptions: process.env.DB_SSL === "true" ? {
    ssl: {
      require: true,
      rejectUnauthorized: false // Necesario para despliegue en Render / Cloud DBs
    }
  } : {},

  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};