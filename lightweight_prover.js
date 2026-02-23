const crypto = require("crypto");
const fs = require("fs");

// Simulated computation
function compute(x) {
    return x * x + 5;
}

const input = 10;
const result = compute(input);

// Create commitment
const commitment = crypto.createHash("sha256")
    .update(input.toString() + result.toString())
    .digest("hex");

const proofObject = {
    mode: "lightweight",
    input: input,
    result: result,
    commitment: commitment
};

fs.writeFileSync("lightweight_proof.json", JSON.stringify(proofObject, null, 2));

console.log("Lightweight proof generated successfully!");
