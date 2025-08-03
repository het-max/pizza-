//Index.js


const express = require("express");
const connectToDb = require("./db");

const app = express();

// Middleware
app.set("view engine", "ejs")   //tells Express to use EJS files for views.
app.use(express.urlencoded({ extended: true }));  // lets Express read data from HTML forms via req.body.


 
// Routes
app.use("/", ()=>{
    console.log("Testing Purpose")
});


app.listen(8080,async ()=>{
    try{
        await connectToDb();
        console.log("Server running on http ://localhost:8080");
    }
    catch(error)
    {   
        console.log(error)
    }
})


const mongoose = require("mongoose")

async function connectToDb ()
{
   try
   {
    await mongoose.connect("mongodb://127.0.0.1:27017/pizzaDB")
    console.log("Database Connected")
   }
   catch(error)
   {
    console.log(error)
   }
}

module.exports = connectToDb