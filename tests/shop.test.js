import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { selectProducts, cartTotals } from "../src/utils/productUtils.js";
import {
  cleanCart,
  cleanFavorites,
  readStorage,
  writeStorage,
} from "../src/utils/storage.js";
import {
  cleanDraft,
  emptyForm,
  validateOrderForm,
} from "../src/utils/formValidation.js";
import {
  getProducts,
  getProductById,
  validateProducts,
} from "../src/api/productsApi.js";

const products = JSON.parse(
  await readFile(new URL("../public/products.json", import.meta.url), "utf8"),
);

test("поиск, совместные фильтры и сортировка не меняют исходные данные", () => {
  const before = JSON.stringify(products);
  assert.equal(
    selectProducts(products, { search: "  НАУШНИКИ ", available: true }).length,
    1,
  );
  assert.equal(
    selectProducts(products, { search: "наушники", category: "work" }).length,
    0,
  );
  assert.equal(selectProducts(products, { favoritesOnly: true }, [2])[0].id, 2);
  assert.equal(selectProducts(products, { sort: "cheap" })[0].id, 8);
  assert.equal(selectProducts(products, { sort: "expensive" })[0].id, 1);
  assert.equal(JSON.stringify(products), before);
});

test("корзина: сумма, скидка, недоступные и неизвестные товары", () => {
  const totals = cartTotals({ 1: 2, 9: 5, 999: 5 }, products, "START10");
  assert.equal(totals.subtotal, 14980);
  assert.equal(totals.discount, 1498);
  assert.equal(totals.total, 13482);
  assert.equal(totals.count, 2);
  assert.equal(cartTotals({ 1: 1 }, products, "wrong").total, 7490);
});

test("восстановление хранилища проверяет типы и диапазоны", () => {
  assert.deepEqual(
    cleanCart({ 1: 2, 2: -1, 3: 1.5, 4: 100, wrong: 5, 6: "2" }),
    { 1: 2 },
  );
  assert.deepEqual(cleanCart(null), {});
  assert.deepEqual(cleanFavorites([1, 1, "2", -3, 3]), [1, 3]);
  assert.equal(cleanDraft({ name: "Тест", consent: true }).consent, false);
  assert.equal(cleanDraft({ name: 42 }).name, "");
});

test("форма отвергает пустые поля, неверный телефон, e-mail и товар", () => {
  assert.equal(Object.keys(validateOrderForm(emptyForm, products)).length, 5);
  const valid = {
    ...emptyForm,
    name: "Тест",
    email: "test@example.com",
    phone: "+7 (999) 123-45-67",
    productId: "1",
    consent: true,
  };
  assert.deepEqual(validateOrderForm(valid, products), {});
  assert.ok(validateOrderForm({ ...valid, email: "invalid" }, products).email);
  assert.ok(
    validateOrderForm({ ...valid, phone: "+abc1234567890" }, products).phone,
  );
  assert.ok(
    validateOrderForm({ ...valid, productId: "9" }, products).productId,
  );
  assert.deepEqual(
    validateOrderForm({ ...valid, productId: "" }, products, true),
    {},
  );
});

test("API проверяет HTTP, JSON, дубликаты и отмену", async (t) => {
  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    json: async () => products,
  }));
  assert.equal((await getProducts()).length, 9);
  assert.equal((await getProductById("1")).title, "Наушники Air Studio");
  assert.equal(await getProductById("999"), null);
  assert.equal(await getProductById("1abc"), null);
  assert.throws(() => validateProducts([...products, products[0]]));
  assert.throws(() => validateProducts([{ ...products[0], price: "7490" }]));
  globalThis.fetch.mock.mockImplementation(async () => ({
    ok: false,
    status: 503,
  }));
  await assert.rejects(getProducts(), /503/);
  globalThis.fetch.mock.mockImplementation(async () => ({
    ok: true,
    json: async () => {
      throw new SyntaxError("invalid JSON");
    },
  }));
  await assert.rejects(getProducts(), SyntaxError);
  globalThis.fetch.mock.mockImplementation(async (_, { signal }) => {
    signal.throwIfAborted();
  });
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(getProducts({ signal: controller.signal }), {
    name: "AbortError",
  });
});

test("недоступное или повреждённое хранилище не ломает приложение", (t) => {
  const descriptor = Object.getOwnPropertyDescriptor(
    globalThis,
    "localStorage",
  );
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: () => "{bad",
      setItem: () => {
        throw new Error("denied");
      },
      removeItem: () => {
        throw new Error("denied");
      },
    },
  });
  t.after(() => {
    if (descriptor)
      Object.defineProperty(globalThis, "localStorage", descriptor);
    else delete globalThis.localStorage;
  });
  assert.deepEqual(readStorage("cart", {}), {});
  assert.equal(writeStorage("cart", {}), false);
  assert.equal(writeStorage("cart", null), false);
});
