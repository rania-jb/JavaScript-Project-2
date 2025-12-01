//Factorial: Write a function to calculate the factorial of a given number.
function factorial(n) {
    if (n < 0) return undefined; 

    let result = 1;  
    while (n > 1) {
        result *= n;  
        n--;          
    }
    return result;
}

 
console.log(factorial(5));
console.log(factorial(0));  
console.log(factorial(-2));  

//Prime Number Check: Create a function to check if a number is prime or not.
function checkPrime(n) {
    if (n <= 1) return n + " n'est pas un nombre premier";

    for (let i = 2; i < n ; i++) {
        if (n % i === 0) return n + " n'est pas un nombre premier";
    }

    return n + " est un nombre premier";
}

console.log(checkPrime(1));   
console.log(checkPrime(3));   
console.log(checkPrime(7));  
console.log(checkPrime(10));  
console.log(checkPrime(29)); 

//Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms.

function Fibonacci(n) {
    if (n <= 0) return [];       
    if (n === 1) return [0];      

    let fib = [0, 1];             

    for (let i = 2; i < n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]); 
    }

    return fib;
}

console.log(Fibonacci(5));

