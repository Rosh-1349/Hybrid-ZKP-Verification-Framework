const fs = require("fs");

const config = JSON.parse(fs.readFileSync("config.json"));

if (config.mode === "zk") {
    console.log("Running FULL ZK Verification (PLONK Mode)");
    console.log("Use snarkjs commands for proof verification.");
} else {
    console.log("Running LIGHTWEIGHT Hash Verification Mode");
    console.log("Use node lightweight_verifier.js");
}
