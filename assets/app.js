(function () {
  'use strict';
  const articles = window.RISK_ARTICLES || [];
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function home(){
    const cards = document.getElementById('cards'); if(!cards) return;
    const chips = document.getElementById('chips');
    const search = document.getElementById('search');
    let active = '全部';
    [...new Set(articles.map(a => a.category))].forEach(category=>{
      const b=document.createElement('button'); b.className='chip'; b.dataset.category=category; b.textContent=category; chips.appendChild(b);
    });
    function draw(){
      const q=search.value.trim().toLocaleLowerCase();
      const found=articles.filter(a=>(active==='全部'||a.category===active)&&[a.title,a.summary,a.category,a.level].join(' ').toLocaleLowerCase().includes(q));
      cards.innerHTML=found.map(a=>`<a class="articlecard" href="article.html?slug=${encodeURIComponent(a.slug)}"><div class="cardicon ${escapeHTML(a.accent)}">${escapeHTML(a.icon)}</div><div class="cardmeta"><span>${escapeHTML(a.category)}</span><span>·</span><span>${escapeHTML(a.level)}</span><span>·</span><span>${Number(a.minutes)} 分鐘</span></div><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.summary)}</p><div class="cardend"><span>閱讀文章</span><span>↗</span></div></a>`).join('');
      document.getElementById('empty').hidden=found.length!==0;
      document.getElementById('visibleCount').textContent=found.length;
    }
    chips.addEventListener('click',e=>{
      const b=e.target.closest('button[data-category]'); if(!b)return;
      active=b.dataset.category; chips.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b));draw();
    });
    search.addEventListener('input',draw);
    document.getElementById('topicCount').textContent=articles.length;
    draw();
  }
  function article(){
    const root=document.getElementById('articleMain'); if(!root)return;
    const slug=new URLSearchParams(location.search).get('slug');
    const a=articles.find(item=>item.slug===slug);
    if(!a){root.innerHTML='<a class="backlink" href="library.html">← 返回文章列表</a><h1>找不到這篇文章</h1><p>請從知識庫選擇其他主題。</p>';return;}
    document.title=`${a.title}｜RiskLab`;
    const related=(a.related||[]).map(id=>articles.find(item=>item.slug===id)).filter(Boolean);
    const relatedHtml=related.length?`<section class="readsection"><h2>相關概念</h2><ul>${related.map(r=>`<li><a href="article.html?slug=${encodeURIComponent(r.slug)}">${escapeHTML(r.title)}</a></li>`).join('')}</ul></section>`:'';
    const sec=a.sections.map(s=>`<section class="readsection"><h2>${escapeHTML(s.heading)}</h2>${(s.paragraphs||[]).map(p=>`<p>${escapeHTML(p)}</p>`).join('')}${s.bullets?`<ul>${s.bullets.map(b=>`<li>${escapeHTML(b)}</li>`).join('')}</ul>`:''}</section>`).join('');
    root.innerHTML=`<a class="backlink" href="library.html#explore">← 返回知識庫</a><div class="articlehead"><div class="eyebrow">${escapeHTML(a.category)} · ${escapeHTML(a.level)} · ${Number(a.minutes)} 分鐘閱讀</div><h1>${escapeHTML(a.title)}</h1><p>${escapeHTML(a.summary)}</p></div><div class="readlayout"><article class="readbody"><div class="takeaway"><span>ONE THING TO REMEMBER</span><p>${escapeHTML(a.takeaway)}</p></div>${sec}${relatedHtml}<section class="readsection questionbox"><h2>想一想</h2><ol>${a.questions.map(q=>`<li>${escapeHTML(q)}</li>`).join('')}</ol></section><section class="readsection sourcelist"><h2>參考資料</h2><ul>${a.sources.map(s=>`<li><a href="${encodeURI(s.url)}" rel="noopener noreferrer" target="_blank">${escapeHTML(s.label)} ↗</a></li>`).join('')}</ul><p class="disclaimer">本文為學習用途；特定數字和規範請以最新原始資料為準。</p></section><a class="btn outline" href="library.html#explore">探索其他文章 ↗</a></article><aside class="sidebar"><div class="sidecard"><span class="overline">STUDY NOTE</span><h3>學習時，試著問：</h3><p>這個概念在真實生活中，可能會遇到什麼情境？</p><div class="sidebottom">RiskLab / Learning Notes</div></div></aside></div>`;
  }
  home();article();
})();
