function getData()
{
    //Asnchronous javascript and XML
    //1. create xMLHttpRequest object
    let xhr = new XMLHttpRequest();

    //2. Create a request
    xhr.open("GET","https://fakestoreapi.com/products",true);
     
    //3. send the request
    xhr.send();

    //4. Once the request has been sent, it may take some time to load the data
    /*xhr.addEventListener('progress', function()
    {
        //document.getElementById('loader-ele').innerHTML = "data is laoding";
        let loaderEle = document.getElementById('loader-ele');
        loaderEle.innerHTML = "Data is Loading";

        setTimeout(function(){
            document.getElementById('loaded-ele').innerHTML = "Data is loaded Successfully";
        },1000);
    });*/

    //5. Once the data is loaded
    xhr.addEventListener('load',function(){
        let fetchData = JSON.parse(xhr.responseText);
        displayData(fetchData);
        /*let fetchData = xhr.responseText;
        console.log(typeOf fetchData);*/
    });
}
getData();

function displayData(items)
{
    if (items.length === 0) return;

    let eachItem = '';

    for (let item of items)
    {
        eachItem += `
        <div class="col-8 m-auto mb-4">
            <div class="row">
                <div class="col-4">
                    <img src="${item.image}" alt="">
                </div>
                <div class="col-8">
                    <h5>${item.title}</h5>
                    <p>${item.category}</p>
                    <h4>&#8377; ${item.price}</h4>
                    <h5>⭐ ${item.rating.rate}</h5>
                </div>
            </div>
        </div>`;
    }

    document.getElementById('data-ele').innerHTML = eachItem;
}



