"use strict";

const shoppingList = ["Milk", "Bread", "Eggs", "Rice", "Apples"];
console.log("Initial List:", shoppingList);

shoppingList.push("Coffee");
shoppingList.unshift("Oats");
console.log("After push & unshift:", shoppingList);

shoppingList.pop();
shoppingList.shift();
console.log("After pop & shift:", shoppingList);

const checkItem = "Bread";
console.log(`Contains "${checkItem}"? : ${shoppingList.includes(checkItem)}`);
console.log("Final Shopping List:", shoppingList);
console.log("Final Length:", shoppingList.length);
