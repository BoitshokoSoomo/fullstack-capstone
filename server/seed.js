require("dotenv").config();

const gifts = require("./data/gifts.json");
const { connectToDatabase, closeDatabaseConnection } = require("./config/db");

async function seed() {
  const db = await connectToDatabase();
  const collection = db.collection("gifts");

  await collection.deleteMany({});
  const result = await collection.insertMany(
    gifts.map((gift) => ({
      ...gift,
      createdAt: new Date(),
      updatedAt: new Date()
    }))
  );

  console.log(`inserted_items: ${result.insertedCount} documents imported into MongoDB`);
  await closeDatabaseConnection();
}

seed().catch(async (error) => {
  console.error(error);
  await closeDatabaseConnection();
  process.exit(1);
});
