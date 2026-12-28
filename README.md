# Tandem Ink Poster Lab
**An original fictional poster portfolio and a working two-layer digital color proof.**

![Original violet and yolk poster collection](site/assets/cover.svg)

A meeting place for two screen colors. Four invented geometric poster studies use violet, yolk yellow, inky navy and warm paper. The working local proof lays a rectangle and circle over an opaque background, with independent palette and opacity controls and an actual SVG paint stack. It computes exact digital source-over RGB/hex region swatches and demonstrates what changes when layers reverse.

## Contents
- [Poster collection](#poster-collection)
- [Run and edit](#run-and-edit)
- [Digital compositing model](#digital-compositing-model)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Verification and deployment](#verification-and-deployment)
- [Provenance](#provenance)

## Poster collection
| Original study | Fictional visual premise |
| --- | --- |
| Violet signal | A rectangle and contrasting circular mark |
| Two shapes, one field | Dark field and overlapping forms |
| Yellow interval | Alternating angled color bands |
| Late register | Offset geometric color registers |

![Original Yellow interval poster](site/assets/interval.svg)

The independent original visual language uses high-contrast violet/yolk/navy poster plates, numbered editorial hierarchy and system typography, without external assets, client claims or copied posters. The actual two-layer proof is not a static illustration: each setting updates the rendered SVG fill, opacity, order and calculated region receipt.

## Run and edit
Python 3 creates the deterministic static site and original SVGs; Node.js executes the independent RGB oracle and actual app synthetic DOM. No dependency install or bundler.
```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
```
For genuine browser verification with an existing Chrome binary, set BROWSER and run `node tools/browser-check.mjs site`. Use HTTP, not file://, for modules and project prefix. Actual loopback verifies generated file bytes and content-versioned resources.
Read [Editor](docs/EDITOR.md), [Design](docs/DESIGN.md), [Interaction](docs/INTERACTION.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [SEO](docs/SEO.md), and [Deployment](docs/DEPLOYMENT.md).

## Digital compositing model
| Palette | Synthetic RGB |
| --- | --- |
| Violet | 98, 73, 190 |
| Yolk yellow | 244, 206, 67 |
| Inky navy | 31, 35, 72 |
| Warm coral | 222, 104, 99 |
| Fixed opaque paper | 245, 239, 218 |

```mermaid
flowchart LR
    A[Layer A palette / alpha] --> AOnly[A-only over paper]
    B[Layer B palette / alpha] --> BOnly[B-only over paper]
    Order[Actual layer order] --> Composite[Lower then upper source-over]
    AOnly --> Composite
    BOnly --> Composite
    Composite --> Swatch[Exact final RGB / hex]
    Order --> SVG[Real SVG DOM stack]
    Legend[Visual region labels] --> SVG
```
For each RGB channel, source-over = source·α + underlying·(1−α), with opaque background. Opacities are integer percentages. A-only and B-only each apply one layer. Overlap applies the lower then upper layer, retaining exact integer numerators before a single final half-up rounding. No intermediate rounded RGB enters overlap. Example defaults A violet70%, B yellow60%, B over A: paper #F5EFDA, A-only #8E7BC6, B-only #F4DB7F, overlap #CBAD78. Reverse gives #8E75AB while the only regions are unchanged. At upper opacity100% the overlap equals that upper source; at opacity0% it equals the lower composited layer. The actual SVG uses fixed rectangle x110 y150 width420 height320 and circle center570/300 radius190.
This is numeric screen RGB source-over, **not actual ink, CMYK, physical printing, material appearance, engineering, color calibration or accessibility conformance**. The precise arithmetic receipt need not equal browser pixel values to the last bit because the browser composites through finite channel/alpha precision.

## Accessibility and privacy
Independent native labels, selects, ranges and checkbox; actual Swap and Reset buttons with keyboard/touch. The textual region names and RGB/hex values duplicate all four swatches, and stack text explicitly states order. Legend can hide visual plot labels without changing geometry or colors. Visible focus and mobile Escape/focus return, reduced motion for cosmetic hover only. No client data, real events, media, storage, accounts, API requests, upload/download, forms, purchases, contact or external services.

## Verification and deployment
Local static and deterministic checks: 10 pages, 9 canonical routes, 127 refs, 6 original SVGs. Independent integer rational oracle passed 326,432 palette/opacity/order combinations and 28,456 channel half-tie checks. Actual app synthetic DOM checks exact visible receipt and swatch, real layer order, fill/opacity, legend and opacity boundaries/reset. Actual loopback matches all 22 files and three content-versioned URLs. Genuine hosted Chrome fixture covers all routes at three widths and both motion modes; checks native keyboard swap and opacity endpoints, actual SVG shape bounds/fill/opacity, actual DOM stack and exact visible region swatches, samples seven actual rendered interior pixels with bounded compositor precision, pointer/touch reset and versioned assets. Local Chrome was unavailable, but actual hosted Chrome and deployment passed at exact main `2271fb9b540e8bfc05635ec97f1b06ee6f52a8f4`: [Verify](https://github.com/brajesh31-dev/tandem-ink-poster-lab/actions/runs/52398782860), [Pages](https://github.com/brajesh31-dev/tandem-ink-poster-lab/actions/runs/52398782885), [CodeQL](https://github.com/brajesh31-dev/tandem-ink-poster-lab/actions/runs/52398782868). Independent visible [live proof](https://brajesh31-dev.github.io/tandem-ink-poster-lab/bench/) confirmed default overlap #CBAD78, swap #8E75AB, A opacity Home0 overlap #F4DB7F, B opacity End100 overlap #F4CE43 and exact reset. Broad independent public byte-wide HTTP and actual custom404 remain deferred under the host boundary. See [Testing](docs/TESTING.md) for point-in-time evidence. No registry, release or license claim.

## Provenance
[NOTICE.md](NOTICE.md) documents original artwork/source and sole broad reference [afterprint official public Framer listing](https://www.framer.com/marketplace/templates/afterprint/) for poster-first hierarchy and index concept only. No template, layout, code, text, assets or branding acquired/copied. Independent static HTML/CSS/JavaScript, not a native Framer project. No license granted.
