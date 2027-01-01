const parseFile = require("../index");

const test = async (doLog) => {
    if (doLog != false) {
        console.log("- Ignore a UTF-8 BOM at the start of the header -");
    }
    const lines = ["\uFEFFid,name", "42,\uFEFFexample"];
    return [
        await parseFile(lines),
        await parseFile(lines, { id: "int", name: "string" }),
        await parseFile(lines, null, { overrideFirstLine: ["\uFEFFkey", "value"] })
    ];
};

const result = [
    [{ id: "42", name: "\uFEFFexample" }],
    [{ id: 42, name: "\uFEFFexample" }],
    [{ "\uFEFFkey": "42", value: "\uFEFFexample" }]
];

module.exports = {
    test,
    result
}
