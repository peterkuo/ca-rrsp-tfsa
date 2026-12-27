# ca-rrsp-tfsa 接手紀錄

> **發布狀態：待 GH 發布員統一建倉發布**（本機 `v001 · Beta` 已實作、驗收通過並完成乾淨本機 commit；依批次產線規則未執行 `gh repo create`、`git push`、Pages 啟用或 `publish-app.mjs`）。

## 基本規格與地區分類

- **Slug / 資料夾**：`ca-rrsp-tfsa`
- **目標遠端**：`peterkuo/ca-rrsp-tfsa`（預計正式網址：`https://peterkuo.github.io/ca-rrsp-tfsa/`）
- **版本狀態**：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，介面頂列低調顯示 `v001 · Beta by TaiOne`）
- **地區分類**：**(A) 硬法規／硬格式地區限定**，`data-region="CA"`（加拿大 13 省／領地個人所得稅與 CRA FHSA／RRSP／TFSA 限額試算）。
- **介面語系**：Beta 階段僅提供加拿大官方雙語（`en` 加拿大英文、`fr` 加拿大法文），免硬翻 18 語介面；公開目錄用 `tools/directory-names.json` 已填齊全部 18 語系簡短名稱（含加拿大／CA 識別）。

## 檔案分工與功能摘要

- `tax.js`：純離線加拿大 2026 & 2025 聯邦＋13 省／領地邊際稅率與階梯跨界最佳化引擎（含安大略 20%/36% 附加稅、魁北克 16.5% 聯邦減免、BC 2026 最低級距 5.60%、PEI 2026 級距與 CRA 限額）。
- `app.js`：狀態持久化（`ca-rrsp-tfsa.state.v1`，包在 `try/catch`）、網址 `#` 參數還原與分享摘要（R053）、3 組快速情境預設、重設 4 秒 Undo（R099）、Top Layer `#toast`（R098）與結果條渲染。
- `locales.js`：`en` 與 `fr` 完整加拿大在地化術語與免責聲明。
- `index.html` / `style.css`：無印風格實體工具設計（`TASTE.md`），語系切換收折於「？」設定彈窗頂端（R100），結果區與「？」均附離線試算免責聲明與法規年度來源。
- `tools/icons.mjs`：產生三條漸層高度帳戶柱狀圖示（`icons/app-180.png`, `192.png`, `512.png`）。
- `offline.html`：由 `tools/prepare-preview.mjs` 自動打包之單檔離線版（含完整 MIT 授權與 `tax.js`）。

## 已測項目與結果

- `node tools/prepare-preview.mjs`：通過，產生 `v001` 與最新 `offline.html`。
- `node --test tools/verify.mjs`：通過（含加拿大稅率表與跨級距最佳化數學單元測試、18 語公開清單名稱檢查、離線單檔與 SW 一致性）。
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs ca-rrsp-tfsa`：通過（0 errors, 0 warnings）。
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs ca-rrsp-tfsa`：通過（5/5 gates：clean-load、corrupt-storage、3 viewports overflow、offline-mode、rapid-clicks）。
- 已執行 `node C:\projects\webApp\webapp-kit\tools\catalog.mjs --add ca-rrsp-tfsa "Canada RRSP / TFSA / FHSA"` 登記本機測試清單。

## 待辦與下一步（GH 發布員接手）

1. 依 `gh-throttle` 75 秒單線排程建立遠端 `peterkuo/ca-rrsp-tfsa`、推送 `main` 並啟用 GitHub Pages（來源 `main` `/`）。
2. 線上驗收 `https://peterkuo.github.io/ca-rrsp-tfsa/`（`index.html`、`version.js`、`offline.html`）。
3. 投遞 `webApps` 公開清單並標記 `data-region="CA"` 與 `Beta` 標籤（名稱來源已備妥於 `tools/directory-names.json`）。
4. 日後 Beta 轉正式版前，須通過 5 角色黑盒假人驗貨（Persona QA）並依流程補齊或確認語系範圍後移除 `Beta` 標記。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T11:41:24.275Z
- **GitHub 儲存庫**：https://github.com/peterkuo/ca-rrsp-tfsa（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/ca-rrsp-tfsa/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs ca-rrsp-tfsa --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
