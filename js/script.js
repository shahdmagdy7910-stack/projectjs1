

// /////////////////////////////////////////////////////////////////////header/////

let allpro = document.querySelector(".pro")
let pro = [
    {
        id:1,
        title: "Collar Necklace",
        color:"Category: Neckalec",
        imageUrl:"images/1.jpg",
        price:3000,
    },
    {
        id:2,
        title: "Charms",
        color:"Category: Neckalec",
        imageUrl:"images/9.jpg",
        price:3700,
    },
    {
        id:3,
        title: "Princess",
        color:"Category: Neckalec",
        imageUrl:"images/3.jpg",
        price:4100,
    },
    {
        id:4,
        title: "Opera",
        color:"Category: Neckalec",
        imageUrl:"images/5.jpg",
        price:5000,
    },
    {
        id:5,
        title: "Matinee",
        color:"Category: Neckalec",
        imageUrl:"images/11.jpg",
        price:3300,
    },
    {
        id:6,
        title: "Collar Diamond",
        color:"Category: Neckalec",
        imageUrl:"images/ff.jpg",
        price:3300,
    },
    {
        id:7,
        title: "Riviere",
       color:"Category: Dewelry Set",
        imageUrl:"images/12.jpg",
        price:5000,
    },
    {
        id:8,
        title: "Festoon",
        color:"Category:Gold Ring",
        imageUrl:"images/r1.jpg",
        price:4030, 
    },
    {
        id:9,
        title: "Lavaliere",
        color:"Category: Neckalec",
        imageUrl:"images/15.jpg",
        price:2950, 
    },
]
let searchinput = document.querySelector(".searchinput")
let searchbtn= document.querySelector(".searchbtn")
let select1= document.querySelector(".select1")

searchbtn.addEventListener("click" , function(e){
    e.preventDefault();
    

    let text = searchinput.value.trim().toLowerCase();

    if (text === ""){
        drawItems(pro);
        return;
    }
    let filtered = pro.filter((item) => {
        if(select1 && select1.value === "color"){
         return item.color.toLowerCase().includes(text);
        }else {
            return item.title.toLowerCase().includes(text);
        }
        
    });
    drawItems(filtered)

})



searchinput.addEventListener("input" , function(){
    
    let text = searchinput.value.trim().toLowerCase();

    if (text === ""){
        drawItems(pro);
        return;
    }
    let filtered = pro.filter((item) => {
        if(select1 && select1.value === "color"){
         return item.color.toLowerCase().includes(text);
        }else {
            return item.title.toLowerCase().includes(text);
        }
        
    });
    drawItems(filtered)

})





function drawItems(items = pro){


    let y = items.map((item) => {

         
        return `
        



            
               <div class="pro-im">
                    <img class="pro-im-img" src="${item.imageUrl}" alt="">
                    <div class="pro-im-inf">
                      <h2>${item.title}</h2>
                      <i class="fa-solid fa-gem g"></i><i class="fa-solid fa-gem g"></i><i class="fa-solid fa-gem g"></i>
                      <p>price: $ ${item.price}</p>
                      <p>${item.color}</p>                       
                    </div>
                    <div class="pro-img-bu">
                        <i class="fa-solid fa-heart he" onClick="addToFav(${item.id},this)"></i>
                       <button class="but" onClick="addtocart(${item.id})">Add to Cart</button>
                    </div>

                     
                 </div>
            
            
                  `
    })
    allpro.innerHTML = y .join("");

}
drawItems()




//////////لحد هنا اضافة المنتجات في الصفحة الرئيسية و البحثثثثثثثثثثثثث////////////////////





let shop = document.querySelector(".shop")

let cartproductdiv = document.querySelector(".cart-pro div")

let addeditem = [];


   function addtocart(id) {
  if (sessionStorage.getItem("isLoggedIn") === "true") {
    let choosenitem = pro.find((item) => item.id === id);
    let existing = addeditem.find((item) => item.id === id);

    if (existing) {
      
      existing.qty += 1;
    } else {
      
      addeditem = [...addeditem, { ...choosenitem, qty: 1 }];
    }

    drawCart();
    localStorage.setItem("proIncart", JSON.stringify(addeditem));
    updateTotalBadge();
  } else {
    window.location = "login.html";
  }
}






  

  // دالة رسم كل منتج في div مستقل مع الاسم والسعر وأزرار + و -
  function drawCart() {
    cartproductdiv.innerHTML = "";
    let totalCount = 0;

    addeditem.forEach((item) => {
      totalCount += item.qty;
      cartproductdiv.innerHTML += `
      <div class="cart-title">
        <div class="cart-item" id="cart-item-${item.id}>
          <p style="color:#000; font-size:20px;>${item.title}</p>
          <span>price: $<b id="price-${item.id}">${item.price * item.qty}</b></span>
          <div class="qty-box">
            <button class="but"  onclick="minus(${item.id})">-</button>
            <span id="qty-${item.id}">${item.qty}</span>
            <button class="but"  onclick="plus(${item.id})">+</button>
          </div>
        </div>
       </div> 
      `;
    });

    favItems.forEach((item) => {
    // totalCount += 1; // لإضافة منتج المفضلة للعداد
    let favQty = item.qty || 1;
    totalCount += favQty;
    cartproductdiv.innerHTML += `
    <div class="cart-title">
      <div class="cart-item" id="fav-item-${item.id}">
        <p style="color:#000; font-size:16px;">${item.title} <i class="fa-solid fa-heart"></i></p>
         <span class="lov">price: $ <b>${item.price * favQty}</b></span>
         
        <button class="butt" onclick="minusFav(${item.id})">-</button>
        <span>${favQty}</span>
         <button class="butt" onclick="plusFav(${item.id})">+</button>
        
      </div>
    </div>
    `;
  });

    // تحديث عداد السلة العلوي
    shop.innerHTML = totalCount;
  }

  // دالة الزيادة (+)
  function plus(id) {
    let item = addeditem.find((i) => i.id === id);
    if (item) {
      item.qty += 1;
      localStorage.setItem("proIncart", JSON.stringify(addeditem));
      drawCart();

      document.getElementById(`qty-${id}`).innerHTML = item.qty;
      document.getElementById(`price-${id}`).innerHTML = item.price * item.qty;
      shop.innerHTML = addeditem.reduce((sum,i) => sum + i.qty, 0);
    }
  }

  // دالة النقصان (-)
  function minus(id) {
    let item = addeditem.find((i) => i.id === id);
    if (item) {
      if (item.qty > 1) {
        item.qty -= 1;
        document.getElementById(`qty-${id}`).innerHTML = item.qty;
      document.getElementById(`price-${id}`).innerHTML = item.price * item.qty;
      } else {
        // حذف المنتج بالكامل إذا وصل العدد لصفر
        addeditem = addeditem.filter((i) => i.id !== id);
        document.getElementById(`cart-item-${id}`).remove();
      }
      localStorage.setItem("proIncart", JSON.stringify(addeditem));
      drawCart();
      shop.innerHTML = addeditem.reduce((sum,i) => sum + i.qty, 0);
    }
  }


let cartBox = document.querySelector(".cart-pro");
if (cartBox) {
    cartBox.addEventListener("click" , function(e){
        e.stopPropagation()
    })
}

// النقص والزيادة بتاع ال fav////////////////////////////////////////

function plusFav(id) {
  let target = favItems.find((item) => item.id === id);
  if (target) {
    target.qty = (target.qty || 1) + 1;
    localStorage.setItem("favItems", JSON.stringify(favItems));
    drawCart();
    updateTotalBadge();
  }
}

// نقصان كمية منتج المفضلة (-) أو حذفه إذا وصل للصفر
function minusFav(id) {
  let target = favItems.find((item) => item.id === id);
  if (target) {
    let currentQty = target.qty || 1;
    if (currentQty > 1) {
      target.qty = currentQty - 1;
    } else {
      favItems = favItems.filter((item) => item.id !== id);
    }
    localStorage.setItem("favItems", JSON.stringify(favItems));
    drawCart();
    updateTotalBadge();
  }
}










// //////// اسم المنتج و السعر والزيادة والنقص (في السلة)//////////////////////////////

// 







// /////////////////////////////////////////////
let shoppingcarticon= document.querySelector(".shopping-cart")
let cartsproducts= document.querySelector(".cart-pro")
shoppingcarticon.addEventListener("click" , opencart)

function opencart(){
    if(cartproductdiv.innerHTML !=""){
        if(cartsproducts.style.display=="block"){
            cartsproducts.style.display="none"
        }else{
            cartsproducts.style.display="block"
        }
    }
}



// ////////////القللللللللللللللللللللللللللللللللللللللللب////////////////////




let favItems = JSON.parse(localStorage.getItem("favItems")) || [];

function addToFav(id, icon) {
  if (sessionStorage.getItem("isLoggedIn") === "true") {
    let choosenItem = pro.find((item) => item.id === id);
    let isExist = favItems.some((item) => item.id === id);

    if (isExist) {
      // إذا كان موجوداً في المفضلة، نحذفه (إلغاء الإعجاب)
      favItems = favItems.filter((item) => item.id !== id);
      if (icon) icon.style.color = ""; 
    } else {
      // إذا لم يكن موجوداً، نضيفه للمفضلة
      favItems = [...favItems, choosenItem];
      if (icon) icon.style.color = "#800000"; 

    }

    localStorage.setItem("favItems", JSON.stringify(favItems));
    drawCart();
    updateTotalBadge();
  } else {
    window.location = "register.html";
  }
}




function updateTotalBadge() {
  let cartItems = JSON.parse(localStorage.getItem("proIncart")) || [];
  let favItems = JSON.parse(localStorage.getItem("favItems")) || [];

  let cartCount = cartItems.reduce((total, item) => total + (item.qty || 1), 0);
  let totalCount = cartCount + favCount;

  if (shop) {
    shop.style.display =  "inline-block" ;
    shop.innerHTML = totalCount;
  }
}

updateTotalBadge();