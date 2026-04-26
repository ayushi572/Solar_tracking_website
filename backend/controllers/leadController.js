const Lead = require('../models/Lead');

const createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ success: true, message: 'Thank you! We will contact you soon.', data: lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getLeads = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, source } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (source) filter.source = source;
    const total = await Lead.countDocuments(filter);
    const leads = await Lead.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ success: true, data: leads, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, data: lead });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Lead deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const exportLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    const header = 'Name,Email,Phone,City,Service,Source,Status,Monthly Bill,Message,Date\n';
    const rows = leads.map(l =>
      `"${l.name}","${l.email||''}","${l.phone}","${l.city||''}","${l.serviceType}","${l.source}","${l.status}","${l.monthlyBill||''}","${(l.message||'').replace(/"/g,'""')}","${l.createdAt.toISOString()}"`
    ).join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=leads.csv');
    res.send(header + rows);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createLead, getLeads, updateLead, deleteLead, exportLeads };
