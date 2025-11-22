const mongoose=require('mongoose')
const connectdata=async ()=>{
mongoose.connect(process.env.DP).then(()=>{
    console.log("database connected");
    
}
   
).catch((err)=>{
console.log(err);

})
}

module.exports=connectdata;