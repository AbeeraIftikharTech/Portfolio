const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export default h=>`<div class="herowrap"><header class="w hero" id="home">
<div class="hcopy">
<p class="eyebrow">${e(h.eyebrow)}</p>
<h1>${e(h.title)} <em>${e(h.highlight)}</em></h1>
<p class="cycle">${e(h.cycleLabel)} <span class="word" id="word">${e((h.words||[])[0]||'')}</span></p>
<p class="lead">${e(h.lead)}</p>
<div class="row"><a class="btn p" href="#projects">Explore My Work</a><a class="btn" href="#contact">Let’s Connect</a></div>
</div>
<div class="hart" data-px=".1"><div class="hcard">
<figure class="himg"><img src="${e(h.image)}" alt="Acrylic display on a desk showing an HR team structure with onboarding and performance cards"></figure>
<a class="badge" href="#projects" aria-label="See my work"><svg viewBox="0 0 120 120"><defs><path id="cp" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><circle cx="60" cy="60" r="58" fill="#0A1931"/><g class="spin"><text font-size="10" font-weight="700" letter-spacing="2" fill="#B3CFE5" font-family="Manrope,sans-serif"><textPath href="#cp">HR · PEOPLE · OPERATIONS · TALENT ·</textPath></text></g><circle cx="60" cy="60" r="24" fill="#B3CFE5"/><text x="60" y="68" text-anchor="middle" font-size="22" fill="#0A1931">↗</text></svg></a>
</div></div>
<div class="meta"><span>Abeera Iftikhar</span><span>HR & People Operations Professional</span><span>Scroll ↓</span></div>
</header></div>`;
