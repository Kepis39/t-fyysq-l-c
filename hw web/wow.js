const burgers = [
    {img:"kartinki/section2/burger1.png", stars:"kartinki/section2/AllStar.png", name:"Cheeseburger With Salad", price:"$18.00"},
    {img:"kartinki/section2/burger2.png", stars:"kartinki/section2/NotAllStars.png", name:"Beef Burger", price:"$15.00"},
    {img:"kartinki/section2/burger3.png", stars:"kartinki/section2/AllStar.png", name:"Royel Cheeseburger", price:"$16.00"},
    {img:"kartinki/section2/burger4.png", stars:"kartinki/section2/AllStar.png", name:"Black Gambugrer ", price:"$14.00"},
    {img:"kartinki/section2/burger5.png", stars:"kartinki/section2/AllStar.png", name:"Chicken Burger", price:"$15.00"}
];
const burgersDiv = document.getElementById('list');
burgersDiv.innerHTML = burgers.map(
    item=> `<div class = "item_burger">
                <img src="${item.img}" alt="" class="view">
                <img src="${item.stars}" alt="" class="stars">
                <p class="name">${item.name}</p>
                <p class="price">${item.price}</p>
                <button>Add to Cart</button>
            </div>`,
).join('');

const pizza = [
    {img:"kartinki/section4/pizza1.png", name:"Blaze Pizza", time:"11.00 AM - 10.00 PM"},
    {img:"kartinki/section4/pizza2.png", name:"Pizza Ranch", time:"09.00 AM - 10.00 PM"},
    {img:"kartinki/section4/pizza3.png", name:"Dion’s Pizza Hut", time:"10.00 AM - 12.00 PM"},
    {img:"kartinki/section4/burger.png", name:"Royel Burger", time:"11.00 AM - 10.00 PM"},
    {img:"kartinki/section4/burger2.png", name:"KFC Restaurant", time:"09.00 AM - 10.00 PM"},
    {img:"kartinki/section4/burger3.png", name:"Star Food", time:"10.00 AM - 12.00 PM"}
];
const topPizza = document.getElementById('toppizza');
const nizPizza = document.getElementById('botpizza');
const topPizzas = pizza.slice(0,3);
const nizPizzas = pizza.slice(3,6);
topPizza.innerHTML = topPizzas.map(
    item=>`<div class = "pizza">
                <img src="${item.img}" alt="">
                <p class="name">${item.name}</p>
                <div class="infoPizza">
                    <div class="time">
                        <img src="kartinki/section4/timer.png" alt="">
                        <p>${item.time}</p>
                    </div>
                    <button><img src="kartinki/section4/whiteArrow.png" alt=""></button>
                </div>
            </div>`
).join('');
nizPizza.innerHTML = nizPizzas.map(
    item=>`<div class = "pizza">
                <img src="${item.img}" alt="">
                <p class="name">${item.name}</p>
                <div class="infoPizza">
                    <div class="time">
                        <img src="kartinki/section4/timer.png" alt="">
                        <p>${item.time}</p>
                    </div>
                    <button><img src="kartinki/section4/whiteArrow.png" alt=""></button>
                </div>
            </div>`
).join('');