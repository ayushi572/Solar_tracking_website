const Lead = require('../models/Lead');
const Project = require('../models/Project');
const Certificate = require('../models/Certificate');
const Review = require('../models/Review');

const getDashboardStats = async (req, res) => {
  try {
    const [totalLeads, newLeads, totalProjects, totalCertificates, totalReviews, avgRatingArr] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'new' }),
      Project.countDocuments({ isActive: true }),
      Certificate.countDocuments({ isActive: true }),
      Review.countDocuments({ isApproved: true }),
      Review.aggregate([{ $group: { _id: null, avg: { $avg: '$rating' } } }]),
    ]);

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const [leadsByMonth, leadsBySource, leadsByStatus, recentLeads] = await Promise.all([
      Lead.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
      ]),
      Lead.aggregate([{ $group: { _id: '$source', count: { $sum: 1 } } }]),
      Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Lead.find().sort({ createdAt: -1 }).limit(5),
    ]);

    res.json({
      success: true,
      data: {
        totalLeads, newLeads, totalProjects, totalCertificates, totalReviews,
        avgRating: avgRatingArr[0]?.avg?.toFixed(1) || 0,
        leadsByMonth, leadsBySource, leadsByStatus, recentLeads,
      },
    });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getDashboardStats };
