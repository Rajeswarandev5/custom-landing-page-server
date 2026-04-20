const router = require('express').Router();
const c = require('../controllers/leadController');

router.post('/leads', c.createLead);
router.get('/leads', c.getLeads);
router.patch('/leads/:id/status', c.updateStatus);
router.delete('/leads/:id', c.deleteLead);

module.exports = router;