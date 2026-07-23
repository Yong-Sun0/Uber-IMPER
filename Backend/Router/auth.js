import express from 'express';
const authRoutes = express.Router();
import User from '../models/User.js';
import Driver from '../models/Drives.js'; // Asegúrate de importar el modelo Driver

authRoutes.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        // 1. Buscamos en ambas colecciones
        let account = await User.findOne({ email });
        let isDriver = false;

        // Si no está en User, buscamos en Driver
        if (!account) {
            account = await Driver.findOne({ email });
            isDriver = true;
        }

        // 2. Si no aparece en ninguna, error 404
        if (!account) {
            return res.status(404).json({ success: false, message: "Cuenta no encontrada" });
        }

        // 3. Verificamos contraseña (del que hayamos encontrado)
        if (account.password !== password) {
            return res.status(401).json({ success: false, message: "Contraseña incorrecta" });
        }

        // 4. Enviamos la respuesta unificada
        res.json({
            success: true,
            user: {
                nombre: account.nombre || account.name,
                apellido: account.apellido || "",
                email: account.email,
                telefono: account.telefono || account.phone,
                cedula: account.cedula,
                rol: isDriver ? 'driver' : 'client', // Definimos el rol real
                vehiculo: account.vehiculo || null,
                placa: account.placa || null
            }
        });

    } catch (error) {
        console.error("Error en Login:", error);
        res.status(500).json({ success: false, message: "Error interno del servidor" });
    }
});

export default authRoutes;