//WAP using array to check prime number in it;
//return array of prime numbers in string format -->["3","5"]

let findPrime = [2, 3, 4, 5, 6, 7, 8];
for (let i = 0; i < findPrime.length; i++) {
    let count = 0;
    for (let j = 1; j <= findPrime[i]; j++) {
        if (findPrime[i] % j == 0) {
            count++;
        }
    }
    if (count == 2) {
        console.log(findPrime[i]);
    }
}