const parseFile = require("../index");

const test = async (doLog) => {
    if (doLog !== false) {
        console.log("- Propagate schema and line callback errors -");
    }
    const lines = ["num1", "1"];
    const error = new Error("Callback failed");
    const fail = () => {
        throw error;
    };
    const failAsync = async () => fail();
    const rejectsWithError = (promise) => promise.then(() => false, (reason) => reason === error);

    const checks = [
        rejectsWithError(parseFile(lines, { num1: fail })),
        rejectsWithError(parseFile(lines, { num1: failAsync })),
        rejectsWithError(parseFile(lines, null, { lineCallBack: fail })),
        rejectsWithError(parseFile(lines, null, { lineCallBack: failAsync }))
    ];
    // A pending promise alone won't keep the test runner alive.
    return Promise.race([
        Promise.all(checks),
        new Promise((resolve) => setImmediate(() => resolve("pending")))
    ]);
};

module.exports = {
    test,
    result: [true, true, true, true]
};
