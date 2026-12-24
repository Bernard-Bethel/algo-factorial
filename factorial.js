function factorial(num) {
  // Iterate through (with a 'for' loop) the number of times specified by num


  if (num === 0) {
    return 1
  }

  let answer = num

  // Store the multiplied 'num' times the current value

  for (let i = num - 1; i > 0; i--) {
    answer = answer * i;
  };

  return answer;              // Return the answer
}

module.exports = factorial;
