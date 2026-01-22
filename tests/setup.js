const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const path = require('path');

let mongo;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create({
    binary: {
      downloadDir: path.resolve(__dirname, '../mongodb-binaries'), // avoids OneDrive issues
    },
  });

  const uri = mongo.getUri();
  await mongoose.connect(uri);
});

beforeEach(async () => {
  const collections = await mongoose.connection.db.collections();
  for (let collection of collections) {
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  if (mongo) await mongo.stop();
});
