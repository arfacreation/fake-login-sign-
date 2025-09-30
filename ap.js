let name = document.getElementById("name")
let father =document.getElementById("father")
let email = document.getElementById("email")
let password = document.getElementById("pass")
let username=document.getElementById("username")
let userfather=document.getElementById("userfather")
let useremail=document.getElementById("useremail")


function sign(){
      if (name.value === "" || father.value === "" || email.value === "" || password.value === "") {
    alert("Please fill all fields");
  } else {
    let info ={
name :name.value,
father : father.value,
email :email.value,
password :password.value
}
let old =localStorage.getItem("info")
let alluserdata=[]
if (old) {
    alluserdata =JSON.parse(old)
}
for (let i = 0; i < alluserdata.length; i++) {
    if (alluserdata[i].email==email.value) {
        alert("this email is already sign in!")
        return
    }
}
alluserdata.push(info)
window.localStorage.setItem("info",JSON.stringify(alluserdata))
 window.location.pathname="/login.html"

}}

function login(){
    let email = document.getElementById("email")
let password=document.getElementById("password")

if (email.value==='' || password.value==="") {
    alert("Please fill all the inputs")
    return
}
let data = localStorage.getItem("info")
if (!data) {
    alert("NO user found please sign in first!")
    window.location.pathname="/index.html"
    return
}
  let alluserdata = JSON.parse(data);
  let log = false
for (let i = 0; i < alluserdata.length; i++) {
    if (alluserdata[i].email === email.value && alluserdata[i].password === password.value) {
    log = true
    let index = i

    localStorage.setItem("index",index)
      break;
    }
    
}
if (log) {
  localStorage.setItem("login", true);
  window.location.pathname = "/profile.html";
} else {
  alert("Invalid email or password");
  return
}

}

  if (window.location.pathname === "/profile.html") {
    let stats = localStorage.getItem("login");
    if (stats !== "true") {
      alert("Please login first");
      window.location.pathname = "/login.html";
    }
  }


function logout() {
  localStorage.removeItem("login");
  window.location.pathname = "/login.html";
}

let alluserdata = [];
let data = localStorage.getItem("info");
if (data) {
  alluserdata = JSON.parse(data);
}
  if (window.location.pathname === "/profile.html") {
let indexno = localStorage.getItem("index")
username.innerHTML+=alluserdata[indexno].name
userfather.innerHTML+=alluserdata[indexno].father
useremail.innerHTML+=alluserdata[indexno].email
  }




