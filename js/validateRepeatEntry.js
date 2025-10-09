let repeat;

do {
  let miles = parseFloat(prompt("Enter miles driven:"));
  let gallons = parseFloat(prompt("Enter gallons used:"));

  if (isNaN(miles) || isNaN(gallons) || gallons === 0) {
    alert("One or both entries are invalid.");
  } else {
    let mpg = miles / gallons;
    document.write("Miles per gallon: " + mpg.toFixed(2));
  }

  // Validate repeat entry
  do {
    repeat = prompt("Repeat entries? (y or n)", "y").toLowerCase();
  } while (repeat !== "y" && repeat !== "n");

} while (repeat === "y");

