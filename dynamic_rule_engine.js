const fs = require("fs");

function applyRules(values) {

    try {

        const rules = JSON.parse(fs.readFileSync("rules.json"));

        const value = BigInt(values[0]);

        const max = BigInt(rules.max_public_signal.toString());
        const min = BigInt(rules.allowed_range.min.toString());
        const maxRange = BigInt(rules.allowed_range.max.toString());

        if (rules.require_nonzero && value === 0n) {
            return { status: false, reason: "Result is zero" };
        }

        if (value > max) {
            return { status: false, reason: "Result exceeds max_public_signal" };
        }

        if (value < min || value > maxRange) {
            return { status: false, reason: "Result out of allowed range" };
        }

        return { status: true };

    } catch (err) {
        console.log("Rule Engine Error:", err.message);
        return { status: false, reason: "Rule engine crashed" };
    }
}

module.exports = applyRules;
