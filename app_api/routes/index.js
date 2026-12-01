// Import Express
const express = require('express');

// Create API router
const router = express.Router();

// Import Trips controller
const tripsController = require('../controllers/trips');

// GET all trips and POST a new trip
router.route('/trips')
  .get(tripsController.tripsList)
  .post(tripsController.tripsAddTrip);

// GET, PUT and DELETE individual trip by code
router.route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(tripsController.tripsUpdateTrip)
  .delete(tripsController.tripsDeleteTrip);

// Export router
module.exports = router;