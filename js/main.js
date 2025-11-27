// var alLi = document.querySelectorAll(".links li");

// alLi.forEach((li)=>{
//     li.addEventListener('click',(e)=>{
//         alLi.forEach((li)=>{
//             li.classList.remove("active");
//         })
//         e.currentTarget.classList.add("active")
//     })
// })





// open close cart

var cart = document.querySelector(".cart");
var openCart = document.querySelector(".icon-card");
var closeCart = document.querySelector(".close-cart");


openCart.onclick = open_cart;
closeCart.onclick = close_cart;

function open_cart(){
    cart.classList.add("active");
}

function close_cart(){
    cart.classList.remove("active");
}

// open menu and close menue

    var btn_open = document.querySelector('.btn-open');  
    var btn_close = document.querySelector('.btn-close');  
    var bg_overlay  = document.querySelector(".bg-overlay")
    var menue = document.getElementById("menue");

function open_menu(){
    menue.classList.add("active");
}

function close_menu(){
    menue.classList.remove("active");
}
bg_overlay.onclick = close_menu;
btn_open.onclick = open_menu;
btn_close.onclick = close_menu;

// item img change

    let bigimg = document.querySelector("#big_img");

function changeItem(img){
    bigimg.src = img; 
}


// add item card

var all_prodacts_json;

var items_in_cart = document.querySelector(".items-in-cart");

let prodact_cart = [];

function addtoCart(id,btn){
    prodact_cart.push(all_prodacts_json[id]);
    btn.classList.add("active");
    getCartItems();
}

let count_item = document.querySelector('.count-item');
let count_item_head = document.querySelector('.count_item_head');
let price_cart_total = document.querySelector('.price_cart_total');
let price_cart_Head = document.querySelector(".price-cart-Head");


function getCartItems(){
    let totalOrice = 0;
    let items_c = '';
    for(let i = 0 ; i < prodact_cart.length;i++){
        items_c +=`
        
        <div class="item-cart">
                <img src="${prodact_cart[i].img}" alt="">
                <div class="content">
                    <h4>${prodact_cart[i].name}</h4>
                    <p class="price-cart">$${prodact_cart[i].price}</p>
                </div>
                <button onclick = " removeItemsFromCart(${i})" class="delete-item"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        
        `

        totalOrice+=prodact_cart[i].price;

    }

          items_in_cart.innerHTML = items_c;

          price_cart_Head.innerHTML = "$"+totalOrice;
          count_item.innerHTML = prodact_cart.length;

          count_item_head.innerHTML = `(${prodact_cart.length}Item in Cart)`
         price_cart_total.innerHTML ="$"+totalOrice;
}

function removeItemsFromCart(index){
    prodact_cart.splice(index,1);
    getCartItems();

    let addtoCartButtons = document.querySelectorAll(".fa-cart-plus");

    for(let i = 0 ; i<addtoCartButtons.length;i++){
        addtoCartButtons[i].classList.remove("active");

        prodact_cart.forEach(prodact=>{
             if(prodact.id==i){
                addtoCartButtons[i].classList.add("active")
            }
        })
    }
}

let back_to_top = document.querySelector(".back_to_top");

back_to_top .addEventListener("click",()=>{
    window.scrollTo({
        top : 0,
        behavior: "smooth"
    })
})

