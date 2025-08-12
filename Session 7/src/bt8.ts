class Account2{
    public accountNumber : number;
    protected balance : string;
    protected history :string;
    protected status :string;
    constructor(accountNumber: number, balance: string, history: string, status: string){
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = history;
        this.status = status;
    }
    deposit(amount: number): void{
        this.balance = (parseFloat(this.balance) + amount).toString();
        this.history += `Deposit: ${amount}, `;
        console.log(`Deposited: ${amount}. New balance: ${this.balance}`);
    }
    withdraw(amount: number): void{
        if(parseFloat(this.balance) >= 0 && parseFloat(this.balance) >= amount){
            this.balance = (parseFloat(this.balance) - amount).toString();
            this.history += `Withdraw: ${amount}, `;
            console.log(`Withdrawn: ${amount}. New balance: ${this.balance}`);
        }
    }
    showHistory(): void{
        console.log(`History: ${this.history}`);
    }
}
class SavingAccount1 extends Account2{
    interestRate : number;
    constructor(accountNumber: number, balance: string, history: string, status: string, interestRate: number){
        super(accountNumber, balance, history, status);
        this.interestRate = interestRate;
    }
}
class CheckingAccount extends Account2{
    overdraftLimit : number;
    constructor(accountNumber: number, balance: string, history: string, status: string, overdraftLimit: number){
        super(accountNumber, balance, history, status)
        this.overdraftLimit = overdraftLimit
    }
    withdraw(amount: number): void {
        if(parseFloat(this.balance)+ this.overdraftLimit >= amount){
            this.balance = parseFloat(this.balance) - amount + "";
            this.history += `Withdraw: ${amount}`;
            console.log(`Withdrawn: ${amount}. New balance: ${this.balance}`);
        }  else{
            console.log(`Withdrawal of ${amount} exceeds overdraft limit.`);
        } 
    }
}
const account6 = new SavingAccount1(2293, "1000000", "Initial deposit", "Active", 0.1);
const account7 = new CheckingAccount(23451, "5000000", "Initial deposit", "Active", 10000000);
account7.withdraw(6000000);
account7.showHistory();
account6.deposit(40000);
account6.withdraw(200000);
account6.showHistory();

