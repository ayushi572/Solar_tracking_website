const cron = require('node-cron');

const scheduleReviewRefresh = () => {
  // Refresh Google reviews every 6 hours
  cron.schedule('0 */6 * * *', async () => {
    console.log('⏰ Refreshing Google reviews cache...');
    try {
      const { fetchAndCacheGoogleReviews } = require('../controllers/reviewController');
      await fetchAndCacheGoogleReviews();
      console.log('✅ Reviews refreshed.');
    } catch (err) { console.error('❌ Review refresh failed:', err.message); }
  });
};

module.exports = { scheduleReviewRefresh };
