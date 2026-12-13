const p=new URLSearchParams(location.search);
if(p.has('assignment')){import('./assignment-cloud.js?v=2');}
else if(!p.has('teacher')){
 const bar=document.createElement('section');bar.style.cssText='padding:10px 16px;background:#eef2ff;color:#23346a;font:16px system-ui';
 bar.append(document.createTextNode('Tự học: tiến độ lưu trên trình duyệt. Để gửi kết quả cho giáo viên, '));
 const a=document.createElement('a');a.href='join.html';a.textContent='nhập mã tham gia';bar.append(a,document.createTextNode('.'));document.body.prepend(bar);
}
