// Import Express
const express = require('express');

// Create API router
const router = express.Router();

// Import Trips controller
const tripsController = require('../controllers/trips');

// GET all trips
router.route('/trips')
  .get(tripsController.tripsList);

// GET individual trip by code
router.route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode);

// Export router
module.exports = router;