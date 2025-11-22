

const mail=document.getElementById("mail")
const pass=document.getElementById("pass")
const btn=document.getElementById("btn")
const rn=document.getElementById("roll")
const rmail=document.getElementById("rmail")
const rpass=document.getElementById("rpass")
const rbtn=document.getElementById("btnr")
const aa=document.getElementById("aa")
const ll=document.getElementById("ll")
const namee=document.getElementById("name")
const mobile=document.getElementById("mob")
const api="http://localhost:3000/";



rbtn.onclick = async()=>{
    if(!rmail.value && !rpass.value && !rn.value){
   return alert("plz fill the form")
    }
   try {
        const oo={
          name:namee.value,
          mobile:mobile.value,
          login:rmail.value,
          password:rpass.value,
          rollno:rn.value
        }

const res=await fetch(`${api}send`,{
  method:"POST",
  headers:{
      "Content-Type":"application/json"
  },
  body:JSON.stringify(oo)
})
const data=await res.json();
if(data.sts){
 return alert("data registerd succesfully")
}else{
  alert("id alredy exit")
}
   } catch (error) {
    console.log(error); 
   }
}
btn.onclick = async () => {
  const obj = {
    rollno: mail.value,
    password: pass.value,
  };
  try {
    const res = await fetch(`${api}login`, {
      method: "POST",  
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(obj),
    });
    const data = await res.json();
    console.log("Response:", data);
    if (data.sts) {
      console.log(data.token);
      console.log(data.user);
      localStorage.setItem("token",data.token)
      alert("✅ User verified!");
      window.location.href = "home.html";
    } else {
      alert("❌ Invalid login or password");
    }
  } catch (err) {
    console.error("Error:", err);
  }
};


aa.onclick = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${api}test`, {
      method: "GET",
      headers: {  
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      }
    });

    const data = await res.json();
   ll.innerText= `name:${data.gg.name} rollno:${data.gg.rollno}`;
   
  } catch (err) {
    console.log(err);
    ll.innerText="you are not authorised"
  }
};



