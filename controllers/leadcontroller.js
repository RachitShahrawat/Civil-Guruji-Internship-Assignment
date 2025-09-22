const Lead = require('../models/leadmodel');

exports.createLead = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const newLead = await Lead.create({ name, email, phone });
    res.status(201).json({
      status: 'success',
      data: {
        lead: newLead,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message,
    });
  }
};

exports.getAllLeads = async (req, res) => {
  try {
    const queryObj = { ...req.query };
    const excludedFields = ['page', 'sort', 'limit'];
    excludedFields.forEach((el) => delete queryObj[el]);
    
    let query = Lead.find(queryObj);

    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

 
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 10;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    
    const leads = await query;

    res.status(200).json({
      status: 'success',
      results: leads.length,
      data: {
        leads,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message,
    });
  }
};

exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!lead) {
      return res.status(404).json({ status: 'fail', message: 'No lead found with that ID' });
    }

    res.status(200).json({
      status: 'success',
      data: {
        lead,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message,
    });
  }
};


exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ status: 'fail', message: 'No lead found with that ID' });
    }

    res.status(204).json({
      status: 'success',
      data: null,
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message,
    });
  }
};


exports.searchLeads = async (req, res) => {
    try {
        const searchQuery = req.query.q;
        if (!searchQuery) {
            return res.status(400).json({ status: 'fail', message: 'Please provide a search query `q`.' });
        }
        
        const leads = await Lead.find({ $text: { $search: searchQuery } });
        
        res.status(200).json({
            status: 'success',
            results: leads.length,
            data: {
                leads
            }
        });

    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

exports.getLeadStats = async (req, res) => {
    try {
        const stats = await Lead.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            },
            {
                $group: {
                    _id: null,
                    totalLeads: { $sum: '$count' },
                    leadsByStatus: { $push: { status: '$_id', count: '$count' } }
                }
            },
            {
                $project: {
                    _id: 0,
                    totalLeads: 1,
                    leadsByStatus: {
                        $arrayToObject: {
                            $map: {
                                input: '$leadsByStatus',
                                as: 'status',
                                in: [ '$$status.status', '$$status.count' ]
                            }
                        }
                    }
                }
            }
        ]);
        
        res.status(200).json({
            status: 'success',
            data: {
                stats: stats[0] || { totalLeads: 0, leadsByStatus: {} }
            }
        });

    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};