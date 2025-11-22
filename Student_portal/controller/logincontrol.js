const model=require('../model/loginmodel')
const bycrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
exports.auth = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }
    jwt.verify(token, "000", (err, decoded) => {
      if (err) return res.status(403).json({ message: "Invalid token" });
      req.user = decoded;
       next();
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.send = async (req, res, next) => {

  const rn=req.body.rollno
   const irruka=await model.findOne({rollno: req.body.rollno})
   if(!irruka){
  try {
     const ss = await model.create(req.body); 
    console.log(req.body);
    res.json({
      sts:true,
      ss,
      mesg: true,
    });
  } catch (err) {
     res.json({
      message:err
     })
  };}else{
     console.log("false");
    res.json({
      sts:false
     
      
    })
   }
  }


  exports.login=async (req,res,next)=>{
   try {
   const user= await model.findOne({ rollno: req.body.rollno})   
   if(!user){
     return res.status(404).json( {
      sts:false,
      message:"no user found"})
   }
 const result= await bycrypt.compare(req.body.password,user.password)
   if (!result) {
      return res.json({message:"invalid pass or id",sts:false
      })
   }else{  

      const payload={subject: user._id}
      const token=jwt.sign(payload,"000",{expiresIn:"30m"})
       console.log("user login succes",);
       return res.json({
         sts:true,
        message:"user found",
        user,
        token
      })
   }
   } catch (error) {
    console.log(error);
   }
}

exports.home=async(req,res,next)=>{
  const gg= await model.findById(req.user.subject)
  res.json({
    gg,
    msg:"super"
  })
}

exports.edit=async(req,res,next)=>{
  try {
    const id = req.user.subject; 
    const updated = await model.findByIdAndUpdate(id, req.body);

    if (!updated) {
      return res.status(404).json({ sts: "failed", msg: "User not found" });
    }
    res.json({
      sts: true,
      msg: "User updated successfully",
      updated,
      id
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ sts: "failed", msg: "Server error" });
  }
}
 exports.dlt =async(req,res,next)=>{
     try{
               const uuid=req.user.subject
               const dlt=await model.findByIdAndDelete(uuid)
               res.json({
                  msg:"suceesfully dleted",
                  dlt
               })
     }catch(err){
      res.json({
        msg:"not succesfull something went wrong from server"
      })
     }
 }
exports.test=async(req,res,next)=>{
  const gg= await model.findById(req.user.subject)
  console.log(req.user.subject);
   res.json({
      "sucess":"done",
      gg
   })
}