const fs = require("fs");
const crypto = require("crypto");
const applyRules = require("./dynamic_rule_engine");

const proof = JSON.parse(fs.readFileSync("lightweight_proof.json"));

// Basic format check
if (
    proof.input === undefined ||
    proof.result === undefined ||
    proof.commitment === undefined
) {
    console.log("Lightweight Verification: INVALID FORMAT");
    process.exit(1);
}

// Recalculate commitment EXACTLY like prover
const recalculatedCommitment = crypto
    .createHash("sha256")
    .update(proof.input.toString() + proof.result.toString())
    .digest("hex");

if (recalculatedCommitment !== proof.commitment) {
    console.log("Lightweight Verification: INVALID COMMITMENT");
    process.exit(1);
}

// Apply dynamic rules on result
const ruleCheck = applyRules([proof.result]);

if (!ruleCheck.status) {
    console.log("Lightweight Verification: RULE FAILED -", ruleCheck.reason);
    process.exit(1);
}

console.log("Lightweight Verification: VALID");
