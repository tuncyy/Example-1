// Add Product to cart
const buyButtons = document.querySelectorAll(".buyButton");
const cartItem = document.getElementById("cartItem");
const priceTotal = document.getElementById("total");
var cartCount = document.querySelector("#count");

// Products list
const products = [{id: 1,
                  Image: "./images/product_images/air-force-1-schuh-fur-altere-hzdXLr.png",
                  Price: 20.99,
                 },
                 {id: 2,
                  Image: "./images/product_images/air-jordan-1-low-damenschuh-QnthX1.png",
                  Price: 19.99,
                   },
                  {id: 3,
                     Image: "./images/product_images/air-jordan-1-low-schuh-fur-altere-JJf4Mr.png",
                     Price: 19.99,
                     },
                  {id: 4,
                     Image: "./images/product_images/air-jordan-1-mid-damenschuh-8KzLMC.png",
                     Price: 19.99,
                     },
                  {id: 5,
                     Image: "./images/product_images/air-max-1-schuh-5kq0Pw.png",
                     Price: 19.99,
                     },
                  {id: 6,
                     Image: "./images/product_images/air-max-270-schuh-fur-altere-3snwR4.png",
                     Price: 19.99,
                     },
                  
]

let choosenProduct = products[0];


buyButtons.forEach((button,index)=>{
   button.addEventListener("click",()=>{
    
      // change the choosen product
      choosenProduct = products[index];
      priceTotal.textContent = "$ " + choosenProduct.Price;
      addToCart(index);
   });
});


// add Products to cart
const categories = [...new Set(products.map((item)=>
          {return item}))];

function addToCart(a){
   cart.push({...categories[a]});
   displayCart();
}

function delElement(a){
   cart.splice(a,1);
   displayCart();
}

var cart = [];

function displayCart(a){
   let j = 0 , total = 0;

   if(cart.length == 0)
     {
      document.getElementById("cartItem").innerHTML = "Your cart is empty";
      priceTotal.innerHTML = "$ "+0+" ";
      cartCount.innerHTML = 0;
     }
   else
    {
      document.getElementById("count").innerHTML = cart.length;
      //document.getElementById("cartItem").innerHTML = cart.map((items)=>
      cartItem.innerHTML = cart.map((items)=>
         {
           var {Image,Price} = items;

           total = total + parseInt(Price);
           
           priceTotal.innerHTML = "$ "+total+"";
           return(
                `<div class='cart-Item'>
                    <div class='row-Img'>
                        <img class='rowImg' src=${Image}>
                     </div>
                   <h2 style='font-size: 15px;'>$ ${Price}</h2>`+
                   "<i class='fa-solid fa-trash' onclick='delElement("+ (j++) +")'>del</i></div>"
           )
         }).join('');

    }

}

// Menu bar
let menuButton = document.querySelector(".menu-button");
let menu = document.querySelector(".menu-bar");

menuButton.addEventListener("click",open_menu);
window.addEventListener("scroll",close_menu);

function open_menu(){
   menu.classList.toggle("open");
}

function close_menu(){
   //menu.classList.remove('bx-x');
   menu.classList.remove('open');
}

// Arrow button
let arrowButton = document.getElementById("arrow-btn-scroll-top");

arrowButton.addEventListener("click",scrollMain);

function scrollMain()
{
 document.documentElement.scrollTop = 0;
}

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {
   scrollFunction()
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    arrowButton.style.display = "block";
  } 
  else {
    arrowButton.style.display = "none";
  }
}



