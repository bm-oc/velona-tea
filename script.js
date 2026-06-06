let cart = [];

function addToCart(name,price){

cart.push({
name,
price
});

renderCart();

}

function renderCart(){

let html="";
let total=0;

cart.forEach(item=>{

html += `
<p>${item.name} - Rs.${item.price}</p>
`;

total += item.price;

});

document.getElementById("cartItems").innerHTML = html;

document.getElementById("total").innerHTML =
`Total: Rs. ${total}`;

}

function checkout(){

if(cart.length===0){
alert("Cart is empty");
return;
}

let name =
document.getElementById("name").value;

let address =
document.getElementById("address").value;

let total=0;

let message =
"Hello Velona Tea,%0A%0AI would like to order:%0A";

cart.forEach(item=>{

message +=
`• ${item.name} - Rs.${item.price}%0A`;

total += item.price;

});

message +=
`%0ATotal: Rs.${total}%0A%0A`;

message +=
`Name: ${name}%0A`;

message +=
`Address: ${address}`;

window.open(
`https://wa.me/94743248794?text=${message}`
);

}