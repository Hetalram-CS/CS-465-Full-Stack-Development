const express = require('express');
const { expressjwt } = require('express-jwt');

const tripsController = require('../controllers/trips');
const authentication = require('../controllers/authentication');

const router = express.Router();

const requireAuth = expressjwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256']
});

router.post('/register', authentication.register);
router.post('/login', authentication.login);

router.route('/trips')
  .get(tripsController.tripsList)
  .post(requireAuth, tripsController.tripsAddTrip);

router.route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(requireAuth, tripsController.tripsUpdateTrip)
  .delete(requireAuth, tripsController.tripsDeleteTrip);

module.exports = router;