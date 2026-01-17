const express = require("express");
const Sales = require("../models/sales") //importing sales db model
const salesRouter = express.Router();

//getting all sales 
salesRouter.get("/sales",async (req,res)=>{
    try{
        const sales = await Sales.find()
        const payload = sales ? {message:sales} : {message:"No sales found"};
        res.status(200).send(payload)
    }catch(error){
        const payload = error.message.includes("timed out")  ? {message:"Request took too long"} : {message : error.message}
        res.status(500).send(payload)
    }
    
    
    
})
//getting sales details by use of sales ID
salesRouter.get("/sales/:id/details",async (req,res)=>{
    try{
        const { id } = req.params
        const salesByID = await Sales.find({id})
        const data = salesByID ? salesByID : "No sales record found"
        const payload = { message : data }
        res.status(200).send(JSON.stringify(payload))
    }catch(error){
        const errorMessage = error.message.includes("timed out") ? "Request took too long to complete" : error.message;
        res.status(500).send(JSON.stringify(errorMessage))
    }
})
// adding sales
salesRouter.post("/add-sales",async (req,res)=>{
    try{
        const data = req.body
        const sales = new Sales(data);
        const savedSales = await sales.save();
        res.status(200).send(data)
    }catch(error){
res.status(500).send(error.message)
    }
})

//updating sales
salesRouter.put("/update/sales/:id",async (req,res)=>{
    res.status(200).send({msg:`Sales updated`})
})

//deleting sales record
salesRouter.delete("delete/sales/:id",async (req,res)=>{
    res.status(200).send({msg:"sale deleted successfully.."})
})
 
module.exports = salesRouter