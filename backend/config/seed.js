require('dotenv').config();
const connectDB = require('./db');
const User = require('../models/User');
const WebsiteContent = require('../models/WebsiteContent');

const seed = async () => {
  await connectDB();

  const existing = await User.findOne({ email: process.env.ADMIN_EMAIL || 'admin@solarco.com' });
  if (!existing) {
    await User.create({
      name: 'Admin',
      email: process.env.ADMIN_EMAIL || 'admin@solarco.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
    });
    console.log('✅ Admin user created');
  } else {
    console.log('ℹ️  Admin user already exists');
  }

  const contentItems = [
    { key: 'hero_title',    value: 'Power Your Future with Solar Energy', section: 'hero' },
    { key: 'hero_subtitle', value: 'Clean, affordable, and sustainable solar solutions for homes and businesses across India.', section: 'hero' },
    { key: 'hero_cta',      value: 'Get Free Consultation', section: 'hero' },
    { key: 'about_title',   value: 'About SolarCo', section: 'about' },
    { key: 'about_description', value: 'With over 10 years of experience, SolarCo has been at the forefront of India\'s solar revolution. We provide end-to-end solar solutions — from site assessment and system design to installation and after-sales service.', section: 'about' },
    { key: 'whatsapp_number', value: '+919876543210', section: 'contact' },
    { key: 'phone',   value: '+91 98765 43210', section: 'contact' },
    { key: 'email',   value: 'info@solarco.com', section: 'contact' },
    { key: 'address', value: '123 Solar Street, Nagpur, Maharashtra 440001', section: 'contact' },
    { key: 'stats_installations', value: '2500+', section: 'stats' },
    { key: 'stats_capacity',      value: '50 MW',  section: 'stats' },
    { key: 'stats_clients',       value: '2000+',  section: 'stats' },
    { key: 'stats_years',         value: '10+',    section: 'stats' },
  ];

  for (const item of contentItems) {
    await WebsiteContent.findOneAndUpdate({ key: item.key }, item, { upsert: true });
  }
  console.log('✅ Default content seeded');
  console.log('\n📋 Admin Credentials:');
  console.log(`   Email:    ${process.env.ADMIN_EMAIL || 'admin@solarco.com'}`);
  console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
