const mongoose =require("mongoose");

const passengerSchema = new mongoose.Schema({
        name:{
            type:String,
            required:true,
        },
        email:{
            type:String,
        },
        phoneNo:{
            type:Number,
            required:true,
            maxLength:10,
        },
        startLocation:{
            type:String,
             required:true,
        },
        destination:{
            type:String,
             required:true,
        },
        date:{
            type:Date,
            required:true,
        },

});

const Passenger = mongoose.model("Passenger" ,passengerSchema);

module.exports =Passenger;