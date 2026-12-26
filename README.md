# Canada RRSP / TFSA / FHSA Optimizer

An offline-first Canadian tax-bracket and registered-account optimizer (`ca-rrsp-tfsa`, `v001 · Beta`, region `CA`). Compares your current federal + provincial/territorial marginal tax rate against your expected retirement marginal tax rate and prioritizes **FHSA ($8,000/yr)**, **RRSP**, and **TFSA** contributions completely offline.

> **Disclaimer:** For offline estimation and educational reference only — not formal tax, legal, or financial advice. Calculations run 100% locally in your browser using 2026 & 2025 CRA federal and provincial/territorial statutory brackets (including Ontario's 20%/36% surtax and Quebec's 16.5% federal tax abatement).

## Features

- **All 13 Canadian Provinces & Territories** (`AB`, `BC`, `MB`, `NB`, `NL`, `NS`, `NT`, `NU`, `ON`, `PE`, `QC`, `SK`, `YT`) for **2026** and **2025** tax years.
- **Bracket-Aware Allocation**: Prioritizes FHSA for eligible first-time home buyers, then splits RRSP vs TFSA dollar-by-dollar across federal/provincial bracket boundaries.
- **CRA Tax Refund & After-Tax Projection**: Calculates exact bracket-integrated tax savings and projected after-tax retirement value.
- **Shareable URL State & Presets**: Quick scenarios (`First-time buyer`, `Early career`, `Peak earner`), reset with 4s Undo toast, and hash-based sharing (`#p=ON&y=2026...`).
- **Canadian Bilingual UI**: English (`en`) and French (`fr`), plus 100% offline single-file HTML export (`Ctrl+S` / `⌘S`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/ca-rrsp-tfsa/`. Local previews, offline launches, and downloaded HTML files skip counting.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
