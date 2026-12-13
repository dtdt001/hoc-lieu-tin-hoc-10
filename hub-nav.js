(()=> {
  const page=location.pathname.split('/').pop()||'index.html';
  const student=!!window.hubTeacher;const management=!student&&['index.html','teacher.html','library-admin.html'].includes(page);
  const nav=document.createElement('nav');
  nav.id='hubNavigation';
  nav.setAttribute('aria-label','Điều hướng Informatics Hub');
  const style=document.createElement('style');
  style.textContent='#hubNavigation{position:fixed;top:0;left:0;right:0;z-index:999;display:flex;align-items:center;gap:6px;overflow-x:auto;white-space:nowrap;background:#fff;border-bottom:1px solid #dce3ec;padding:9px 14px;font:600 14px/1.4 "Segoe UI",Arial,sans-serif;color:#202c3c;box-shadow:0 2px 5px #00000008;box-sizing:border-box}#hubNavigation a{display:inline-flex;align-items:center;flex:none;text-decoration:none;color:#43556b;padding:9px 12px;border-radius:6px;min-height:36px;box-sizing:border-box}#hubNavigation a:hover{background:#edf3fb}#hubNavigation a[aria-current=page]{color:#fff;background:#2255a4}#hubNavigation a:focus-visible{outline:2px solid #2255a4;outline-offset:2px}#hubNavigation .hub-name{flex:none;color:#2255a4;font-weight:750;padding:0 10px 0 2px;border-right:1px solid #dce3ec;margin-right:5px}@media(max-width:600px){#hubNavigation{padding:6px 8px;gap:3px}#hubNavigation a{padding:8px;font-size:13px}#hubNavigation .hub-name{display:none}}';
  document.head.append(style);style.textContent+='body{padding-top:60px!important}#hubNavigation.hub-management{gap:8px}#hubNavigation a[data-hub-target="library-admin.html#form"]{border:1px solid #2255a4}#classes,#assign,#results,#form,#items{scroll-margin-top:80px}';
  const name=document.createElement('span');name.className='hub-name';name.textContent='Informatics Hub';nav.append(name);
  const links=student?[['Kho học liệu','index.html'],['Bài 24','Hoc_lieu_Bai24.html'],['Bài 25','Hoc_lieu_Bai25.html']]:[['Kho học liệu','index.html'],['Quản lý lớp','teacher.html#classes'],['Giao học liệu','teacher.html#assign'],['Kết quả học tập','teacher.html#results'],['Quản lý học liệu','library-admin.html#items'],['+ Thêm học liệu','library-admin.html#form']];
  for(const [label,path] of links){const a=document.createElement('a');a.textContent=label;a.href=window.hubLink?window.hubLink(path):path;a.dataset.hubTarget=path;nav.append(a);}
  if(page==='resource.html'){const current=document.createElement('a');current.textContent='Học liệu đang mở';current.href=location.href;current.setAttribute('aria-current','page');nav.append(current);}
  document.body.prepend(nav);
  function active(){const hash=location.hash;let target=page;if(page==='teacher.html')target=page+(hash==='#classes'?'#classes':hash==='#results'?'#results':'#assign');if(page==='library-admin.html')target=page+(hash==='#form'?'#form':'#items');for(const a of nav.querySelectorAll('[data-hub-target]')){if(a.dataset.hubTarget===target)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}}
  active();window.addEventListener('hashchange',active);
  if(management){nav.classList.add('hub-management');const auth=document.getElementById('auth');if(auth){auth.style.cssText='margin-left:auto;flex:none;padding:8px 12px;min-height:36px;font-size:14px';nav.append(auth);}const header=document.querySelector('header');if(header)header.hidden=true;}
  
  // Keep the existing page-specific buttons (login, download, fullscreen).
  // Only replace duplicate top-level navigation links.
  const header=document.querySelector('header');
  if(header){for(const a of header.querySelectorAll('a[href]')){const url=new URL(a.href,location.href);if(url.origin===location.origin&&links.some(([,p])=>new URL(p,location.href).pathname===url.pathname)&&!a.hasAttribute('download'))a.hidden=true;}}
})();