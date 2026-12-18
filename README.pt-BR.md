# ara1973 · Olive Oil Tasting Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Graus de azeite, degustação e armazenamento — frescor que dá para pontuar.**

## O que faz

Pontua azeite por grau, meses desde a colheita e armazenamento: nota de qualidade, ponto de fumaça, colheres e energia da garrafa, polifenóis estimados e se o uso escolhido (finalização, salada, refogar, fritura) combina com o azeite.

## Demo (determinística, offline)

```bash
./bin/ara1973 demo
./bin/ara1973 olive exemplo/olive.json
```

```json
{
  "grade": "extra_virgin",
  "volume_ml": 500,
  "quality_score": 91,
  "smoke_point_c": 190,
  "tablespoons": 33.3,
  "kcal": 4420,
  "polyphenols_mg_kg": 277,
  "use_fit": "excellent",
  "warnings": [
    "rancid_check"
  ]
}
```

![Screenshot](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1973 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1973 serve        # http://127.0.0.1:19730
./bin/ara1973 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1973","porta":19730}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/olive` | cálculo principal, corpo JSON como `exemplo/olive.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos centrais, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: só escuta em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Orientação de degustação com valores aproximados: ponto de fumaça e polifenóis reais dependem de cultivar, colheita e análise laboratorial, e os rótulos de grau seguem a regulação local. Azeite rançoso (cheiro de giz de cera/massa) não deve ser usado. Nenhuma alegação de saúde é feita aqui.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
