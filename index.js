require('dotenv').config()

const express=require('express')

const app=express()

const port=4000

app.get('/',(req,res)=>{
    res.send('Hello world')
})

app.get('/twitter',(req,res)=>{
    res.send('hello Tarif')
})

app.get('/login',(req,res)=>{
    res.send('<h1>please Login</h1>')
})

app.listen(process.env.PORT,()=>{
    console.log(`example app running on ${process.env.PORT}`)
})