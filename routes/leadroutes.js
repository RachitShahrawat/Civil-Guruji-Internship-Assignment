const express = require('express');
const leadController = require('../controllers/leadcontroller');

const router = express.Router();

router.get('/leads/stats', leadController.getLeadStats);

router.get('/search/leads', leadController.searchLeads);

router
  .route('/leads')
  .post(leadController.createLead)
  .get(leadController.getAllLeads);

router
  .route('/leads/:id')
  .put(leadController.updateLead)
  .delete(leadController.deleteLead);

module.exports = router;