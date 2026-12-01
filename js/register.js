//  alert("please fill data")
let firstname = document.querySelector("#firstname")
let email = document.querySelector("#email")
let password = document.querySelector("#password")


let registerbtn = document.querySelector("#sign-up")

registerbtn.addEventListener("click" , function(a){
      a.preventDefault()
    if(firstname.value ===""  || email.value ===""  || password.value ===""){
        alert("please fill data")
    }else{
        localStorage.setItem("firstname" , firstname.value);
         localStorage.setItem("email" , email.value);
          localStorage.setItem("password" , password.value);

          alert("Account created successfully!")

          setTimeout( () => {
            window.location = "login.html"
          } , 1300)
    }

})

