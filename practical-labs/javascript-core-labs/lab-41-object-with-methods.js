"use strict";

const bankAccount = {
    accountHolder: "Aniket Aragkar",
    accountNumber: "ACC-2026-0404",
    balance: 5000,

    deposit(amount) {
        if (amount <= 0) {
            console.log("Deposit amount must be positive.");
            return;
        }
        this.balance += amount;
        console.log(`Deposited INR ${amount}.`);
    },

    withdraw(amount) {
        if (amount <= 0) {
            console.log("Withdrawal amount must be positive.");
            return;
        }
        if (amount > this.balance) {
            console.log(`Insufficient funds for withdrawing INR ${amount}.`);
            return;
        }
        this.balance -= amount;
        console.log(`Withdrew INR ${amount}.`);
    },

    displayBalance() {
        console.log(`Current Balance (${this.accountNumber}): INR ${this.balance}`);
    }
};

bankAccount.displayBalance();
bankAccount.deposit(2500);
bankAccount.displayBalance();
bankAccount.withdraw(1800);
bankAccount.displayBalance();
bankAccount.withdraw(9000);
