import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './configs/db.js';
import 'dotenv/config'
import userRouter from './routes/userRoute.js';
import sellerRouter from './routes/SellerRoute.js';
import connectCloudinary from './configs/cloudinary.js';
import productRouter from './routes/ProductRoute.js';
import cartRouter from './routes/CartRoute.js';
import addressRouter from './routes/AddressRoute.js';
import orderRouter from './routes/OrderRoute.js';

const app = express();

const port = process.env.PORT ||  4000;

await connectDB();

await connectCloudinary();

//Allow Multiple Origins

const allowedOrigins = ['http://localhost:5173']
//Middle Ware Configration

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.get ('/', (req , res) => res.send("API IS WORKING")) 
app.use ('/api/user' , userRouter)
app.use ('/api/seller' , sellerRouter)
app.use ('/api/product' , productRouter)
app.use ('/api/cart' , cartRouter)
app.use  ('/api/address' , addressRouter)
app.use ('/api/order' , orderRouter)

app.listen(port,()=>{
    console.log(`Server is rinning on http://localhost:${port}`)
})