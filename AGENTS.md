# AGENTS.md — RiskLab LLM Wiki 開發與知識維護規範

> **AI 工作前必讀**。本規範的核心是持續維護 Markdown 知識庫，再生成靜態網站，而非每次重做網頁。公開的 GitHub Pages **不會自動呼叫 LLM**；需要在本機或支援檔案編輯的 AI 開發環境執行下列流程並提交變更。

## 1. 使命與三層架構

- 讀者：需要用生活化案例學習保險、銀行與企業風險的大學生；繁體中文、臺灣用語。
- `raw/`：不可修改的原始資料／來源線索。絕不直接覆寫、刪除或把二手摘要當作原文。
- `wiki/`：AI 協助持續維護的 Markdown 知識；在新資料來時修訂舊頁、整理關聯、記錄矛盾。
- `AGENTS.md`：規則層，讓不同 AI session 依相同步驟工作。
- `data/articles.js`：**產生檔**，不是知識來源。由 `python scripts/build.py` 從 Wiki 內容產生。
- ``index.html`, `library.html`, `article.html`, `about.html`, `assets/`：共用靜態網站版型，GitHub Pages 可直接部署。

## 2. 檔案與命名

```text
raw/README.md                  # 不可改的原始資料規則
raw/source-notes/*.md          # 初始參考網址紀錄（非全文）
wiki/index.md                  # 內容索引，每次資料更新時維護
wiki/log.md                    # 只新增歷史紀錄，不覆寫
wiki/concepts/<slug>.md        # AI 編寫、更新的單一概念主頁
scripts/build.py               # 生成網站資料並做驗證
 data/articles.js              # 產生檔，禁止手動改
index.html                    # 教授風格互動簡報首頁（10頁）
library.html                  # 文章搜尋與分類首頁
article.html                  # 共用文章頁面
```

`slug` 必須為小寫英數及連字號，檔名與 `slug` 欄位完全相同。每個概念只有一份主頁；新資料應優先更新現有頁面，不製造重複主題。

## 3. Wiki Markdown 格式（嚴格執行）

第一段 `---` 中每行採 `key: JSON值`；字串需要 JSON 雙引號。必填：`slug`, `title`, `category`, `level`, `minutes`, `summary`, `icon`, `accent`, `takeaway`, `questions`, `sources`, `related`。

```markdown
---
slug: "operational-risk"
title: "作業風險是什麼？"
category: "企業風險"
level: "入門"
minutes: 5
summary: "了解作業風險的核心概念。"
icon: "▦"
accent: "mint"
takeaway: "先認識流程失誤，再談改善。"
questions: ["有哪些風險？", "如何降低？"]
sources: [{"label":"官方資料","url":"https://example.org/"}]
related: ["risk-matrix"]
---

## 核心概念

以兩到三句話說明核心概念。

## 情境例子

用假設性情境說明，不得冒充真實資料。

## 限制與提醒

- 資料不足的地方必須說明。
```

- 必須至少 3 個 `##` 段落，每段須有文字或 `-` 條列；正文使用純文字，避免 HTML。
- `level`：入門／進階；`accent`：mint、blue、amber、purple；`minutes` 為正整數。
- 恰好 2 個 `questions`，至少 1 個有來源名稱及 `https://` URL 的 `sources`。
- `related` 使用已存在、不同於自身的 slug；新增頁時雙向關聯能做則做。
- 如果資料尚未核實，不得捏造引用。可先把提案記錄在草稿工作流程，**不要把未查證內容發布到正式頁面**。

## 4. 固定工作流程

### Ingest（新增來源）

1. 讀 `AGENTS.md`、`wiki/index.md`、相關 `wiki/concepts/`、`wiki/log.md`。
2. 將使用者新提供的來源存至 `raw/`，**保留原文不可改**；記錄來源、日期、適用範圍。
3. 比較新來源與現有概念：支持、補充、反駁、已過時之處分開整理；遇到衝突時並列觀點與證據，不自行捏造結論。
4. 更新相關概念頁或新增一份符合格式的頁面；維護 `related` 交叉連結。
5. 更新 `wiki/index.md` 的連結及摘要；`wiki/log.md` 追加 `## [YYYY-MM-DD] ingest | 主題` 與修改摘要。
6. 執行 `python scripts/build.py`；出錯須先修正，不可留下失效的產出檔。
7. 檢查首頁搜尋／分類、文章內容／相關概念連結、引用與行動版。

### Query（針對知識庫提問）

1. 先讀 `wiki/index.md` 再讀相關 Wiki 頁，必要時回查 `raw/`；回答附可追溯來源，不可假裝來源已有未列出的證據。
2. 有價值的比較、整合與學習摘要可新增為 Wiki 頁，但要經使用者確認要寫回，再更新索引／日誌與網站。

### Lint（知識庫健康檢查）

至少檢查：重複 slug、失效的 related、缺來源、過時資訊、互相矛盾的說法、孤立頁面、缺索引、原始資料被改動。
記錄處理結果於 `wiki/log.md`；確認有根據才修正內容，不確定時標記待查。執行編譯與網頁測試。

## 5. 介面風格與技術限制

- 原生 HTML/CSS/JavaScript，**不用後端、API 金鑰、外部依賴或建置框架**；生成腳本只使用 Python 標準函式庫。
- 保留既有深綠、米白配色、RWD、鍵盤可及的搜尋與分類。
- 文章沿用 `article.html?slug=...`，不要為每篇複製一份 HTML。
- 網站相對連結支援 GitHub Pages 的 `/<repo>/` 子路徑。
- 非使用者明確要求，不改動共用 CSS/JS；不得輸入機密、個資或未授權全文。

## 6. 必須通過的驗收清單

- [ ] `python scripts/build.py` 結束碼為 0；`node --check data/articles.js` 及 `node --check assets/app.js` 正常（如有 Node）。
- [ ] `wiki/index.md` 收錄每一篇概念頁，`wiki/log.md` 有新增紀錄。
- [ ] 每篇文章的 sources 不為空且不虛構；所有 related 都可找到有效 slug。
- [ ] `data/articles.js` 是最新生成結果，而非手動改出的偏差版本。
- [ ] 網站搜尋、分類、卡片、文章閱讀和相關連結可用。
- [ ] 修改只涉及必要檔案，沒有不相干的大改動。

## 7. 給下一個 AI 的示例任務

> 請先閱讀 `AGENTS.md`、`wiki/index.md`。新增一篇「作業風險」概念頁：先查證可靠來源，再建立 `wiki/concepts/operational-risk.md`；把它與風險矩陣頁建立相關連結，更新 `wiki/index.md`、追加 `wiki/log.md`；執行 `python scripts/build.py`，並確認 GitHub Pages 的首頁與文章連結正常。不要直接編輯 `data/articles.js` 或複製 `article.html`。

## 8. 互動簡報頁面（展示層）— 新增規範

- `index.html` 是以 16:9 投影片方式呈現的首頁，視覺以奶油粉、深棕背景、圓角卡片、上下頁按鈕、頁碼及鍵盤方向鍵為主。手機改為直式卡片比例。
- `library.html` 是原本的完整文章列表；`article.html?slug=...` 是統一文章頁。不得將全文硬寫進投影片。
- `assets/slides.js` 讀取 `window.RISK_ARTICLES`：其中第 4～8 頁由 Wiki slug 取得文章標題／類別／章節與摘要。**新增文章會出現在知識庫，但不自動增加投影片頁數**；若需要新增投影片，由 AI 明確更新 `deck` 陣列並同步測試導覽。
- `assets/slides.css` 管理投影片視覺；`assets/style.css` 管理文章頁。風格改動不得破壞行動裝置和鍵盤操作。
- 新增文章時，仍優先修改 `wiki/concepts/<slug>.md`，更新 `wiki/index.md` 和 `wiki/log.md`，執行 `python scripts/build.py`，**不要直接修改生成檔 `data/articles.js`**。
- 新增簡報頁面時：先定義「一句核心訊息 + 2～3 個要點」，寫入 `assets/slides.js` 的 `deck` 陣列；需讓 `#slide-N`、上一頁／下一頁、頁數與鍵盤操作正常；新增的知識主題應盡量引用 Wiki slug，而不是另存一份獨立內容。
- 禁止直接複製課堂教師的 Logo 或人物圖片；本網站僅參考「投影片式互動網頁」的布局特徵，使用原創 RiskLab 內容。
- 驗收：首頁十張投影片可翻閱；「閱讀這篇文章」連結有效；`library.html` 搜尋及分類有效；所有 slug 和網站內部連結有效。


## 9. 本週作業：由 LLM Wiki 產生教學簡報（2026-11-29）

1. 先討論主題、受眾及教學順序；主題為「大學生也能懂的風險管理」，初學者閱讀。
2. Ingest 時保留來源 URL、摘要、限制及更新日期於 `raw/ingest-2026-11-29/`，不能假冒來源全文。
3. 更新 `wiki/concepts/*.md` 的概念與來源，並同步更新 `wiki/index.md` 和 append-only `wiki/log.md`。
4. **提前檢查**：每個將進簡報的 Wiki 頁須有可解析 frontmatter、至少一個 https 來源、可查的關聯；任何未確認主張先擱置。
5. 依序執行 `python scripts/build.py`、`python scripts/build_lesson.py`、`python scripts/check_lesson.py`。只改 Wiki，不直接改 `lesson.html` 的概念內容。
6. `lesson.html` 是靜態教學簡報產生檔，內含資料來源、互動提問與 Wiki 文章路徑。
7. 迴圈為：Ingest → 更新 Wiki → Preflight source check（失敗回到 Wiki）→ 生成簡報 → 教學檢查（失敗回到 Wiki 整理）→ 發布 → 回饋後再更新 Wiki。
8. 每次執行保留 `reports/check-report.md`（程式檢查）與 `reports/reflection.md`（問題與 workflow 修改）。
