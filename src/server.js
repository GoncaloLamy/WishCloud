require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const mongoose = require('mongoose');
const app = require('./app');
const seed = require('./seed');

const port = process.env.PORT;
const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;

async function startServer() {
  if (!port) {
    throw new Error('PORT is required in the .env file');
  }

  if (!mongoUri) {
    throw new Error('MONGO_URI or MONGODB_URI is required in the .env file');
  }

  await mongoose.connect(mongoUri);
  await seed();
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}

module.exports = startServer;