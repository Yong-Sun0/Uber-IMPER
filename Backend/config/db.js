import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({path: './.env'}); // Cargar variables de entorno desde el archivo .env
//import mongoose from 'mongoose';


const connectDB = async () => {
    // colocamos la url de la conexion al infierno para conectarnos a la base de datos de MongoDB Atlas
    const localURI = process.env.MONGO_URI;

    try {
        await mongoose.connect(localURI); 
        console.log('✅ IMPER: Base de datos LOCAL conectada');
    } catch (err) {
        console.error('❌ Error: El servicio de MongoDB no está iniciado en tu Windows');
        console.error('Detalle:', err.message);
    }
};

export default connectDB;