//Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.
function minmax(numArr)
{
    min = Math.min(...numArr);
    max =Math.max(...numArr);
    return [min , max];
}
console.log(minmax([3,2,8]));

//Sum of Array: Create a function that calculates the sum of all elements in an array.
function sumArr(arr)
{
    let s = 0 ;
    for(let n of arr)
    {
        s += n ;
    }
    return s ;
}
console.log(sumArr([5,6,8,9]));

//Filter Array: Implement a function that filters out elements from an array based on a given condition.
function filterArray(arr, condition) {
    
    return arr.filter(condition);
}


const numbers = [1, 2, 3, 4, 5, 6];
const pairNumbers = filterArray(numbers, n => n % 2 === 0);

console.log(pairNumbers); 
