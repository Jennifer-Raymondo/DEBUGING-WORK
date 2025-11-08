

const fs = require("fs");

class BankAccount {

  constructor(balance = 0) {
    this.balance = balance;
    console.log("Welcome to Equity Bank")
  }

  deposit(amount) {
    if (amount<=0){
      throw new Error("Amount should be above",amount)
    }
    this.balance += amount;
    console.log(amount)
  }

  withdraw(amount){ 
     if (amount>this.balance){
      throw new Error("You have insufficient balance on your account",amount)
    }
    this.balance -= amount;
    console.log(this.balance)
  }
}

try {
const account = new BankAccount(100);

//acount.deposit(-500)
account.deposit(100)
account.withdraw(500)
} catch (error) {
  //console.log(error)
  // fs.writeFileSync('error_log.text',error.stack + '\n')
  fs.appendFileSync("error_log.txt",error.stack + "\n")
  console.log('Trace back has been written')
}

finally{
  console.log('thank you for supporting our services')
}

