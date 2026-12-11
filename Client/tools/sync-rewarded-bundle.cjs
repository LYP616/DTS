const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const bundlePath = path.join(root, 'jsb-link/assets/main/index.4e67c.js');
let bundle = fs.readFileSync(bundlePath, 'utf8');
// Replace the previous injected manager with the source module, preserving other patches.
bundle = bundle.split('// === AdMob AdManager (injected) ===')[0];
for (const rel of ['manager/DataManager','manager/HttpManager','manager/UIManager','GameApp','Utils','ui/BoxUI','ui/LoginUI','ui/GiftPopup','ui/OpenBoxPopup','ui/SkinInfoPopup','ui/SkinUI','ui/OverPopup']) {
 const name = path.basename(rel);
 const start = bundle.indexOf(name + ': [ function(');
 if(start < 0) throw new Error('Missing module ' + name);
 const endMatch = /\ncc\._RF\.pop\(\);\r?\n\}, \{[^]*?\} \],?/.exec(bundle.slice(start));
 if (!endMatch) throw new Error('Missing end ' + name);
 const end = start + endMatch.index + endMatch[0].length;
 const old = bundle.slice(start, end);
 const uuid = /cc\._RF\.push\((?:a|module), "([^"]+)"/.exec(old)[1];
 const source = fs.readFileSync(path.join(root, 'assets/scripts', rel + '.js'), 'utf8');
 const deps = {};
 for (const match of source.matchAll(/require\(['"]([^'"]+)['"]\)/g)) deps[match[1]] = match[1];
 const replacement = name + ': [ function(require, module, exports) {\ncc._RF.push(module, ' + JSON.stringify(uuid) + ', ' + JSON.stringify(name) + ');\n' + source + '\ncc._RF.pop();\n}, ' + JSON.stringify(deps) + ' ],';
 bundle = bundle.slice(0,start) + replacement + bundle.slice(end);
}
if (!bundle.includes('AdManager: [ function')) {
 const source = fs.readFileSync(path.join(root,'assets/scripts/manager/AdManager.js'),'utf8');
 bundle = bundle.replace('BoxUI: [ function', 'AdManager: [ function(require, module, exports) {\n' + source + '\n}, {} ],\nBoxUI: [ function');
}
new (require('vm').Script)(bundle);
fs.writeFileSync(bundlePath, bundle);
console.log('Synced rewarded ad source modules into Android bundle.');


