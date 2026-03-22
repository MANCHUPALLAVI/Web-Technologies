let items = ["NoteBook", "Laptop", "Pens"];

let taskFormEle=document.getElementById("task-form");
let taskEle=document.getElementById("task-ele");

taskFormEle.addEventListener("submit",function(e)
{
    e.preventDefault();
    let item=taskEle.value;
    if(item.length===0)return;
    items.push(item);
    displayItems(items);
    taskEle.value="";
})

function displayItems(products)
{
    if(products.length===0)
    {
        document.getElementById('list-items').innerHTML="Your List Is Empty";
        return;
    }

    let eachItem="";
    products.forEach((item,i)=>
    {
        eachItem+=`<li class="list-group-item mb-2 list-group-item-warning">
                        <span class="fw-bold">${item}</span>
                        <button class="btn btn-secondary float-end" onclick="deleteItem(${i})">X</button>
                    </li>`;
    });
    document.getElementById('list-items').innerHTML=eachItem;
}
displayItems(items);


function deleteItem(id)
{
    items.splice(id,1);
    displayItems(items);
}
