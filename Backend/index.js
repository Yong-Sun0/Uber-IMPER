import express from "express";
import connectDB from './config/db.js'; 
const app = express();
import dns from 'node:dns/promises';
dns.setServers(['8.8.8.8', '1.1.1.1']);

// 1. Middlewares
app.use(express.json());

// 2. Conexión a DB
connectDB(); 

// 3. IMPORTAR LAS RUTAS HACIA LA LIBERTA XD
import authRoutes from './Router/auth.js';
import driverRoutes from './Router/drivers.js';
import clientsRouter from './Router/clients.js';
import profileClientsRouter from './Router/profileClients.js';
import profileDriversRouter from './Router/profileDrivers.js';

// 4. USAR LAS RUTAS (Arreglado)
// Quitamos el nombre de la ruta del prefijo para que se use el que está dentro de los archivos
app.use('/', authRoutes);           // Manejará /login
app.use('/', driverRoutes);         // Manejará /register-driver
app.use('/', clientsRouter);        // Manejará /register
app.use('/', profileClientsRouter); // Manejará /profile/:email
app.use('/', profileDriversRouter); // Manejará /profile-driver/:email
const PORT = 8082;
const IP_LOCAL = '192.168.100.49';

app.listen(PORT, IP_LOCAL, () => {
    console.log(`🚀 IMPER Server listo en http://${IP_LOCAL}:${PORT}`);
});