const mongoose = require("mongoose");

const chickenSchema = mongoose.Schema(
    {
        breed:{
            type:String,
            required:true
        },
        sex:{
            type:String,
            required:true
        },
        number:{
            type:Number,
            required:true
        },
        age:{
            type:Number,
            required:true
        }
    }
)

const Chicken = mongoose.model("Chicken", chickenSchema);

module.exports = Chicken