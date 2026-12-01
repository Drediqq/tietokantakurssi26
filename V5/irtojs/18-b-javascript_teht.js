const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

function pal(str) {
  const cleaned = str.trim().toLowerCase();
  const revert = cleaned.split("").reverse().join("");
  return revert === cleaned;
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const x = await rl.question("Laita sana: ");
    console.log(pal(x));
  } finally {
    rl.close();
  }
}

main();
