require('dotenv').config();
module.exports = {
  development: {
    client: 'pg',
    connection: process.env.DATABASE_URL || {
      host: process.env.DB_HOST || 'db',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'jimdb'
    },
    migrations: { directory: './src/migrations' }
  }
};


// Production config using DATABASE_URL
const production = {
  client: 'pg',
  connection: process.env.DATABASE_URL,
  migrations: { directory: './src/migrations' },
  seeds: { directory: './src/seeds' }
};

export default Object.assign({}, typeof module !== 'undefined' && module.exports ? module.exports : {}, { production });
