# ca-rrsp-tfsa 專案規則

此為獨立的 GitHub Pages Web App（`v001 · Beta`）。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

## 本專案特有規格與例外

- **地區限定分類（(A) 類硬法規／硬格式地區限定）**：
  - `data-region="CA"`（加拿大聯邦及 13 省／領地個人所得稅率與 CRA 註冊帳戶限額）。
  - 介面語系於 Beta 階段採 **Canada 本地官方語系**：加拿大英文（`en`）與加拿大法文（`fr`），免硬翻 18 語介面；待日後轉正式版前再依共用規範補齊 18 語 UI（或經使用者確認維持雙語例外）。
  - `tools/directory-names.json` 仍須填齊 18 語系簡短名稱並標明加拿大／CA 適用地區，供 `webApps` 公開清單收錄。
- **核心原則**：
  - 100% 本機離線運算、零外部 CDN、零上傳、不記名統計（正式站限定 GoatCounter `/ca-rrsp-tfsa/`）。
  - 結果區與「？」說明頁須清楚標示「僅供本機試算參考，非正式法律／稅務意見」及所依據法規／年度常數來源（2026 & 2025 CRA 與各省稅率表）。

## 通用協作與交接原則

- 每次施工先依共用開工流程檢查規範更新，並依固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。
- 版號用小寫 `v` 加至少三位十進位整數（`v001`），Beta 期在畫面頂部版號旁低調顯示 `Beta` 及 `by TaiOne`（`version.js` 仍維持 `RELEASE = 'v001'`）。
- 交付內容修改後執行 `node tools/prepare-preview.mjs` 準備版號與單檔 `offline.html`，再跑 `node --test tools/verify.mjs`，以及共用庫 `stability-lint.mjs ca-rrsp-tfsa` 與 `stability-smoke.mjs ca-rrsp-tfsa`。
