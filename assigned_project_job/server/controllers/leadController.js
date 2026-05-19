const Lead = require('../models/Lead');

const create = async (req, res, next) => {
  try {
    const { name, email, phone, assignedTo } = req.body;
    const lead = await Lead.create({ name, email, phone, assignedTo });

    res.status(201).json({
      success: true,
      message: 'Lead created',
      data: lead,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A lead with this email already exists',
        data: null,
      });
    }
    next(err);
  }
};

const getAll = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) filter.$text = { $search: req.query.search };

    const [leads, total] = await Promise.all([
      Lead.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Lead.countDocuments(filter),
    ]);

    res.json({
      success: true,
      message: 'Leads retrieved',
      data: {
        leads,
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

const getStats = async (req, res, next) => {
  try {
    const results = await Lead.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const stats = { new: 0, contacted: 0, converted: 0 };
    results.forEach(({ _id, count }) => {
      if (_id in stats) stats[_id] = count;
    });

    res.json({
      success: true,
      message: 'Stats retrieved',
      data: stats,
    });
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found', data: null });
    }

    res.json({ success: true, message: 'Status updated', data: lead });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found', data: null });
    }

    res.json({ success: true, message: 'Lead deleted', data: { id: req.params.id } });
  } catch (err) {
    next(err);
  }
};

module.exports = { create, getAll, getStats, updateStatus, remove };
