"use strict";

const productName = "Mechanical Keyboard";
const productPrice = 650;
const quantity = 2;

const originalAmount = productPrice * quantity;
const discount = originalAmount >= 1000 ? originalAmount * 0.1 : 0;
const finalAmount = originalAmount - discount;

console.log(`Product         : ${productName}`);
console.log(`Quantity        : ${quantity}`);
console.log(`Original Amount : INR ${originalAmount.toFixed(2)}`);
console.log(`Discount (10%)  : INR ${discount.toFixed(2)}`);
console.log(`Final Amount    : INR ${finalAmount.toFixed(2)}`);
