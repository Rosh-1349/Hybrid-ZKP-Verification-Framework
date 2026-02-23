const { execSync } = require("child_process");

function measure(command, label) {
    console.log("\nRunning:", label);

    const start = process.hrtime.bigint();

    execSync(command, { stdio: "ignore" });

    const end = process.hrtime.bigint();

    const timeMs = Number(end - start) / 1e6;

    console.log(label + " Time:", timeMs.toFixed(2), "ms");

    return timeMs;
}

console.log("=== BENCHMARK RESULTS ===");

// Measure PLONK proving time
const plonkTime = measure(
    "snarkjs plonk prove circuit_final.zkey witness.wtns proof.json public.json",
    "PLONK Proving"
);

// Measure Lightweight proving time
const lightweightTime = measure(
    "node lightweight_prover.js",
    "Lightweight Proving"
);

console.log("\nImprovement Ratio:",
    (plonkTime / lightweightTime).toFixed(2),
    "x faster"
);
