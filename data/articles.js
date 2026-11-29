/* AUTO-GENERATED from wiki/concepts/*.md — do not edit directly. Run python scripts/build.py */
window.RISK_ARTICLES = [
  {
    "slug": "ai-governance",
    "title": "金融業使用 AI，為什麼需要治理？",
    "category": "科技風險",
    "level": "入門",
    "minutes": 6,
    "summary": "從資料品質、人工監督到例外處理，理解 AI 落地時的風險管理。",
    "icon": "✳",
    "accent": "purple",
    "takeaway": "AI 治理的核心不只是模型準不準，而是整個使用流程是否可管理、可追溯、可問責。",
    "questions": [
      "為什麼即使模型準確率高，仍可能需要人工覆核？",
      "如何替 AI 系統設計事故回報方式？"
    ],
    "sources": [
      {
        "label": "National Institute of Standards and Technology｜AI RMF Core",
        "url": "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
      }
    ],
    "related": [
      "risk-matrix",
      "insurance-basics",
      "operational-risk"
    ],
    "sections": [
      {
        "heading": "治理不等於只做模型測試",
        "paragraphs": [
          "當 AI 被放進銀行客服、內部作業或風險分析流程，除了模型輸出品質，還需要考慮資料保護、使用範圍、人工監督與事故應對。"
        ]
      },
      {
        "heading": "情境例子",
        "paragraphs": [
          "假設銀行導入 AI 來摘要客戶來信：若內容出錯，除了檢查模型，也要安排人工覆核、紀錄修改流程、限制敏感資料接觸與建立錯誤回報管道。"
        ]
      },
      {
        "heading": "可以從四個問題開始",
        "bullets": [
          "誰對 AI 的用途與結果負責？",
          "資料來源與授權是否清楚？",
          "高風險輸出是否有人可介入？",
          "發生錯誤時能否追蹤與停止使用？"
        ]
      },
      {
        "heading": "限制與提醒",
        "paragraphs": [
          "治理要求會隨場景、法域與時間而改變。此頁為入門介紹，實際法遵要求應查核最新主管機關規範。"
        ]
      }
    ]
  },
  {
    "slug": "basel-credit-risk",
    "title": "信用風險入門：PD、LGD、EAD 是什麼？",
    "category": "銀行風險",
    "level": "進階",
    "minutes": 7,
    "summary": "用一個簡單貸款案例理解三個常見的銀行信用風險指標。",
    "icon": "◎",
    "accent": "amber",
    "takeaway": "PD、LGD、EAD 分別描述違約可能性、違約後損失比例與違約時暴險金額。",
    "questions": [
      "PD 很低就代表損失一定小嗎？",
      "為什麼 EAD 未必等於最初核准額度？"
    ],
    "sources": [
      {
        "label": "Basel Committee on Banking Supervision (BIS)｜Credit risk: internal ratings based approach",
        "url": "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/cri/30"
      }
    ],
    "related": [
      "risk-matrix",
      "insurance-basics"
    ],
    "sections": [
      {
        "heading": "三個關鍵指標",
        "bullets": [
          "PD（Probability of Default）：在指定期間內發生違約的機率。",
          "LGD（Loss Given Default）：違約後的損失占暴險比例。",
          "EAD（Exposure at Default）：違約發生時的預估暴險金額。"
        ]
      },
      {
        "heading": "簡化計算例子",
        "paragraphs": [
          "假設某筆貸款的 PD 為 2%、LGD 為 40%、EAD 為新臺幣 100 萬元。在非常簡化的示例下，預期損失約為 0.02 × 0.40 × 1,000,000＝8,000 元。這不是銀行實際監理資本需求的完整算法。"
        ]
      },
      {
        "heading": "為什麼需要這些指標？",
        "paragraphs": [
          "銀行透過這些概念理解授信組合的風險，但實務上會受到模型假設、資料品質、監理方法及經濟環境影響。"
        ]
      },
      {
        "heading": "限制與提醒",
        "paragraphs": [
          "預期損失不等於一定會發生的實際損失；監理資本計算與 IFRS 9 減損估計也不宜混為一談。"
        ]
      }
    ]
  },
  {
    "slug": "insurance-basics",
    "title": "保險怎麼分散風險？從共同分攤開始",
    "category": "保險知識",
    "level": "入門",
    "minutes": 6,
    "summary": "了解保費、危險共同體與理賠，掌握保險最基本的運作思路。",
    "icon": "◈",
    "accent": "blue",
    "takeaway": "保險不是讓事故消失，而是透過契約與風險分攤降低個別損失的不確定性。",
    "questions": [
      "為什麼保險不能消除事故發生的可能性？",
      "選擇保險時只看保費是否足夠？"
    ],
    "sources": [
      {
        "label": "Insurance Information Institute｜Insurance 101",
        "url": "https://www.iii.org/article/insurance-101"
      }
    ],
    "related": [
      "risk-matrix",
      "basel-credit-risk"
    ],
    "sections": [
      {
        "heading": "核心概念",
        "paragraphs": [
          "保險以契約約定保障範圍。許多投保人支付保費，保險人依約對符合條件的事故提供給付，形成風險分攤的機制。"
        ]
      },
      {
        "heading": "情境例子",
        "paragraphs": [
          "假設校園社團要舉辦戶外活動，籌備團隊會評估公共意外責任、參加者傷害等不同風險。不同保險商品的承保事故與除外責任並不相同，應依實際需求確認。"
        ]
      },
      {
        "heading": "讀懂保單的四件事",
        "bullets": [
          "保障事故：什麼情況下才可能理賠？",
          "保險金額：最高可能給付多少？",
          "自負額：理賠前需自行承擔多少？",
          "除外責任：哪些情況不在保障內？"
        ]
      },
      {
        "heading": "限制與提醒",
        "paragraphs": [
          "此頁僅供一般教育，不構成特定商品或法律建議；實際權利義務仍以契約及適用法令為準。"
        ]
      }
    ]
  },
  {
    "slug": "operational-risk",
    "title": "作業風險：流程、人員與系統出錯時怎麼辦？",
    "category": "企業風險",
    "level": "入門",
    "minutes": 6,
    "summary": "認識作業風險的四大來源，並以校園活動報到流程設計風險控管。",
    "icon": "▤",
    "accent": "blue",
    "takeaway": "作業風險不只來自個人失誤，也可能源於流程、系統和外部事件；改善方法須與原因相對應。",
    "questions": [
      "活動報到資料遺失，是流程風險還是系統風險？",
      "若備用報到機制失效，籌備團隊還能採取哪些措施？"
    ],
    "sources": [
      {
        "label": "Basel Committee on Banking Supervision (BIS)｜Operational Risk / ORR10",
        "url": "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10"
      }
    ],
    "related": [
      "risk-matrix",
      "ai-governance"
    ],
    "sections": [
      {
        "heading": "核心概念",
        "paragraphs": [
          "在銀行監理架構中，作業風險（Operational Risk）是指因內部流程、人員、系統不完備或失效，以及外部事件而產生損失的風險。此定義包含法律風險，但不包括策略及聲譽風險。",
          "這個分類方式也可以作為理解一般組織日常作業問題的入門工具，但校園活動並不因此直接適用銀行監理的資本規範。"
        ]
      },
      {
        "heading": "風險的四個來源",
        "bullets": [
          "流程：缺少明確的報到核對程序，導致報到名單重複或遺漏。",
          "人員：工作人員未受訓或交接不清，造成現場指引錯誤。",
          "系統：線上報名表或核對裝置異常，無法即時確認報名資格。",
          "外部事件：突發停電或交通中斷，使活動運作受阻。"
        ]
      },
      {
        "heading": "情境例子",
        "paragraphs": [
          "以下為教學用假設情境：某大學舉辦跨校營隊，報到時網路突然中斷，工作人員無法存取報名資料，現場出現排隊與核對延遲。",
          "事前可準備經適當保護的離線名單、安排備援負責人，並用紙本核對表紀錄已報到者；事件發生後再檢視資料保存與流程設計是否需要改善。"
        ]
      },
      {
        "heading": "管理與改善",
        "bullets": [
          "識別風險：列出關鍵流程、負責人、系統依賴與可能的外部中斷。",
          "評估風險：以風險矩陣討論發生可能性與影響程度，優先處理重要問題。",
          "設置控制：安排權限管理、雙人覆核、備用設備、備援程序與工作人員訓練。",
          "事後改善：紀錄異常原因、實際影響與修正措施，避免同類問題重複發生。"
        ]
      },
      {
        "heading": "限制與提醒",
        "paragraphs": [
          "作業風險分類可能同時涉及多個來源，例如系統故障也可能與操作訓練不足有關；不應只選一個標籤就停止調查。",
          "以上校園案例僅用於說明風險管理思路，不代表實際事件統計、特定機構經驗或保證能消除所有風險。"
        ]
      }
    ]
  },
  {
    "slug": "risk-matrix",
    "title": "風險矩陣：如何決定先處理哪件事？",
    "category": "企業風險",
    "level": "入門",
    "minutes": 5,
    "summary": "以發生可能性和衝擊程度，理解企業如何替風險排定優先順序。",
    "icon": "▦",
    "accent": "mint",
    "takeaway": "風險矩陣是一種溝通與排序工具，不代表能精準計算損失。",
    "questions": [
      "發生可能性與影響程度有何不同？",
      "如果兩項風險得到相同分數，你會如何決定優先順序？"
    ],
    "sources": [
      {
        "label": "International Organization for Standardization｜ISO 31000:2018",
        "url": "https://www.iso.org/standard/31000"
      }
    ],
    "related": [
      "insurance-basics",
      "basel-credit-risk",
      "operational-risk"
    ],
    "sections": [
      {
        "heading": "核心概念",
        "paragraphs": [
          "風險矩陣（Risk Matrix）將事件的「發生可能性」與「影響程度」放在兩個軸上，幫助團隊討論優先處理順序。不同組織可使用三階或五階量表，但分級準則應事先定義。"
        ]
      },
      {
        "heading": "情境例子",
        "paragraphs": [
          "校園活動籌備時，「突發大雨」可能性為中、影響為高；「海報印錯字」可能性為中、影響為低。兩者都需要處理，但通常前者應獲得更多備援資源。"
        ]
      },
      {
        "heading": "使用步驟",
        "bullets": [
          "列出需要評估的事件。",
          "為可能性與衝擊建立一致的分級準則。",
          "評估並標示位置，討論現有控制措施。",
          "依優先順序指定負責人與改善方案。"
        ]
      },
      {
        "heading": "限制與提醒",
        "paragraphs": [
          "顏色與分數不能取代專業判斷。低機率但高衝擊事件也可能需要專門的應變計畫。"
        ]
      }
    ]
  }
];
