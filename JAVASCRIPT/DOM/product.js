let obj1 = {id:101,pName:"IWatch",imgURL:"https://skinsy.in/wp-content/uploads/2022/03/Apple-iWatch-Series-3.png",price:39999,rating:4.4,qty:1};
let obj2 = {id:102,pName:"Iphone",imgURL:"https://inventstore.in/wp-content/uploads/2024/07/63.webp",price:99999,rating:4.4,qty:1};
let obj3 = {id:103,pName:"Ipad",imgURL:"https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-pro-finish-unselect-gallery-1-202405_GEO_EMEA_FMT_WHH?wid=1280&hei=720&fmt=p-jpg&qlt=80&.v=YXpaUEtKWGhlNnNrVGZkTEo4T0xsN2dzSmpObkZCM3MrNmJ5SkhESlNDZ3B5czEvSzhrR3NhUU5qR1JaMS9OYytPZEo4N1VRRWxvaDh0eHhOVmNKTVpEVHFLamY1QnZ3MzdXcjF6dVRnQVpuNDBzcjA0aG5jQUJ1UTI2VzJJR1lwMlBYbEdZZkp5Wnl6SkYxQ3Q0ckR3&traceId=1",price:39999,rating:4.4,qty:1};
let obj4 = {id:104,pName:"Mac",imgURL:"https://images.unsplash.com/photo-1491472253230-a044054ca35f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YXBwbGUlMjBsYXB0b3B8ZW58MHx8MHx8fDA%3D",price:39999,rating:4.4,qty:1};
let items = [obj1,obj2,obj3,obj4];
console.log(items);
function displayProducts(products)
{
    let eachProduct = "";
    for(let obj of products)
    {
        eachProduct+=`<div class="col-3">
                <div class="card">
                    <div class="card-header">
                        <img src ="${obj.imgURL}" class = "img-fluid">
                    </div>
                    <div class="card-body text-center">
                        <h2>${obj.pName}</h2>
                        <h4>&#8377; ${obj.price}</h4>
                        <h5>⭐${obj.rating}</h5>
                        <button class = "btn me-3">➖</button>
                        <span  id = "qty-ele" class = "fw-bold" >${obj.qty}</span>
                        <button class = "btn ms-3">➕</button>
                    </div>
                </div>
            </div>`;
        console.log(eachProduct);
    }
    let dataEle = document.querySelector('#data-ele');
    dataEle.innerHTML = eachProduct;
}
displayProducts(items);