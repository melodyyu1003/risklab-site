# RiskLab LLM Wiki → 教學 HTML 簡報

從既有 RiskLab Wiki 延伸的新作業：五筆來源 ingest、五篇 Wiki 概念頁、單一 lesson.html 教學簡報與完整 loop/graph。

## 開啟
- `lesson.html`：本週教學 HTML 簡報（11 張）
- `workflow.html`：loop / graph 圖解與反思
- `index.html`：原有 RiskLab 互動簡報
- `library.html`：Wiki 文章庫

## 重新生成
```bash
python scripts/build.py
python scripts/build_lesson.py
python scripts/check_lesson.py
```

## 部署
將所有檔案放在 GitHub Repository 根目錄，上傳後 Pages 使用 main/(root)。假設專案路徑為 risklab-site，教學簡報網址為 https://你的帳號.github.io/risklab-site/lesson.html。注意必須真的上傳此新版檔案，網址才會存在。
