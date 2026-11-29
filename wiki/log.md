# Wiki 更新日誌

> 只追加新紀錄；不得覆寫舊項。

## [2026-11-16] init | 建立四篇風險管理概念頁

- 從原 RiskLab 文章轉換為 Markdown，建立索引與原始來源線索。
- 此次僅完成內容格式轉換，不代表重新驗證外部來源。

## [2026-11-16] ingest | 新增作業風險管理概念

- 新增 `raw/source-notes/operational-risk.md`，記錄 BIS 作業風險定義及 ISO 31000 查證線索，原始來源網址維持可追溯。
- 新增 `wiki/concepts/operational-risk.md`，以校園活動報到情境說明作業風險來源與因應方式。
- 更新 `risk-matrix.md` 與 `ai-governance.md` 的雙向相關概念連結，並更新 `wiki/index.md`。
- 執行 Wiki 編譯並檢查產出數量、來源、內部連結與程式語法。

## [2026-11-29] ingest | 五篇教學資料來源

- 實際保存五筆不同來源紀錄：ISO 31000、BIS 作業風險、III 保險入門、BIS 信用風險、NIST AI RMF。
- 對照並更新五個現有 Wiki 概念頁的來源欄位，未將來源全文複製入庫。
- 先比對原有簡報：概念頁未在投影片顯示直接引用鏈結，判定為可追溯性不足。
- 調整流程：將「來源核對及關聯檢查」由簡報產生後移到 Wiki 更新後、簡報產生前，並要求每個教學投影片產出明確的來源與 Wiki 連結。

## [2026-11-29] build | 教學 HTML 簡報

- 執行 `python scripts/build.py`，再執行 `python scripts/build_lesson.py`；自動產生 lesson.html。
- 執行 `python scripts/check_lesson.py`；驗證 Wiki 資料、5 筆來源、頁面對應、字串防護及生成檔案。
- 瀏覽器操作測試狀態見 `reports/check-report.md`，測試是否確實執行依後續記錄為準。

## [2026-11-29] lint | 生成失敗後修正預檢規則

- 初次 `build_lesson.py` 發現 `basel-credit-risk.md` 未使用 `## 核心概念`，停止產出；AI 治理文章亦採不同章名。
- 調整為檢查有效章節數與必要 metadata，不強迫章名相同。
- 再執行生成器後產生 11 張投影片；`check_lesson.py` PASS，Chromium 顯示與互動測試 PASS。
