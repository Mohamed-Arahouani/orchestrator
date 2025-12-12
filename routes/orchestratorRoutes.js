const express = require('express');
const router = express.Router();
const orchestratorController = require('../controllers/orchestratorController');

router.get('/health', orchestratorController.healthCheck);
router.post('/run', orchestratorController.runPipeline);

module.exports = router;