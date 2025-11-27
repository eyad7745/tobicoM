fetch('js/items.json')
.then((response)=>response.json())
.then(data=>{
    const swiper_items_sale = document.getElementById('swiper_items_sale');
    const other_product_swiper = document.getElementById("other_product_swiper");
    const other_product_swiper2 = document.getElementById("other_product_swiper2");

   all_prodacts_json = data; 
   data.forEach(product => {
    if(product.old_price){
        const persent = Math.floor((product.old_price - product.price) / product.old_price * 100);
        swiper_items_sale.innerHTML +=`
        
        <div class="prodact swiper-slide">
                        <div class="icons">
                            <span><i onclick ="addtoCart(${product.id},this)" class="fa-solid fa-cart-plus"></i></span>
                            <span><i class="fa-solid fa-heart"></i></span>
                            <span><i class="fa-solid fa-share"></i></span>
                        </div>

                        <span class="sale-present">%${persent}</span>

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
                            <p class="old_price">$${product.old_price}</p>
                        </div>
                    </div>
        
        `
    }
   });

      data.forEach(product => {
        other_product_swiper.innerHTML +=`
        <div class="prodact swiper-slide">
                        <div class="icons">
                            <span><i onclick ="addtoCart(${product.id},this)" class="fa-solid fa-cart-plus"></i></span>
                            <span><i class="fa-solid fa-heart"></i></span>
                            <span><i class="fa-solid fa-share"></i></span>
                        </div>

                        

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
                        </div>
                    </div>
        
        `
   });

         data.forEach(product => {
        other_product_swiper2.innerHTML +=`
        <div class="prodact swiper-slide">
                        <div class="icons">
                            <span><i onclick ="addtoCart(${product.id},this)" class="fa-solid fa-cart-plus"></i></span>
                            <span><i class="fa-solid fa-heart"></i></span>
                            <span><i class="fa-solid fa-share"></i></span>
                        </div>

                        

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
                        </div>
                    </div>
        
        `
   });
})
