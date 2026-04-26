import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

await mongoose.connect(process.env.MONGODB_URI);
const users = mongoose.connection.collection('users');

const indexes = await users.indexes();
console.log('Existing indexes:', indexes.map((i) => i.name));

if (indexes.find((i) => i.name === 'username_1')) {
  await users.dropIndex('username_1');
  console.log('Dropped index username_1');
} else {
  console.log('No username_1 index found.');
}

// Also remove orphan username field from existing docs
const result = await users.updateMany(
  { username: { $exists: true } },
  { $unset: { username: '' } }
);
console.log(`Cleared username field on ${result.modifiedCount} docs`);

await mongoose.disconnect();
console.log('Done.');
