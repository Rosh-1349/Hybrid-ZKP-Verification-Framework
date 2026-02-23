pragma circom 2.0.0;

// Import the Poseidon template from circomlib
include "circomlib/circuits/poseidon.circom";

template StateProof() {
    // --- Private Signals ---
    signal input functionID;
    signal input nonce;
    signal input inputs[2];
    signal input outputs[2];

    // --- Public Signals ---
    signal input publicHash;

    // Instantiate Poseidon for 6 elements: 
    // [functionID, nonce, inputs[0], inputs[1], outputs[0], outputs[1]]
    component hasher = Poseidon(6);

    // Map inputs to the hasher
    hasher.inputs[0] <== functionID;
    hasher.inputs[1] <== nonce;
    hasher.inputs[2] <== inputs[0];
    hasher.inputs[3] <== inputs[1];
    hasher.inputs[4] <== outputs[0];
    hasher.inputs[5] <== outputs[1];

    // --- Constraint ---
    // Enforce that the computed hash matches the public hash provided
    hasher.out === publicHash;
}

// Main component with publicHash declared as a public signal
component main {public [publicHash]} = StateProof();