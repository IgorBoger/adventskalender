const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadAdvent(files = ["js/config.js", "js/game.js"]) {
  const context = {
    window: { Advent: {} },
    console: { warn() {} }
  };
  vm.createContext(context);

  for (const file of files) {
    const filename = path.join(__dirname, "..", file);
    const source = fs.readFileSync(filename, "utf8");
    vm.runInContext(source, context, { filename: file });
  }

  return context.window.Advent;
}

module.exports = { loadAdvent };