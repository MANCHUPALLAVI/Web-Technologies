let items = ["NoteBook", "Laptop", "Pens"];

function displayItems(products)
{
    if(products.length == 0)
    {
        document.getElementById('list-items').innerHTML = "Your List Is Empty";
        return;
    }
     
    let eachItem = "";
    products.forEach((item,i) => 
    {
        eachItem += `<li class = "list-group-item mb-2 list-group-item-warning">
                      <span class = "fw-bold">${item}</span>
                      <button class = "btn btn-secondary float-end" onclick = "deleteItem(${i})">X</button>
                      </li>`;       
    });
    document.getElementById('list-items').innerHTML = eachItem;
    document.getElementById('list-items').innerHTML = eachItem;
    document.getElementById('list-items').innerHTML = eachItem;
}

displayItems(items);

function deleteItem(id)
{
    items.splice(id,1);
    displayItems(items);
}