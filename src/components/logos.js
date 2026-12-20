import {siJira,siTrello,siPython,siGithub,siGoogle} from 'simple-icons';
const si=i=>`<svg viewBox="0 0 24 24" role="img" aria-label="${i.title}"><path fill="#${i.hex}" d="${i.path}"/></svg>`;
const B=x=>`<svg viewBox="0 0 56 56" aria-hidden="true">${x}</svg>`;
const q=s=>String(s??'').replace(/[&<>"]/g,'');
const L={
excel:B('<rect x="4" y="4" width="48" height="48" rx="10" fill="#1D6F42"/><path d="M18 17l20 22M38 17L18 39" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'),
powerbi:B('<rect x="9" y="26" width="10" height="22" rx="3" fill="#F2C811"/><rect x="23" y="14" width="10" height="34" rx="3" fill="#E8A91A"/><rect x="37" y="6" width="10" height="42" rx="3" fill="#C98A0B"/>'),
orangehrm:B('<circle cx="28" cy="28" r="24" fill="#F58220"/><text x="28" y="35" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" font-family="Manrope,sans-serif">HR</text>'),
canva:B('<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="28" cy="28" r="24" fill="url(#cg)"/><path d="M36 21a10 10 0 1 0 0 14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'),
sql:B('<g fill="none" stroke="#1A3D63" stroke-width="3"><ellipse cx="28" cy="14" rx="18" ry="7"/><path d="M10 14v28c0 4 8 7 18 7s18-3 18-7V14"/><path d="M10 28c0 4 8 7 18 7s18-3 18-7"/></g>'),
googleworkspace:si(siGoogle),jira:si(siJira),trello:si(siTrello),python:si(siPython),github:si(siGithub)};
export default t=>t.logo?`<img src="${q(t.logo)}" alt="">`:(L[String(t.icon||'').toLowerCase()]||B(`<circle cx="28" cy="28" r="24" fill="#1A3D63"/><text x="28" y="35" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" font-family="Manrope,sans-serif">${q(String(t.name||'?').slice(0,2).toUpperCase())}</text>`));
