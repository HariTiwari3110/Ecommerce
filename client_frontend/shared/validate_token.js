const token=sessionStorage.getItem("token");
if(!token){
alert("Invalid Token")
location.href="../shared/login.html"
throw "Invalid Token"}

validateToken();
async function validateToken(){
const response=await fetch("http://localhost:3000/auth/verifytoken",{
method:"GET",
headers:{
"content-type":"application/json",
"Authorization":token
}
})

const responseData=await response.json()
if(responseData.error){
alert(responseData.message)
location.href="./login.html"
throw "Invalid Token"
return
}
}