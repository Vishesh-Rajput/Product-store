import express from 'express'
import morgan  from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cors from 'cors';

import ProductRout from './route/ProductRout.js'


dotenv.config();
const app = express(); 

const port  = process.env.Port || 3000 ;

// app.use(morgan()); // to log requests
app.use(helmet()); // middle ware for security 
app.use(express.json());
app.use(cors());


app.use('/api/product' , ProductRout)


app.listen(port , ()=>{
    console.log(`the server is running on ${port} port`);
    
})