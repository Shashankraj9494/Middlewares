const express = require('express')

const app = express()

const port = 5000

// Middlewares

const firsthandler = ((req,res,next)=>{
    if(10<20){
        next();
    }
})
const secondhandler = ((req,res,next)=>{
    if(10>20){
        next();
    }else{
        res.status(404).send("<h1>you are not allowed")
    };
})
const thirdhandler = ((req,res,next)=>{
    if(30<40){
        next();
    }
})

app.get('/Home',firsthandler,(req,res)=>{
    res.send("Hello,This is Home Page")
})

app.get('/About',secondhandler,(req,res)=>{
    res.send("Hello,This is About Page")
})

app.get('/User/121',thirdhandler,(req,res)=>{
    res.send("Hello,This is User 121 Page")
})

app.listen(port,()=>{
    console.log("server succesfully started")
})