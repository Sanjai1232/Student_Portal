

const n=document.getElementById("name")
const rn=document.getElementById("rn")
const sub=document.getElementById("sub")
const mm=document.getElementById("mon")
const ad=document.getElementById("sd")

  const token=localStorage.getItem("token")
 async function verify(){
  
    if(!token){
        alert("You are not verified")
        window.location.href="index.html"
        return
    }
    const api="http://localhost:3000/edit"
    const res=await fetch(api,{
        method:"PUT",
         headers: {
          "Authorization": `Bearer ${token}`
        }
    })
    if (res.status === 403 || res.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "index.html";
        return;
      }
}
verify();
sub.onclick=async function edit() {
    if(!n.value && !rn.value){
        alert("plz fill the form")
        return
    }
     const obj={
       name: n.value,
       address:ad.value,
       mobile:mm.value
     }
    const res= await fetch("http://localhost:3000/edit",{
        method:"PUT",
          headers:{
      "Content-Type":"application/json",
       "Authorization": `Bearer ${token}`
  },
     body: JSON.stringify(obj),
    })
    const data= await res.json();
    console.log(`  id=${data.msg}`);
    if(data.sts){
        alert("data updated succesfully")
        window.location.href="home.html"
    }  
}      


