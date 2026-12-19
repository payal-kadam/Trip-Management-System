const mongoose = require("mongoose");
const initData = require("./data.js")
const Passenger =require("../model/passenger.js");

main()
.then(() =>{
    console.log("connection successful");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/TripAppointment');
}

const initDB = async() =>{
    await Passenger.deleteMany({});
    await Passenger.insertMany(initData.data);

}
initDB();