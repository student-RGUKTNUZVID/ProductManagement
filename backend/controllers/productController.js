const Product=require('../models/Product');

exports.getProducts=async(req,res)=>{
  try{
    const products=await Product.find().sort({createdAt:-1});
    res.json(products);
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error fetching products'});
  }
};

exports.createProduct=async(req,res)=>{
  try{
    const {name,price,description,category}=req.body;
    if (!name||price==null) return res.status(400).json({error:'Name and price are required'});
    const product=new Product({name,price,description,category});
    const saved=await product.save();
    res.status(201).json(saved);
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error creating product'});
  }
};

exports.updateProduct=async(req,res)=>{
  try{
    const {id}=req.params;
    const {name,price,description,category}=req.body;
    const updated=await Product.findByIdAndUpdate(id,{name,price,description,category},{new:true,runValidators:true});
    if (!updated) return res.status(404).json({error:'Product not found'});
    res.json(updated);
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error updating product'});
  }
};

exports.deleteProduct=async(req,res)=>{
  try{
    const {id}=req.params;
    const deleted=await Product.findByIdAndDelete(id);
    if(!deleted) return res.status(404).json({error:'Product not found'});
    res.json({message:'Product deleted Successfully'});
  }catch(err){
    console.error(err);
    res.status(500).json({error:'Server error deleting product'});
  }
};
