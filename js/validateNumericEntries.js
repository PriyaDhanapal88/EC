let investment, rate, years;

// Validate investment amount
do {
  investment = parseFloat(prompt("Enter investment amount as xxxx.xx"));
} while (isNaN(investment) || investment <= 0);

// Validate interest rate
do {
  rate = parseFloat(prompt("Enter interest rate as xx.x"));
} while (isNaN(rate) || rate <= 0 || rate > 6);

// Validate number of years
do {
  years = parseInt(prompt("Enter number of years"), 10);
} while (isNaN(years) || years < 1 || years > 30);

// Display validated inputs
console.log("Investment amount:", investment.toFixed(2));
console.log("Interest rate:", rate.toFixed(1) + "%");
console.log("Number of years:", years);