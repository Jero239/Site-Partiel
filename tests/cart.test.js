/* Test du panier (logique pure) : node tests/cart.test.js */
const fs = require("fs");
const vm = require("vm");
const assert = require("assert");
const path = require("path");

const store = {};
const ctx = {
  console,
  Intl,
  localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); } },
  addEventListener: () => {},
};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ["js/config.js", "js/data/products.js", "js/cart.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", f), "utf8"), ctx, { filename: f });
}
const { cart, formatPrice } = ctx.FIAMA;
const KEY = ctx.FIAMA.config.storageKey;

cart.add("verre-bordeaux", 2);
cart.add("verre-bordeaux", 1);
cart.add("verre-clair");
cart.add("inconnu", 5);                       // produit inconnu ignoré
assert.strictEqual(cart.count(), 4);
assert.strictEqual(cart.totals().subtotal, 4 * 129);

cart.setQty("verre-clair", 120);              // plafonné à 99
assert.strictEqual(cart.lines().find((l) => l.id === "verre-clair").qty, 99);
cart.setQty("verre-clair", 0);                // 0 = retrait
assert.ok(!cart.lines().some((l) => l.id === "verre-clair"));

assert.strictEqual(cart.totals().shipping, 490);  // sous 30 € : livraison payante

cart.add("coffret");                          // 24,90 €
const t = cart.totals();
assert.strictEqual(t.unpriced, 0);
assert.strictEqual(t.subtotal, 3 * 129 + 2490); // 28,77 € : encore sous le seuil
assert.strictEqual(t.shipping, 490);

// sauvegarde relue telle quelle
assert.deepStrictEqual(JSON.parse(store[KEY]), [{ id: "verre-bordeaux", qty: 3 }, { id: "coffret", qty: 1 }]);

cart.add("verre-clair", 2);                   // 31,35 € : livraison offerte dès 30 €
assert.strictEqual(cart.totals().shipping, 0);
cart.remove("verre-clair");

cart.remove("verre-bordeaux");
cart.restore({ id: "verre-bordeaux", qty: 3 }, 0); // annulation
assert.strictEqual(cart.lines()[0].id, "verre-bordeaux");

assert.strictEqual(formatPrice(129).replace(/\s/g, " "), "1,29 €");
assert.strictEqual(formatPrice(null), null);

// données corrompues dans localStorage : relues sans planter
store[KEY] = '{"pas":"un tableau"}';
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js/cart.js"), "utf8"), ctx);
assert.strictEqual(ctx.FIAMA.cart.count(), 0);
store[KEY] = '[{"id":"verre-clair","qty":"3"},{"id":"verre-clair","qty":-2},{"id":42}]';
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js/cart.js"), "utf8"), ctx);
assert.strictEqual(ctx.FIAMA.cart.count(), 3);

console.log("panier : tous les tests passent");
