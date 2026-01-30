import express from 'express'
import morgan  from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cors from 'cors';

import ProductRout from './route/ProductRout.js'
import { sql } from './config/db.js';


dotenv.config();
const app = express(); 

const port  = process.env.Port || 3000 ;

// app.use(morgan()); // to log requests
app.use(helmet()); // middle ware for security 
app.use(express.json());
app.use(cors());


app.use('/api/product' , ProductRout)

async function initDB() {
  try {

    await sql`CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    image VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
    `
    
  } catch (error) {
    console.log("error initialising DB");
    
  }
    
} 

initDB().then(()=>{

app.listen(port , ()=>{
    console.log(`the server is running on ${port} port`);
    
})
})