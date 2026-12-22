"use strict";

const globalMessage = "Accessible everywhere (Global Scope)";

function demonstrateScope() {
    const localMessage = "Accessible only inside demonstrateScope() (Local Scope)";
    console.log("Inside function -> Global:", globalMessage);
    console.log("Inside function -> Local :", localMessage);
}

demonstrateScope();

try {
    // eslint-disable-next-line no-undef
    console.log(localMessage);
} catch (error) {
    console.log(`Outside function -> Caught ${error.name}: ${error.message}`);
}

let mutableCount = 10;
mutableCount = 20;
console.log("Reassigned let variable:", mutableCount);

const fixedValue = 100;
try {
    fixedValue = 200;
} catch (error) {
    console.log(`Reassigning const -> Caught ${error.name}: ${error.message}`);
}
