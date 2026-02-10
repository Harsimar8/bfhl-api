function generateFibonacci(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Invalid input for fibonacci");
  }
  if (n === 0) return [];
  if (n === 1) return [0];

  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result;
}

function checkPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function calculateGCD(a, b) {
  return b === 0 ? a : calculateGCD(b, a % b);
}

function computeLCM(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("Input must be a non-empty array");
  }
  return arr.reduce((a, b) => (a * b) / calculateGCD(a, b));
}

function computeHCF(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error("Input must be a non-empty array");
  }
  return arr.reduce((a, b) => calculateGCD(a, b));
}

module.exports = {
  generateFibonacci,
  checkPrime,
  computeLCM,
  computeHCF
};
