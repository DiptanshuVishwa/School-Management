const pool = require('../config/db');
const { calculateDistance } = require('../utils/distanceCalculator');

// @desc    Add a new school
// @route   POST /api/addSchool
const addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;

        // Validations
        if (!name || typeof name !== 'string' || name.trim() === '') {
            return res.status(400).json({ success: false, message: 'Invalid or missing "name" field' });
        }
        if (!address || typeof address !== 'string' || address.trim() === '') {
            return res.status(400).json({ success: false, message: 'Invalid or missing "address" field' });
        }
        if (typeof latitude !== 'number' || latitude < -90 || latitude > 90) {
            return res.status(400).json({ success: false, message: 'Invalid or missing "latitude", must be a number between -90 and 90' });
        }
        if (typeof longitude !== 'number' || longitude < -180 || longitude > 180) {
            return res.status(400).json({ success: false, message: 'Invalid or missing "longitude", must be a number between -180 and 180' });
        }

        // Insert into database
        const query = `
            INSERT INTO schools (name, address, latitude, longitude) 
            VALUES (?, ?, ?, ?)
        `;
        const [result] = await pool.execute(query, [name, address, latitude, longitude]);
        
        console.log("School added:", result.insertId);

        return res.status(201).json({
            success: true,
            data: {
                id: result.insertId,
                name,
                address,
                latitude,
                longitude
            }
        });

    } catch (error) {
        console.error('Error in addSchool:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error while adding school'
        });
    }
};

// @desc    List all schools sorted by distance
// @route   GET /api/listSchools
const listSchools = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        // Validations
        if (!latitude || isNaN(latitude)) {
            return res.status(400).json({ success: false, message: 'Invalid or missing "latitude" query parameter' });
        }
        if (!longitude || isNaN(longitude)) {
            return res.status(400).json({ success: false, message: 'Invalid or missing "longitude" query parameter' });
        }

        const userLat = parseFloat(latitude);
        const userLon = parseFloat(longitude);

        // Fetch all schools from DB
        const [schools] = await pool.execute('SELECT * FROM schools');

        // Calculate distance and map to new array
        const schoolsWithDistance = schools.map(school => {
            const distance = calculateDistance(userLat, userLon, school.latitude, school.longitude);
            return {
                ...school,
                distance // Includes distance field as requested
            };
        });

        // Sort by distance (ascending)
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);

        return res.status(200).json({
            success: true,
            data: schoolsWithDistance
        });

    } catch (error) {
        console.error('Error in listSchools:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error while fetching schools'
        });
    }
};

module.exports = {
    addSchool,
    listSchools
};
