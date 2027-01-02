# Indicadores BCB

Histórico diário de indicadores econômicos coletados automaticamente da [API SGS do Banco Central do Brasil](https://dadosabertos.bcb.gov.br/).

**[Abrir a página com os gráficos](https://guxta-lima.github.io/indicadores-bcb/)**

![Página com os números do dia e os gráficos](docs/pagina.png)

**O problema:** para acompanhar dólar, juros e inflação é preciso abrir várias consultas no site do Banco Central. **A solução:** um robô guarda os números todo dia e uma página mostra tudo junto, sem servidor e sem custo.

| Indicador | Valor | Referência |
|---|---|---|
| Dólar PTAX (venda) | 5.6768 R$ | 2026-12-31 |
| Selic meta | 13.75 % a.a. | 2027-01-02 |
| CDI diário | 0.050788 % a.d. | 2026-12-30 |
| IPCA mensal | 0.36 % | 2026-11-01 |

Última coleta: 2027-01-02 01:10 (horário de Brasília).

## Como funciona

- Um workflow do GitHub Actions roda `coletar.py` toda noite, a partir das 21h (Brasília); o GitHub pode atrasar algumas horas.
- Cada série é gravada em `dados/<indicador>.csv`, acrescentando só datas novas.
- Cada execução registra a coleta em `dados/coletas.log`.
- Cada coleta busca de novo os últimos 90 dias, então uma falha do Banco Central não deixa buraco.
- A página (`index.html`) lê os CSV direto do repositório e avisa se a coleta parar por mais de 7 dias.
- O CDI diário vira taxa anual com 252 dias úteis; o IPCA de 12 meses é acumulado mês a mês (`calculos.js`).
- Sem dependências: só a biblioteca padrão do Python e JavaScript puro.

## Rodar no computador

```
python coletar.py            # coleta
python -m unittest           # testes da coleta
node --test                  # testes das contas da página
python -m http.server 8123   # página em http://localhost:8123
```

Séries SGS: 1 (dólar PTAX venda), 432 (Selic meta), 12 (CDI), 433 (IPCA).
