import { getRoyalDb } from './_db.js';

export default async function handler(req, res) {
  try {
    const db = await getRoyalDb();

    if (req.method === 'GET') {
      if (!db) return res.status(200).json({ blessings: [] });
      const blessings = await db
        .collection('blessings')
        .find({})
        .sort({ _id: -1 })
        .limit(60)
        .toArray();
      return res.status(200).json({ blessings });
    }

    if (req.method === 'POST') {
      const { id, name, message, x, y, createdAt } = req.body || {};
      if (!name || !message) {
        return res.status(400).json({ error: 'Name and blessing message are required.' });
      }
      const doc = {
        id: String(id || `diya-${Date.now()}`),
        name: String(name).slice(0, 50),
        message: String(message).slice(0, 160),
        x: typeof x === 'number' ? x : 0.5,
        y: typeof y === 'number' ? y : 0.5,
        createdAt: createdAt || new Date().toISOString().slice(0, 10),
      };
      if (db) {
        await db.collection('blessings').insertOne(doc);
      }
      return res.status(201).json({ ok: true, blessing: doc });
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).end('Method Not Allowed');
  } catch (err) {
    return res.status(500).json({ error: 'Server error', details: err.message });
  }
}
