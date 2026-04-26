const Review = require('../models/Review');
const fetch = require('node-fetch');

const fetchAndCacheGoogleReviews = async () => {
  const apiKey  = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return;
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews&key=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  if (data.result && data.result.reviews) {
    for (const r of data.result.reviews) {
      await Review.findOneAndUpdate(
        { googleId: r.author_url },
        { authorName: r.author_name, authorPhoto: r.profile_photo_url, rating: r.rating, text: r.text, time: new Date(r.time * 1000), googleId: r.author_url, source: 'google' },
        { upsert: true }
      );
    }
  }
};

const getReviews = async (req, res) => {
  try {
    const { featured } = req.query;
    const filter = { isApproved: true };
    if (featured) filter.isFeatured = true;
    if (process.env.GOOGLE_PLACES_API_KEY) fetchAndCacheGoogleReviews().catch(() => {});
    const reviews = await Review.find(filter).sort({ isFeatured: -1, rating: -1, createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getAllReviews = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const total = await Review.countDocuments();
    const reviews = await Review.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    res.json({ success: true, data: reviews, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const createReview = async (req, res) => {
  try {
    const review = await Review.create({ ...req.body, source: 'manual' });
    res.status(201).json({ success: true, data: review });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const updateReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!review) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: review });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const refreshGoogleReviews = async (req, res) => {
  try {
    await fetchAndCacheGoogleReviews();
    res.json({ success: true, message: 'Reviews refreshed from Google' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getReviews, getAllReviews, createReview, updateReview, deleteReview, refreshGoogleReviews, fetchAndCacheGoogleReviews };
