const express = require('express');
const app =  express();
const mongoose = require('mongoose');
const chat = require("./models/chat.js");
const url = 'mongodb://127.0.0.1:27017/chatgpt';
const methodOverride = require("method-override");
const path = require("path");
const ejsMate = require("ejs-mate");
   
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "./views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);



async function main(){
    await mongoose.connect(url);
    console.log("Connected to database");
}

main(); 

app.get("/init", async(req, res)=>{
    let data =  [{
        question: "What is React?", 
        aiResponse: "React is a javascript library for building user interfaces."
    }, 
    {
        question: "What is MongoDB?", 
        aiResponse: "MongoDB is a NoSQL database."
    },
    {
        question: "What is Express?", 
        aiResponse: "Express is a Node.js web framework."
    }
];

let response = await chat.insertMany(data); 
console.log(response);
res.send("data init successfully");
});

app.get("/chatgpt", async(req, res)=>{
    let data = await chat.find({});
    res.render("frontpage.ejs", {data});
});
app.get("/chatgpt/:id", async(req, res)=>{
    let {id} = req.params;
    let fullData = await chat.find({});
    let Data = await chat.find({_id: id});
    res.render("answerpage.ejs", {fullData, Data});
});

app.listen(8080, ()=>{
    console.log(`App is listening on port 8080`);
});


