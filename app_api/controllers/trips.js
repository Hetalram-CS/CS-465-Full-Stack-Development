// Import the Trip model
const Trip = require('../models/travlr');

// GET /api/trips - Retrieve all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();

    if (trips.length === 0) {
      return res.status(404).json({
        message: 'No trips found'
      });
    }

    return res.status(200).json(trips);

  } catch (err) {
    console.error('Error retrieving trips:', err);

    return res.status(500).json({
      message: 'Error retrieving trips'
    });
  }
};

// GET /api/trips/:tripCode - Retrieve one trip
const tripsFindByCode = async (req, res) => {
  try {
    const tripCode = req.params.tripCode;

    const trips = await Trip.find({
      code: tripCode
    }).exec();

    if (trips.length === 0) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json(trips[0]);

  } catch (err) {
    console.error('Error retrieving trip:', err);

    return res.status(500).json({
      message: 'Error retrieving trip'
    });
  }
};

// Export both controllers
module.exports = {
  tripsList,
  tripsFindByCode
};