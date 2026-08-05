export const decimalToFraction = (decimal) => {
  if (!decimal) return "";
  const whole = Math.floor(decimal);
  const fraction = decimal - whole;
  
  if (fraction === 0) return `${whole}`;
  
  const tolerance = 0.05;
  let fractionString = "";
  
  if (Math.abs(fraction - 0.25) < tolerance) fractionString = "1/4";
  else if (Math.abs(fraction - 0.33) < tolerance) fractionString = "1/3";
  else if (Math.abs(fraction - 0.5) < tolerance) fractionString = "1/2";
  else if (Math.abs(fraction - 0.66) < tolerance) fractionString = "2/3";
  else if (Math.abs(fraction - 0.75) < tolerance) fractionString = "3/4";
  
  if (fractionString) {
    if (whole > 0) return `${whole} ${fractionString}`;
    return fractionString;
  }
  
  // If not a common fraction, return the original decimal up to 2 decimal places
  return Number.isInteger(decimal) ? `${decimal}` : parseFloat(decimal.toFixed(2)).toString();
};
