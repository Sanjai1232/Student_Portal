async function fetchUserData() {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Not logged in!");
        window.location.href = "index.html";
        return;
      }

      const res = await fetch("http://localhost:3000/home", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (res.status === 403 || res.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "index.html";
        return;
      }
      const data = await res.json();
      console.log(data);
      
      document.getElementById("user-info").innerHTML =
        `<h2>Welcome:${data.gg.name}</h2>
         <p> your Rollnumber: ${data.gg.rollno}</p>
         <p>mobile No:: ${data.gg.mobile}</p>`;
    }


fetchUserData()
const bb=document.getElementById("edit")
bb.onclick=function re(){
  window.location.href="edit.html"
}

const dlt=document.getElementById("dlt")
dlt.onclick=async function name(params) {
    alert("this data will be deleted")
    const token=localStorage.getItem("token")
    const res=await fetch("http://localhost:3000/dlt",{
        method:"DELETE",
        headers:{
        "Content-Type":"application/json",
       "Authorization": `Bearer ${token}`
        }
    })
    const data=await res.json();
    if(data.msg=="suceesfully dleted"){
        alert("deleted succesfully")
       window.location.href="index.html"
    }
    else{
        alert("something went wrong")
    }
    

}

const logoutBtn = document.getElementById("logout");
logoutBtn.onclick = function() {
  localStorage.removeItem("token")
  alert("Logged out successfully!");
  window.location.href = "index.html";
}