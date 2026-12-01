let userinfo = document.querySelector("#user-info")
let userdate = document.querySelector("#user")
let links = document.querySelector("#links")

if(sessionStorage.getItem("isLoggedIn")){
    if (links){
        links.remove()
    }
     
    userinfo.style.display = "flex"
    userdate.innerHTML = "Hello,  " + localStorage.getItem("firstname")
}

// let logoutbtn = document.querySelector("#logout")
// logoutbtn.addEventListener("click" , function(){
//     localStorage.clear();
//     // localStorage.removeItem("proIncart")

//     setTimeout(() => {
//         window.location = "login.html";
//     } , 1500)
// })

let logoutbtn = document.querySelector("#logout");
if (logoutbtn) {
  logoutbtn.addEventListener("click", function(e) {
    e.preventDefault(); // يمنع المتصفح من الهروب لصفحة login قبل الحذف
    sessionStorage.removeItem("isLoggedIn");
    localStorage.removeItem("proIncart");
    localStorage.removeItem("favItems")
    window.location = "login.html";
  });
}