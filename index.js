// index.js
// ---------- Q10: Simple Closure (counter)
function counter() {
  let count = 0; // private variable inside closure
  return function() {
    count = count + 1;
    return count;
  };
}

// Example usage for Q10:
const c = counter();
console.log("c() ->", c()); // 1
console.log("c() ->", c()); // 2
console.log("c() ->", c()); // 3

// ---------- Q11: Medium Closure (createWallet)
function createWallet() {
  let balance = 0; // PRIVATE: not accessible from outside directly

  function addMoney(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      console.log("Please add a positive number");
      return;
    }
    balance += amount;
    console.log(`Added ₹${amount}. Current private balance: ₹${balance}`);
  }

  function checkBalance() {
    console.log(`Balance: ₹${balance}`);
    return balance;
  }

  // Return only the two functions that can interact with the private balance
  return {
    addMoney,
    checkBalance
  };
}

// Example usage for Q11:
let myWallet = createWallet();
myWallet.addMoney(500);   // prints Added ₹500. Current private balance: ₹500
myWallet.addMoney(200);   // prints Added ₹200. Current private balance: ₹700
myWallet.checkBalance();  // prints Balance: ₹700

// Trying to access balance directly will NOT work:
console.log("Trying to read private balance from outside ->", myWallet.balance); // undefined
