let btn = document.querySelectorAll(".add-btn");
let productCount = document.querySelector(".cart-count");
let container = document.querySelector(".cart-items");
let p = document.querySelector(".empty-cart");
let total = document.querySelector(".cartTotal span");
let Product = [
    {
        id : 0,
        name : "ماوس گیمینگ RGB",
        Description : "ماوس حرفه‌ای با نورپردازی و دقت بالا",
        price : 850000
    },
    {
        id : 1,
        name : "کیبورد مکانیکی",
        Description : "سوییچ آبی، مناسب تایپ و گیم",
        price : 1450000
    },
    {
        id : 2,
        name : "هدفون بلوتوث",
        Description : "بی‌سیم با نویز کنسلینگ و باس قوی",
        price : 2100000
    },
    {
        id : 3,
        name : "هارد اکسترنال ۱ ترابایت",
        Description : "پرسرعت و مقاوم در برابر ضربه",
        price : 1780000
    },
    {
        id : 4,
        name : "وبکم Full HD",
        Description : "کیفیت ۱۰۸۰p مناسب کلاس و جلسه آنلاین",
        price : 920000
    },
    {
        id : 5,
        name : "استند لپ‌تاپ آلومینیومی",
        Description : "خنک‌کننده و قابل تنظیم ارتفاع",
        price : 680000
    },
]
let Arr = JSON.parse(localStorage.getItem("cart")) || [];
// let Arr = [];
btn.forEach(function(e){
    e.addEventListener("click" , (a)=>{
        if(a.target.matches(".add-btn")){
            let T = a.target.closest(".add-btn");
            let K = Array.from(document.querySelectorAll(".add-btn"));
            let index = K.indexOf(T);
            console.log(index);
            Product.forEach(function(b){
                if(index === b.id){
                    Arr.push(b); 
                }
            })
            rendercart();
        }
    })
})
function rendercart(){
    container.textContent = "";
    let number = 0;
    if(Arr.length === 0){
        container.innerHTML = `<p class="empty-cart">هنوز محصولی اضافه نکردی</p>`
        total.textContent = "0";
        productCount.textContent = "0";
        localStorage.clear();
    }else{
        Arr.forEach(function(q){
            container.innerHTML += `<div class="cart-item">
            <div class="cart-item-info">
            <span class="cart-item-name">${q.name}</span>
            <span class="cart-item-price">${q.price.toLocaleString()} تومان</span>
            </div>
            <button class="cart-item-remove">×</button>
            </div>`
            number += q.price
            localStorage.setItem("product" , q.name);
        })
        total.textContent = number.toLocaleString();
        productCount.textContent = Arr.length;
        localStorage.setItem("cart", JSON.stringify(Arr));
    }
}
// localStorage.clear();
container.addEventListener("click" , (e)=>{
    if(e.target.matches(".cart-item-remove")){
        let A = e.target.closest(".cart-item");
        let B = Array.from(document.querySelectorAll(".cart-item"));
        let index = B.indexOf(A);
        Arr.splice(index , 1);
        rendercart();
    }
})
let productBtn = document.querySelector(".cart-btn");
productBtn.addEventListener("click" , ()=>{
    document.getElementById("cartOverlay").classList.add("active");
    document.getElementById("cartModal").classList.add("active");
})

document.getElementById("closeCart").addEventListener("click", () => {
  document.getElementById("cartOverlay").classList.remove("active");
  document.getElementById("cartModal").classList.remove("active");
});
rendercart();