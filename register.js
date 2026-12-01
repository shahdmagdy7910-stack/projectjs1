 
let firstname = document.querySelector("#firstname")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let lastname = document.querySelector("#lastname")


let registerbtn = document.querySelector("#sign-up")

registerbtn.addEventListener("click" , function(a){
      a.preventDefault()
    if(firstname.value ===""  || lastname.value ==="" || email.value ===""  || password.value ==="" ){
        alert("please fill data")
    }else{
        localStorage.setItem("firstname" , firstname.value);
        localStorage.setItem("lastname" , lastname.value);
         localStorage.setItem("email" , email.value);
          localStorage.setItem("password" , password.value);

          setTimeout( () => {
            window.location = "login.html"
          } , 1000)
    }

})

