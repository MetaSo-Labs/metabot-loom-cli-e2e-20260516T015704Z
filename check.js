const fs = require("node:fs");
if (!fs.existsSync("TASK_NOTE.md")) { throw new Error("TASK_NOTE.md missing"); }
console.log("check ok");
