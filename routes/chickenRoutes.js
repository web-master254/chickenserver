const express = require('express')
const Chicken = require("../models/chicken");
const chickenRoutes = express.Router();
// Chicken Routes
chickenRoutes.get('/chicken', async (req, res) => {
    res.send(JSON.stringify({msg:"No chicken found"}));
});
chickenRoutes.get("/chicken/:id/details",async (req,res)=>{
    const id = req.params.id
    const report = id >20 ? "greater" : "less than 20"
    res.status(200).send({msg:report})
})

chickenRoutes.post("/add-chicken",async (req,res)=>{
    res.status(200).send({msg:"200 true"})
})
chickenRoutes.delete("delete/chicken/:id",async (req,res)=>{
    res.status(200).send({msg:"chicken deleted successfully.."})
})

 chickenRoutes.put("update/chicken/:id",async (req,res)=>{
    res.status(200).send({mgs:`${req.params.id} updated successfully`})
 })
module.exports = chickenRoutes