module.exports = {
  PORT: process.env.PORT || 8082,
  JWT_SECRET: process.env.JWT_SECRET || 'dhakcha-villageos-secret-2026',
  DATABASE_URL: process.env.DATABASE_URL || 'file:../villageos.db'
};
