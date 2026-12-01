

let proIncart = localStorage.getItem("proIncart");
let allpro = document.querySelector(".pro");
let totalDiv = document.querySelector(".total-price");
let shop = document.querySelector(".shop")
let items = proIncart ? JSON.parse(proIncart) : [];


  drawcatsproducts(items);


function drawcatsproducts(pro) {
   
if (!pro || pro.length === 0) {
        if (allpro) allpro.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
        if (totalDiv) totalDiv.innerHTML = `Total Price: $0.00`;
        if (shop) shop.innerHTML = 0;
        return;
    }


  let totalPrice = 0;
   let totalQty = 0;

  let y = pro.map((item) => {
    let qty = item.qty || 1;
    let itemTotal = item.price * qty;
    totalPrice += itemTotal;
    totalQty += qty;

    return `
      <div class="pro-im" id="a">
        <img class="pro-im-img" id="b" src="${item.imageUrl}" alt="">
        <div class="pro-im-inf" id="c">
          <h2>${item.title}</h2>
          
          <p>${item.color}</p>
          <p>price:$${itemTotal}</p>
    <div class="cart-buttom-row">      
             <div class="action">
          <div class="qty-controls id="d">
            <button type="button" id="ee" onclick="decreaseQty(${item.id})">-</button>
            <span>${qty}</span>
            <button type="button" id="ee"  onclick="increaseQty(${item.id})">+</button>
          </div>
        </div>

        <div class="pro-img-bu">
          <button class="but" id="f" onclick="removefromcart(${item.id})">Remove From Cart</button>
        </div>
     </div>   
        </div>
      </div>
    `;
  });

  

  if (allpro) allpro.innerHTML = y.join("");
  if (totalDiv) totalDiv.innerHTML = `Total Price: $${totalPrice.toFixed(2)};`
  if (shop) shop.innerHTML = totalQty;
}

// دالة الزيادة (+)
function increaseQty(id) {
  let target = items.find((i) => i.id === id);
  if (target) {
    target.qty = (target.qty || 1) + 1;
    updateCart();
  }
}

// دالة النقصان (-)
function decreaseQty(id) {
  let target = items.find((i) => i.id === id);
  if (target) {
    if (target.qty > 1) {
      target.qty -= 1;
    } else {
      items = items.filter((i) => i.id !== id);
    }
    updateCart();
  }
}

// دالة الحذف من السلة
function removefromcart(id) {
  items = items.filter((i) => i.id !== id);
  updateCart();
  
}

// تحديث السلة في الـ localStorage والصفحة
function updateCart() {
  localStorage.setItem("proIncart", JSON.stringify(items));
  drawcatsproducts(items);
  updateTotalBadge();
}


// 2. قسم المنتجات المفضلة (Favorite Items)


let favContainer = document.querySelector(".fav-pro");
let favItems = JSON.parse(localStorage.getItem("favItems")) || [];

function drawFavProducts(favs = favItems) {
  if (!favContainer) return;
  
  if (!favs || favs.length === 0) {
        favContainer.innerHTML = `<p class="empty-msg">You have no favorite items.</p>`;
        return;
    }


  let favHTML = favItems.map((item) => {
    return `
      <div class="fav-card">
        <img src="${item.imageUrl}" alt="${item.title}">
        <h3>${item.title}</h3>
       
        <p>${item.color}</p>
        <i class="fas fa-heart fav-heart" onclick="removeFav(${item.id})" style="color: red; cursor: pointer;"></i>
      </div>
    `;
  });

  favContainer.innerHTML = favHTML.join("");
}

// دالة إزالة المنتج من المفضلة عند الضغط على القلب
function removeFav(id) {
  favItems = favItems.filter((i) => i.id !== id);
  localStorage.setItem("favItems", JSON.stringify(favItems));
  drawFavProducts();
  drawcatsproducts(items);
  updateTotalBadge();
}

// تشغيل رسم المفضلة عند فتح الصفحة
drawFavProducts(favItems);





let userInfo = document.querySelector("#user-info");
let userData = document.querySelector("#user");
let logoutBtn = document.querySelector("#logout");

// 1. التحقق من تسجيل الدخول وعرض اسم المستخدم
if (localStorage.getItem("isLoggedIn") === "true") {
  if (userInfo) userInfo.style.display = "flex";
  if (userData) userData.innerHTML = localStorage.getItem("firstname");
} else {
  // إذا لم يكن مسجلاً ينقله لصفحة Login
  // window.location = "login.html";
}

// 2. تفعيل زر تسجيل الخروج (Logout)
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("isLoggedIn");
    setTimeout(() => {
      window.location = "login.html";
    }, 1000);
  });
}






function updateTotalBadge() {
  // let badge = document.querySelector(".shop"); 
  let cartItems = JSON.parse(localStorage.getItem("proIncart")) || [];
  let favItems = JSON.parse(localStorage.getItem("favItems")) || [];

  let cartCount = cartItems.reduce((total, item) => total + (item.qty || 1), 0);
  let totalCount = cartCount + favItems.length;

  if (shop) {
    shop.style.display =  "inline-block" ;
    shop.innerHTML = totalCount;
  }
}

updateTotalBadge();




