
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let loginbtn = document.querySelector("#sign-in")

let getemail = localStorage.getItem("email")
let getpassword = localStorage.getItem("password")

// loginbtn.addEventListener("click" , function(a){
//    a.preventDefault()
//    if(email.value === "" || password.value === ""){
//     alert("pleas fill data")
//    } else{
//      if(getemail && getemail.trim() === email.value.trim() && getpassword && getpassword.trim() === password.value){

//       // sessionStorage.setItem("isloggedin" , "true")
//         setTimeout( () => {
//             window.location = "index.html"
//           } , 1000)

//      }else{
//         alert("email or password is wrong")
//      }
//    }
// })


loginbtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (email.value === "" || password.value === "") {
    alert("Please fill all fields");
  } else {
    if (
      getemail &&
      getemail.trim() === email.value.trim() &&
      getpassword &&
      getpassword === password.value
    ) {
      // ✅ هذا هو السطر المطلوب لإخفاء أزرار Login و Register بعد الدخول
      sessionStorage.setItem("isLoggedIn", "true");

      setTimeout(() => {
        window.location = "index.html";
      }, 1500);
    } else {
      alert("Email or Password is wrong!");
    }
  }
});


