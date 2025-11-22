const express=require('express')
const app=express()
const path=require('path')
const env=require('dotenv')

const route=require('./routes/send')
const database=require('./config/database')
env.config({path:path.join(__dirname,'config/config.env')})
app.use(express.static(path.join(__dirname,'public')))
database();
app.use(express.json());
app.use(route)
const port=process.env.PORT;
app.listen(port,()=>{
   console.log(`server is running on localhost ${port}`);
})