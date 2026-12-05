import { getRoyalDb } from './_db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end('Method Not Allowed');
  }

  try {
    const { passId, guestName, attending, guestCount, selectedEvents, createdAt } = req.body || {};
    if (!guestName || !attending) {
      return res.status(400).json({ error: 'Guest name and attending status are required.' });
    }

    const doc = {
      passId: String(passId || `RD-${Date.now()}`),
      guestName: String(guestName).slice(0, 60),
      attending: attending === 'declines' ? 'declines' : 'accepts',
      guestCount: Number(guestCount) || 0,
      selectedEvents: Array.isArray(selectedEvents) ? selectedEvents : [],
      createdAt: createdAt || new Date().toISOString(),
    };

    const db = await getRoyalDb();
    if (db) {
      await db.collection('rsvps').insertOne(doc);
    }

    return res.status(201).json({ ok: true, rsvp: doc });
  } catch (err) {
    return res.status(500).json({ error: 'Server error', details: err.message });
  }
}
