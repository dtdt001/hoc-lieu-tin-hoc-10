(()=> {
  const page=location.pathname.split('/').pop()||'index.html';
  const student=!!window.hubTeacher;
  const nav=document.createElement('nav');
  nav.id='hubNavigation';
  nav.setAttribute('aria-label','Điều hướng Informatics Hub');
  const style=document.createElement('style');
  style.textContent='#hubNavigation{position:sticky;top:0;z-index:90;display:flex;align-items:center;gap:6px;overflow-x:auto;white-space:nowrap;background:#fff;border-bottom:1px solid #dce3ec;padding:9px 14px;font:600 14px/1.4 "Segoe UI",Arial,sans-serif;color:#202c3c;box-shadow:0 2px 5px #00000008;box-sizing:border-box}#hubNavigation a{display:inline-flex;align-items:center;flex:none;text-decoration:none;color:#43556b;padding:9px 12px;border-radius:6px;min-height:36px;box-sizing:border-box}#hubNavigation a:hover{background:#edf3fb}#hubNavigation a[aria-current=page]{color:#fff;background:#2255a4}#hubNavigation a:focus-visible{outline:2px solid #2255a4;outline-offset:2px}#hubNavigation .hub-name{flex:none;color:#2255a4;font-weight:750;padding:0 10px 0 2px;border-right:1px solid #dce3ec;margin-right:5px}@media(max-width:600px){#hubNavigation{padding:6px 8px;gap:3px}#hubNavigation a{padding:8px;font-size:13px}#hubNavigation .hub-name{display:none}}';
  document.head.append(style);
  const name=document.createElement('span');name.className='hub-name';name.textContent='Informatics Hub';nav.append(name);
  const links=[['Kho học liệu','index.html'],['Bài 24','Hoc_lieu_Bai24.html'],['Bài 25','Hoc_lieu_Bai25.html']];
  if(!student)links.push(['Giao bài / Kết quả','teacher.html'],['Quản lý học liệu','library-admin.html'],['+ Thêm học liệu','library-admin.html#form']);
  for(const [label,path] of links){const a=document.createElement('a');a.textContent=label;a.href=window.hubLink?window.hubLink(path):path;if(path===page)a.setAttribute('aria-current','page');nav.append(a);}
  if(page==='resource.html'){const current=document.createElement('a');current.textContent='Học liệu đang mở';current.href=location.href;current.setAttribute('aria-current','page');nav.append(current);}
  document.body.prepend(nav);
  // Keep the existing page-specific buttons (login, download, fullscreen).
  // Only replace duplicate top-level navigation links.
  const header=document.querySelector('header');
  if(header){for(const a of header.querySelectorAll('a[href]')){const url=new URL(a.href,location.href);if(url.origin===location.origin&&links.some(([,p])=>new URL(p,location.href).pathname===url.pathname)&&!a.hasAttribute('download'))a.hidden=true;}}
})();