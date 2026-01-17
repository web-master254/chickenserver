const mongoose = require("mongoose")

const sales = new mongoose.Schema(
    {
        chickenSold:Number,
        price:Number,
        total:Number,
        dateOfSale:Date,
        salesID : mongoose.Schema.Types.ObjectId
    }
)

const Sales = mongoose.model('Sales', sales);

module.exports = Sales;