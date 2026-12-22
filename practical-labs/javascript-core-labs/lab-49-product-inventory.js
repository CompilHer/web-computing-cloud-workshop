"use strict";

const product = {
    productName: "USB-C Multiport Hub",
    price: 1499,
    availableStock: 12
};

console.log("Initial Product Details:", product);
console.log(product.availableStock > 0 ? "Status: In Stock" : "Status: Out of Stock");

product.availableStock -= 4;
console.log("Updated Product Details:", product);
