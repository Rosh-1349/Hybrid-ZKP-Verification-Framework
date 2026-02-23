const fs = require("fs");

const r1cs = JSON.parse(fs.readFileSync("r1cs.json"));

console.log("=== MATRIX REPRESENTATION (R1CS) ===");
console.log("Total Constraints:", r1cs.constraints.length);
console.log("Total Variables:", r1cs.nVars);
console.log("Public Inputs:", r1cs.nPubInputs);
console.log("Private Inputs:", r1cs.nPrvInputs);

console.log("\nEach constraint satisfies:");
console.log("A * w  ∘  B * w  =  C * w");
