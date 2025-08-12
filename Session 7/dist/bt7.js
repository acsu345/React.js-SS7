"use strict";
class Account1 {
    constructor(accountNumber, balance, history, status) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }
    deposit(amount) {
        this.balance = (parseFloat(this.balance) + amount).toString();
        this.history += `Deposit: ${amount}, `;
        console.log(`Deposited: ${amount}. New balance: ${this.balance}`);
    }
    withdraw(amount) {
        if (parseFloat(this.balance) >= 0 && parseFloat(this.balance) >= amount) {
            this.balance = (parseFloat(this.balance) - amount).toString();
            this.history += `Withdraw: ${amount}, `;
            console.log(`Withdrawn: ${amount}. New balance: ${this.balance}`);
        }
    }
    showHistory() {
        console.log(`History: ${this.history}`);
    }
}
class SavingAccount extends Account1 {
    constructor(accountNumber, balance, history, status, interestRate) {
        super(accountNumber, balance, history, status);
        this.interestRate = interestRate;
    }
}
const account5 = new SavingAccount(2293, "1000000", "Initial deposit", "Active", 0.1);
account5.deposit(40000);
account5.withdraw(200000);
account5.showHistory();
