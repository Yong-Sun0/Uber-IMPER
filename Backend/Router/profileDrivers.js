// este es donde estara el perfil de lo que me haran ganar mas dinero, los drivers, y los clientes, y todo lo que tenga que ver con el perfil de cada uno

import express from 'express';
const profileDriversRouter = express.Router();
import Driver from '../models/Drives.js';

profileDriversRouter.get('/profile-driver/:email', async (req, res) => {
    try {
        const driver = await Driver.findOne({ email: req.params.email });
        if (!driver) {
            return res.status(404).json({ success: false, message: "Conductor no encontrado" });
        }
        res.json({
            success: true,
            driver: {
                nombre: driver.nombre || driver.name,
                apellido: driver.apellido,
                email: driver.email,
                telefono: driver.telefono,
                cedula: driver.cedula,
                vehiculo: driver.vehiculo || "No registrado",
                placa: driver.placa || "S/P",
                status: driver.status || "Activo"
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default profileDriversRouter;