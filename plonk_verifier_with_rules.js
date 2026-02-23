const { execSync } = require("child_process");
const fs = require("fs");
const applyRules = require("./dynamic_rule_engine");

try {
    console.log("Running PLONK verification...");

    execSync(
        "snarkjs plonk verify verification_key.json public.json proof.json",
        { stdio: "inherit" }
    );

    const publicSignals = JSON.parse(fs.readFileSync("public.json"));

    const ruleCheck = applyRules(publicSignals);

    if (!ruleCheck.status) {
        console.log("PLONK Verification: RULE FAILED -", ruleCheck.reason);
        process.exit(1);
    }

    console.log("PLONK Verification: VALID WITH RULE CHECK");

} catch (error) {
    console.log("PLONK Verification Failed:", error.message);
}
