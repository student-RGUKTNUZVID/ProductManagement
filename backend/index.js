require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const productsRouter=require('./routes/products');

const app=express();
const PORT=process.env.PORT||5000;

app.use(cors());
app.use(express.json());

app.use('/api/products',productsRouter);

app.get('/',(req,res)=>res.send('Product Management API running'));

async function start(){
  try {
    const uri=process.env.MONGODB_URI;
    if(!uri) throw new Error('MONGODB_URI not set');
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    app.listen(PORT,()=>console.log(`Server listening on port ${PORT}`));
  } catch(err){
    console.error('Startup error:',err.message);
    process.exit(1);
  }
}
start();
