# ara1973 · Olive Oil Tasting Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Grados de aceite de oliva, cata y almacenamiento: frescura que se puede puntuar.**

## Qué hace

Puntúa el aceite de oliva por grado, meses desde la cosecha y almacenamiento: nota de calidad, punto de humo, cucharadas y energía de la botella, polifenoles estimados y si el uso elegido (acabado, ensalada, saltear, freír) encaja con el aceite.

## Demo (determinista, sin conexión)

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

Gráfico generado por la propia herramienta (`./bin/ara1973 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1973 serve        # http://127.0.0.1:19730
./bin/ara1973 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1973","porta":19730}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/olive` | cálculo principal, cuerpo JSON como `exemplo/olive.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos centrales, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres READMEs.

## Privacidad

Local-first: solo escucha en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Guía de cata con valores aproximados: el punto de humo y los polifenoles reales dependen de la variedad, la cosecha y el análisis de laboratorio, y las etiquetas de grado siguen la regulación local. El aceite rancio (olor a cera/masilla) no debe usarse. Aquí no se hace ninguna afirmación de salud.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
