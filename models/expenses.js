const mongoose = require("mongoose")

const expensesSchema = mongoose.Schema(
    {
        expense:{
            type:String,
            required:true,
        },
        amount:{
            type:Number,
            required:true
        },
        date:{
            type:Date,
            required:true
        },
        quantity:{
            type:Number,
            required:true
        }

    },{timestamp:true}
)

const Expenses = mongoose.model("Expenses",expensesSchema)

module.exports = Expenses