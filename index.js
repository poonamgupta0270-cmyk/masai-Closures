function counter() {
    let count = 0;
    return function() {
        count = count + 1;
        return count;
        
    };
}

const c = counter();
console.log("c() ->", c());
console.log("c() ->", c());
console.log("c() ->", c());

function createWallet() {
    let balance = 0 ;

    function addMoney(amount) {
        if (typeof amount !== "number" || amount <=0) {
            console.log("Please add a positive number");
            return;
        }
        balance += amount;
    console.log('Added ₹$(amount). Current privete balance: ₹$(balance)');

    }
    function checkBalance() {
        console.log('Balance: ₹$(balance)');
        return balance;
    }

    return {
        addMoney,
        checkBalance
    };
}

let myWallet = createWallet();
myWallet = addMoney(500);
myWallet = addMoney(200);
myWallet = checkBalance();

console.log("Trying to read private frome outside ->", myWallet.balance);

