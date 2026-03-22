let obj1 = { id: 101, pName: "IWatch", imgURL: "https://skinsy.in/wp-content/uploads/2022/03/Apple-iWatch-Series-3.png", price: 39999, rating: 4.4, qty: 1 };
let obj2 = { id: 102, pName: "Iphone", imgURL: "https://inventstore.in/wp-content/uploads/2024/07/63.webp", price: 99999, rating: 4.4, qty: 1 };
let obj3 = { id: 103, pName: "Ipad", imgURL: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-pro-finish-unselect-gallery-1-202405_GEO_EMEA_FMT_WHH?wid=1280&hei=720&fmt=p-jpg&qlt=80&.v=YXpaUEtKWGhlNnNrVGZkTEo4T0xsN2dzSmpObkZCM3MrNmJ5SkhESlNDZ3B5czEvSzhrR3NhUU5qR1JaMS9OYytPZEo4N1VRRWxvaDh0eHhOVmNKTVpEVHFLamY1QnZ3MzdXcjF6dVRnQVpuNDBzcjA0aG5jQUJ1UTI2VzJJR1lwMlBYbEdZZkp5Wnl6SkYxQ3Q0ckR3&traceId=1", price: 39999, rating: 4.4, qty: 1 };
let obj4 = { id: 104, pName: "Mac", imgURL: "https://images.unsplash.com/photo-1491472253230-a044054ca35f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YXBwbGUlMjBsYXB0b3B8ZW58MHx8MHx8fDA%3D", price: 39999, rating: 4.4, qty: 1 };
let items = [obj1, obj2, obj3, obj4];

function displayProducts(products) {
    if (products.length === 0) {
        document.getElementById('data-ele').innerHTML = "Please add items...";
        return;
    }

    let eachProduct = "";

    for (let obj of products) {
        eachProduct += `
                <div class="col-3 mb-3">
                    <div class="card">
                        <div class="card-header">
                            <img src="${obj.imgURL}" class="img-fluid">
                        </div>
                        <div class="card-body text-center">
                            <h5>${obj.pName}</h5>
                            <h6>&#8377; ${obj.price}</h6>
                            <p>⭐${obj.rating}</p>

                            <button class="btn me-3" onclick="decQty(${obj.id})">➖</button>
                            <span class="fw-bold">${obj.qty}</span>
                            <button class="btn ms-3" onclick="incQty(${obj.id})">➕</button>
                        </div>
                    </div>
                </div>`;
    }

    document.getElementById('data-ele').innerHTML = eachProduct;
}

function incQty(id) {
    let newArr = [];
    ///alert(id);

    for (let item of items) {
        if (item.id === id) {
            //console.log(item);
            //item.qty++
            //++item.qty;
            //console.log(item);
            let newObj = { ...item, qty: ++item.qty };
            //console.log(newObj.qty);
            newArr.push(newObj);

        } else {
            newArr.push(item);
        }
    }
    items = newArr;
    displayProducts(items);

}
displayProducts(items);

function decQty(id) {
    let newArr = items.map((item) => {
        if (item.id == id) {
            return{ ...item, qty: --item.qty};
            //return { ...item, qty: item.qty > 1 ? --item.qty};
        }
        else
            return item;
    });
     items = newArr;          
    displayProducts(items);
}


