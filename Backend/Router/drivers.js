import express from 'express';
const driverRoutes = express.Router();
import Driver from '../models/Drives.js';

driverRoutes.post('/register-driver', async (req, res) => {
    try {
        const newDriver = new Driver(req.body);
        await newDriver.save();
        res.status(201).json({ success: true });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

export default driverRoutes;