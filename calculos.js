// Contas da página, separadas da tela para poderem ser testadas.

export function lerCsv(texto) {
  return texto.trim().split(/\r?\n/).slice(1).map((linha) => {
    const [data, valor] = linha.split(",");
    return { data, valor: Number(valor) };
  });
}

/** IPCA acumulado nos 12 meses que terminam no índice i; null se não há 12 meses seguidos. */
export function acumulado12(meses, i = meses.length - 1) {
  const janela = meses.slice(Math.max(0, i - 11), i + 1);
  if (janela.length < 12) return null;
  const n = (m) => Number(m.data.slice(0, 4)) * 12 + Number(m.data.slice(5, 7));
  if (n(janela[11]) - n(janela[0]) !== 11) return null;
  return (janela.reduce((t, m) => t * (1 + m.valor / 100), 1) - 1) * 100;
}

/** Taxa diária (% ao dia) em taxa anual, com 252 dias úteis. */
export const anualizar = (diaria) => ((1 + diaria / 100) ** 252 - 1) * 100;

/** Pontos dos últimos `meses` meses, contados a partir de `fim` (aaaa-mm-dd). */
export function recortar(pontos, meses, fim) {
  const d = new Date(fim + "T00:00:00Z");
  const dia = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() - meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo));
  const inicio = d.toISOString().slice(0, 10);
  return pontos.filter((p) => p.data > inicio && p.data <= fim);
}

/** Marcas redondas que cobrem o intervalo [min, max]. */
export function marcas(min, max, quantas = 4) {
  if (min === max) { min -= 1; max += 1; }
  const bruto = (max - min) / quantas;
  const base = 10 ** Math.floor(Math.log10(bruto));
  const passo = [1, 2, 2.5, 5, 10].map((k) => k * base).find((p) => p >= bruto);
  const saida = [];
  for (let k = Math.floor(min / passo); ; k++) {
    saida.push(Number((k * passo).toFixed(6)));
    if (k * passo >= max) return saida;
  }
}
