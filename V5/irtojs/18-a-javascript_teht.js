const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

function gt(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const x = await rl.question("Enter the first number: ");
    const num1 = parseInt(x, 10);

    const y = await rl.question("Enter the second number: ");
    const num2 = parseInt(y, 10);

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
      console.log("Please enter valid numbers.");
      return;
    }

    console.log(gt(num1, num2));
  } finally {
    rl.close();
  }
}

main();
