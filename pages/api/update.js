const { updateAmbulance } = require('../../lib/ambulanceStore');

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const result = updateAmbulance(req.body || {});
  if (result.error) {
    return res.status(400).json(result);
  }

  return res.status(200).json(result);
}
