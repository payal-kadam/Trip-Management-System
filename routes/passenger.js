const express =require("express");
const router =express.Router();
const Passenger =require("../model/passenger.js");

router.get("/" ,async(req ,res)=>{
    let passengers = await Passenger.find();
    console.log(passengers);
    res.render("tripManager/index" ,{passengers});
});

//New page create
router.get("/new" , (req ,res) =>{
    res.render("tripManager/new");
});
router.get("/:id/show" ,async(req ,res) =>{
    let {id} = req.params;
    const p=await Passenger.findById(id);
    res.render(`tripManager/show` ,{p});
});


// create a new route
router.post("/" ,async(req ,res) =>{
    let data= new Passenger(req.body.passengers);
    await data.save();
    res.redirect("/passengers");
});

router.get("/:id/edit" ,async(req ,res)=>{
    let {id} =req.params;
    let passengerData= await Passenger.findById(id);
    res.render("tripManager/edit" ,{passengerData});
});

router.put("/:id" , async(req ,res) =>{
    let {id} =req.params;
    await Passenger.findByIdAndUpdate(id , req.body.passengers);
    res.redirect("/passengers");
} );

router.delete("/:id" ,async(req,res) =>{
    let {id} =req.params;
    await Passenger.findByIdAndDelete(id);
    res.redirect("/passengers");
});

module.exports =router;