import mongoose from 'mongoose';

const DriverSchema = new mongoose.Schema({
    // Datos Personales
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    telefono: { type: String, required: true },
    cedula: { type: String, required: true, unique: true }, // Filtro de seguridad

    // Datos del Vehículo
    tipoVehiculo: { type: String, enum: ['moto', 'carro'], required: true },
    placa: { type: String, required: true },
   modeloVehiculo: { type: String, required: true }, // Ej: "Empire Keeway" o "Toyota Corolla"

    // Estado de Verificación
    isVerified: { type: Boolean, default: false }, // Tú lo apruebas desde el Panel Admin
    status: { type: String, default: 'pendiente' }, // pendiente, activo, suspendido
    
    // Reputación (Lo que hablamos antes)
    rating: { type: Number, default: 5.0 },
    totalViajes: { type: Number, default: 0 },
    role: { type: String, default: 'driver' }, // client o driver
});

export default mongoose.model('Driver', DriverSchema);