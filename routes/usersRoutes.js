const {Router} = require("express")
const User = require("../models/users")
usersRouter = Router();

//getting users
usersRouter.get("/users",async (req,res)=>{
    const users = await User.find()
    res.status(200).send({msg:users})
})

//getting user details by using user ID
usersRouter.get("/users/:id/details",async (req,res)=>{
    const user_id = req.params.id
    const user = await User.find({user_id})
    res.status(200).send({msg:`User ${req.params.id}'s details are available`})
})

//adding user
usersRouter.post("/add-user",async (req,res)=>{
    const user = req.body
    const savedUser = new User.save(user);
    res.status(200).send({msg:"user added successfully"})
})

usersRouter.put("/update/users/:id",async (req,res)=>{
    const user2Update = req.params.id;
    const updatedUser = await User.findAndUpdate(user2Update)
    res.status(200).send({msg:`${req.params.id} updated...`})
})

usersRouter.delete("delete/users/:id/",async (req,res)=>{
    const user2Delete = req.params.id;
    const deletedUser = await User.findAndDelete(user2Delete);
    res.status(200).send({msg:`${req.params.id} deleted successfully`})
})

module.exports = usersRouter;