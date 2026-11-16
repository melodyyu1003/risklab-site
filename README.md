# RiskLab LLM Wiki｜大學生風險管理知識庫

這是可直接部署 GitHub Pages 的網站，也是能夠由 AI 代理增量維護的 **LLM Wiki 示範專案**。

## 核心設計

- `raw/`：原始來源及參考線索（不可隨意修改）。
- `wiki/`：Markdown 概念頁（由 AI 協助新增與更新）、`index.md` 內容目錄及 `log.md` 更新日誌。
- `AGENTS.md`：指示 AI 如何 Ingest、Query、Lint、更新連結與生成網站。
- `scripts/build.py`：無額外依賴，從 Wiki Markdown 生成 `data/articles.js`；網頁使用共同模板。

**注意：** GitHub Pages 本身不會自動執行 LLM，也不會自動 ingest 文件。必須由 AI 編輯環境（例如 Codex / Claude Code）遵照 AGENTS.md 修改本地檔案，再執行腳本、提交 GitHub。

## 快速開始

1. 用 Python 3 執行 `python scripts/build.py`。
2. 用瀏覽器開啟 `index.html` 看 10 張互動投影片；點「知識庫」或直接進入 `library.html` 看完整文章；若瀏覽器限制本地檔案，可 `python -m http.server 8000` 後開啟 `http://localhost:8000/`。
3. 新增內容時，先讀 `AGENTS.md`；修改 `wiki/concepts/<slug>.md`，更新 `wiki/index.md` 和 `wiki/log.md`，重新執行建置腳本。
4. 將整個資料夾上傳至 GitHub 公開儲存庫，Settings → Pages → Deploy from a branch → main / (root)。
5. 等待部署完成後，網站網址通常是 `https://<帳號>.github.io/<repo>/`；實際請以 GitHub Pages 顯示網址為準。

## 資料說明

目前有五篇由既有 RiskLab 網站整理及新增的示範文章；`raw/source-notes/` 只有參考網址，不是來源原文。這次尚未逐條重新核對所有外部資料，勿宣稱已完成最新事實查證。

## 作業展示建議

截圖：首頁與分類 → 其中一篇文章的「相關概念」 → `AGENTS.md` 的 Ingest 規則 → `wiki/index.md` 與 `wiki/log.md` → 新增頁後重新生成的結果。

## 教授風格的互動簡報首頁

- `index.html`：以網頁呈現的 10 張 RiskLab 投影片，包含 16:9 桌面版、手機直式版、粉彩風格、頁碼／導覽／鍵盤左右鍵。
- `library.html`：保留完整的知識庫搜尋與分類。
- 投影片第 4～8 張從 `data/articles.js` 動態讀取 Wiki 文章，不另寫死文章資料。
- `assets/slides.js`：新增／修改簡報頁面的統一入口；新增 Wiki 文章則仍遵照 AGENTS.md 的標準流程。
- **注意**：本專案只是參考老師「互動式投影片網頁」的排版方式，主題、配色與插畫皆採原創版本；尚未替使用者部署到 GitHub。
