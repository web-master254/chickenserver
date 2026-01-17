const {Router} = require("express");
const Expense = require("../models/expenses")
const expenseRouter = Router();

//getting all expenses
expenseRouter.get("/expenses",async (req,res)=>{
    res.status(200).send({msg:"expenses route here"})
})

//getting expense details by specific ID
expenseRouter.get("/expenses/:id/details",async (req,res)=>{
    res.status(200).send({msg:`expense of ID ${req.params.id} details`})
})

//adding expenses
expenseRouter.post("/add-expense", async (req,res)=>{
    res.status(200).send({msg:"expense has been added successfully"})
})
//updating expense record
expenseRouter.put("/update/expenses/:id",async (req,res)=>{
    res.status(200).send({msg:`Expense of ID ${req.params.id} has beeen updated`})
})
expenseRouter.delete("/delete/expenses/:id",async (req,res)=>{
    res.status(200).send({msg:`expense of ID ${req.params.id} has been deleted.`})
})
module.exports = expenseRouter;