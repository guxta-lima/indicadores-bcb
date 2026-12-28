import test from "node:test";
import assert from "node:assert";
import { lerCsv, acumulado12, anualizar, recortar, marcas } from "./calculos.js";

const ano = (v) => Array.from({ length: 12 }, (_, i) => ({ data: `2026-${String(i + 1).padStart(2, "0")}-01`, valor: v }));

test("lê o CSV e ignora o cabeçalho", () => {
  assert.deepStrictEqual(lerCsv("data,valor\n2026-08-01,-0.32\n"), [{ data: "2026-08-01", valor: -0.32 }]);
});
test("IPCA acumulado é composto, não somado", () => {
  assert.ok(Math.abs(acumulado12(ano(1)) - 12.682503) < 1e-6);
});
test("IPCA acumulado não inventa número com mês faltando", () => {
  assert.strictEqual(acumulado12(ano(1).slice(1)), null);
  assert.strictEqual(acumulado12([{ data: "2025-11-01", valor: 1 }, ...ano(1).slice(1)]), null);
});
test("CDI diário vira taxa anual de 252 dias úteis", () => {
  assert.strictEqual(anualizar(0.050788).toFixed(2), "13.65");
});
test("recorte de meses no fim de mês curto", () => {
  const p = ["2026-02-28", "2026-03-01", "2026-05-31"].map((data) => ({ data, valor: 1 }));
  assert.deepStrictEqual(recortar(p, 3, "2026-05-31").map((x) => x.data), ["2026-03-01", "2026-05-31"]);
});
test("marcas do eixo cobrem os dados, inclusive negativos", () => {
  const m = marcas(-0.68, 1.62);
  assert.ok(m[0] <= -0.68 && m.at(-1) >= 1.62 && m.includes(0));
});
