module.exports = {
  async up(db, client) {
    // Crear colección users
    await db.createCollection("users");

    // Crear índices
    await db
      .collection("users")
      .createIndex({ email: 1 }, { unique: true, name: "idx_email_unique" });

    await db
      .collection("users")
      .createIndex(
        { username: 1 },
        { unique: true, name: "idx_username_unique" }
      );

    await db
      .collection("users")
      .createIndex({ createdAt: -1 }, { name: "idx_created_at" });

    console.log('✓ Collection "users" created with indexes');
  },

  async down(db, client) {
    await db.collection("users").drop();
    console.log('✓ Collection "users" dropped');
  },
};
