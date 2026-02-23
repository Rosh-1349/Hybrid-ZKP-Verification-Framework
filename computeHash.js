const circomlib = require("circomlibjs");

async function main() {
    const poseidon = await circomlib.buildPoseidon();

    const functionID = 1;
    const nonce = 12345;
    const inputs = [5, 10];
    const outputs = [15, 50];

    const data = [
        functionID,
        nonce,
        inputs[0],
        inputs[1],
        outputs[0],
        outputs[1]
    ];

    const hash = poseidon(data);
    const hashStr = poseidon.F.toString(hash);

    console.log(hashStr);
}

main();
