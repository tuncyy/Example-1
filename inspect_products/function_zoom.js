
// Zoom Function
let product = document.querySelector(".product-1");

product.addEventListener("mousemove",(event)=>{
   //product.style.setProperty("--display","block");

   let pointer = {
                   x: (event.offsetX * 100) / product.offsetWidth,
                   y: (event.offsetY * 100) / product.offsetHeight
                  }

    product.style.setProperty("--display","block");
    product.style.setProperty("--zoom-x",pointer.x + '%');
    product.style.setProperty("--zoom-y",pointer.y + '%');
    console.log(pointer);
});

product.addEventListener("mouseout",()=>{
    product.style.setProperty("--display","none");
});