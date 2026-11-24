// REST API endpoint for travel data
const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

/* GET travel page. */
module.exports.travel = async function(req, res) {
  try {
    // Retrieve trips from REST API
    const response = await fetch(tripsEndpoint, options);

    // Check HTTP response
    if (!response.ok) {
      return res.status(response.status).send(
        'Unable to retrieve travel data'
      );
    }

    const trips = await response.json();

    // Check JSON data
    if (!Array.isArray(trips)) {
      return res.status(502).send(
        'Invalid trip data received'
      );
    }

    // Check for empty trips
    if (trips.length === 0) {
      return res.status(404).send(
        'No trips available'
      );
    }

    // Render travel page
    return res.render('travel', {
      title: 'Travel - Travlr Getaways',
      isTravel: true,
      trips: trips
    });

  } catch (err) {
    console.error('Error fetching trips:', err);

    return res.status(500).send(
      'Error retrieving travel information'
    );
  }
};