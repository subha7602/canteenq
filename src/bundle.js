const fs = require('node:fs');
const path = require('node:path');

// The browser runs the same menu and bill code as the server.
// Each module is wrapped in a tiny CommonJS shim and the result
// is exposed as window.CanteenQ, so the page needs no API calls
// and can be hosted as static files (for example GitHub Pages).
const MODULES = ['menu', 'order'];

function browserScript() {
  const defines = MODULES.map((name) => {
    const source = fs.readFileSync(path.join(__dirname, `${name}.js`), 'utf8');
    return `define('${name}', function (module, require) {\n${source}\n});`;
  });

  return `(function () {
var modules = {};
function define(name, factory) {
  var module = { exports: {} };
  factory(module, function (dep) { return modules[dep.replace('./', '')]; });
  modules[name] = module.exports;
}
${defines.join('\n')}
window.CanteenQ = Object.assign({}, ${MODULES.map((name) => `modules.${name}`).join(', ')});
})();
`;
}

module.exports = { browserScript };
