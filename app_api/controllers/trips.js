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

// POST /api/trips - Add a new trip
const tripsAddTrip = async (req, res) => {
  try {
    const {
      code,
      name,
      length,
      start,
      resort,
      perPerson,
      image,
      description
    } = req.body;

    // Check required fields
    if (
      !code ||
      !name ||
      !length ||
      !start ||
      !resort ||
      !perPerson ||
      !image ||
      !description
    ) {
      return res.status(400).json({
        message: 'All trip fields are required'
      });
    }

    // Check whether trip code already exists
    const existingTrip = await Trip.findOne({ code });

    if (existingTrip) {
      return res.status(409).json({
        message: 'Trip code already exists'
      });
    }

    // Create and save the new trip
    const newTrip = await Trip.create({
      code,
      name,
      length,
      start,
      resort,
      perPerson,
      image,
      description
    });

    return res.status(201).json(newTrip);

  } catch (err) {
    console.error('Error adding trip:', err);

    if (err.code === 11000) {
      return res.status(409).json({
        message: 'Trip code already exists'
      });
    }

    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: err.message
      });
    }

    return res.status(500).json({
      message: 'Error adding trip'
    });
  }
};

// PUT /api/trips/:tripCode - Update an existing trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const {
      code,
      name,
      length,
      start,
      resort,
      perPerson,
      image,
      description
    } = req.body;

    const updatedTrip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code,
        name,
        length,
        start,
        resort,
        perPerson,
        image,
        description
      },
      {
        new: true,
        runValidators: true
      }
    ).exec();

    if (!updatedTrip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json(updatedTrip);

  } catch (err) {
    console.error('Error updating trip:', err);

    if (err.code === 11000) {
      return res.status(409).json({
        message: 'Trip code already exists'
      });
    }

    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: err.message
      });
    }

    return res.status(500).json({
      message: 'Error updating trip'
    });
  }
};

// DELETE /api/trips/:tripCode - Delete an existing trip
const tripsDeleteTrip = async (req, res) => {
  try {
    const deletedTrip = await Trip.findOneAndDelete({
      code: req.params.tripCode
    }).exec();

    if (!deletedTrip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json({
      message: 'Trip deleted successfully',
      trip: deletedTrip
    });

  } catch (err) {
    console.error('Error deleting trip:', err);

    return res.status(500).json({
      message: 'Error deleting trip'
    });
  }
};

// Export controllers
module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};