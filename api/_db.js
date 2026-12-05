import { MongoClient } from 'mongodb';

let cachedDb = null;

export async function getRoyalDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (cachedDb) return cachedDb;

  const client = new MongoClient(uri);
  await client.connect();
  cachedDb = client.db(process.env.MONGODB_DB || 'royal_darbar');
  return cachedDb;
}
