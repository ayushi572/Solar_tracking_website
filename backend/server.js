require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const connectDB = require('./config/db');
const { scheduleReviewRefresh } = require('./config/scheduler');

const app = express();
connectDB();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compression());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth',         require('./routes/auth'));
app.use('/api/leads',        require('./routes/leads'));
app.use('/api/certificates', require('./routes/certificates'));
app.use('/api/projects',     require('./routes/projects'));
app.use('/api/reviews',      require('./routes/reviews'));
app.use('/api/content',      require('./routes/content'));
app.use('/api/stats',        require('./routes/stats'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// TEMPORARY SEED ROUTE — delete this block after seeding
app.get('/api/seed-now', async (req, res) => {
  try {
    const User = require('./models/User');
    const WebsiteContent = require('./models/WebsiteContent');

    const existing = await User.findOne({ email: 'admin@solarco.com' });
    if (!existing) {
      await User.create({
        name: 'Admin',
        email: 'admin@solarco.com',
        password: 'Admin@123',
        role: 'admin',
      });
    }

    const items = [
      { key: 'hero_title',          value: 'Power Your Future with Solar Energy',     section: 'hero' },
      { key: 'hero_subtitle',       value: 'Clean, affordable solar solutions.',       section: 'hero' },
      { key: 'hero_cta',            value: 'Get Free Consultation',                   section: 'hero' },
      { key: 'stats_installations', value: '2500+',                                   section: 'stats' },
      { key: 'stats_capacity',      value: '50 MW',                                   section: 'stats' },
      { key: 'stats_clients',       value: '2000+',                                   section: 'stats' },
      { key: 'stats_years',         value: '10+',                                     section: 'stats' },
      { key: 'phone',               value: '+91 98765 43210',                         section: 'contact' },
      { key: 'email',               value: 'info@solarco.com',                        section: 'contact' },
      { key: 'whatsapp_number',     value: '+919876543210',                           section: 'contact' },
      { key: 'address',             value: '123 Solar Street, Nagpur, Maharashtra',   section: 'contact' },
    ];

    for (const item of items) {
      await WebsiteContent.findOneAndUpdate({ key: item.key }, item, { upsert: true });
    }

    res.json({
      success: true,
      message: 'Database seeded successfully!',
      login: { email: 'admin@solarco.com', password: 'Admin@123' },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
// END TEMPORARY SEED ROUTE

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  scheduleReviewRefresh();
});