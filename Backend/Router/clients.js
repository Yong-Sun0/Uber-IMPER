import express from 'express';
const clientsRouter = express.Router();
import User from '../models/User.js';
import Driver from '../models/Drives.js';

clientsRouter.post('/register', async (req, res) => {
    try {
        const { nombre, apellido, email, password, telefono, cedula } = req.body; 
        
        // 2. Mapeamos los datos exactamente como los pide tu esquema user.js
        const newUser = new User({ 
            name: nombre,     // Tu esquema pide 'name', le pasamos 'nombre'
            email: email,
            password: password, 
            telefono: telefono, // Tu esquema pide 'telefono'
            role: 'client'      // Por defecto es cliente
        });
        
        await newUser.save();
        // IMPORTANTE: Siempre responde con un JSON
        res.status(201).json({ success: true, message: "Usuario creado" });
    } catch (error) {
        console.error(error);
        // Si hay error, también responde con JSON, no con texto
        res.status(500).json({ success: false, message: error.message });
    }
});

export default clientsRouter;