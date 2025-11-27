
// open and close filter

var filter = document .querySelector(".fillter");
var btn_filter = document.querySelector(" .btn_fillter");

btn_filter.onclick = open_filter;

function open_filter(){
    filter.classList.toggle("active")
}


fetch('js/items.json')
.then((response)=>response.json())
.then(data=>{
    const prodacts_div = document.getElementById("prodacts_div");

   all_prodacts_json = data; 
   data.forEach(product => {

    // Math.floor((product.old_price - product.price) / product.old_price * 100);
    const old_price_paragraph = product.old_price ? `<p><span class = "old_price">$${product.old_price}</span></p>` : "";
    const persent_disc_div = product.old_price ? `<span class="sale-present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span>` :"";


        prodacts_div.innerHTML +=`
        
        <div class="prodact swiper-slide">
                        <div class="icons">
                            <span><i onclick ="addtoCart(${product.id},this)" class="fa-solid fa-cart-plus"></i></span>
                            <span><i class="fa-solid fa-heart"></i></span>
                            <span><i class="fa-solid fa-share"></i></span>
                        </div>

                        ${persent_disc_div}

                        <div class="img_prodact">
                            <img src="${product.img}" alt="">
                            <img class="img_hover" src="${product.img_hover}" alt="">
                        </div>

                        <h3 class="name_prodact"><a href="#">
                            ${product.name}
                        </a></h3>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${old_price_paragraph}
                        </div>
                    </div>
        
        `
   });
})
