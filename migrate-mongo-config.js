module.exports = {
  mongodb: {
    url: process.env.MONGO_URL,
  },

  changelogCollectionName: "changelog",
  migrationsDir: "migrations",
  migrationFileExtension: ".js",
  useFileHash: false,
  moduleSystem: "commonjs",
};
