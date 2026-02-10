const isPrime = (num) => {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
};

const filterPrimes = (arr) => {
    return arr.filter(num => Number.isInteger(num) && isPrime(num));
};

const calculateHCF = (arr) => {
    if (!arr || arr.length === 0) return 0; // Or validation will catch this

    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);

    return arr.reduce((acc, curr) => gcd(acc, curr));
};

const calculateLCM = (arr) => {
    if (!arr || arr.length === 0) return 0;

    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const lcm = (a, b) => (a * b) / gcd(a, b);

    return arr.reduce((acc, curr) => lcm(acc, curr));
};

const getFibonacciSeries = (n) => {
    // Requirement: "fibonacci" (number) -> return Fibonacci series
    // Assuming n refers to the number of terms or up to number n?
    // Usually "series" with input n implies n terms. Or up to n.
    // Given user didn't specify, standard is n terms or up to value n.
    // I'll return n terms for safety as that's safer for "series".
    // Let's implement getting first n terms.

    if (n <= 0) return [];
    if (n === 1) return [0];

    const series = [0, 1];
    for (let i = 2; i < n; i++) {
        series.push(series[i - 1] + series[i - 2]);
    }
    return series;
};

module.exports = {
    isPrime,
    filterPrimes,
    calculateHCF,
    calculateLCM,
    getFibonacciSeries
};
