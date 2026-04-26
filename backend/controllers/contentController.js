const WebsiteContent = require('../models/WebsiteContent');

const getContent = async (req, res) => {
  try {
    const { section } = req.query;
    const filter = section ? { section } : {};
    const items = await WebsiteContent.find(filter);
    const map = {};
    items.forEach(i => { map[i.key] = i.value; });
    res.json({ success: true, data: map });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const updateContent = async (req, res) => {
  try {
    const updates = req.body;
    const ops = Object.entries(updates).map(([key, value]) => ({
      updateOne: { filter: { key }, update: { $set: { value } }, upsert: true },
    }));
    await WebsiteContent.bulkWrite(ops);
    res.json({ success: true, message: 'Content updated' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getContent, updateContent };
