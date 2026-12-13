import {doc,getDoc,setDoc,onSnapshot,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
const clean=(v,max)=>String(v??'').trim().slice(0,max);
let stop=null,dialog=null,resolvePending=null;
export function clearTeacherProfile(){if(stop)stop();stop=null;if(dialog){dialog.close();dialog.remove();dialog=null;}if(resolvePending){resolvePending(null);resolvePending=null;}document.getElementById('hubTeacherProfile')?.remove();}
export async function setupTeacherProfile(auth,db,user){
 clearTeacherProfile();
 const ref=doc(db,'teachers',user.uid,'profile','main');
 const snapshot=await getDoc(ref);
 if(auth.currentUser?.uid!==user.uid)return null;
 let profile=snapshot.data()||{};
 const valid=p=>typeof p.fullName==='string'&&p.fullName.trim().length>0;
 const button=document.createElement('button');button.id='hubTeacherProfile';button.type='button';button.style.cssText='flex:none;width:auto;min-height:36px;padding:8px 12px;border:1px solid #c6d4e6;border-radius:7px;background:white;color:#2255a4;font:600 14px Segoe UI,Arial,sans-serif;margin:0;white-space:nowrap';
 const nav=document.getElementById('hubNavigation');const authButton=document.getElementById('auth');if(nav)nav.insertBefore(button,authButton?.parentElement===nav?authButton:null);
 const update=()=>{button.textContent=valid(profile)?profile.fullName+' · Hồ sơ':'Hồ sơ giáo viên';};
 update();
 function edit(required=false){if(dialog)return Promise.resolve(null);return new Promise(resolve=>{
  resolvePending=resolve;
  dialog=document.createElement('dialog');dialog.style.cssText='width:min(500px,calc(100% - 32px));max-height:85vh;overflow:auto;border:1px solid #dce3ec;border-radius:12px;padding:24px;background:white;color:#202c3c;font:16px/1.5 Segoe UI,Arial,sans-serif;box-shadow:0 10px 40px #0002;box-sizing:border-box';
  const form=document.createElement('form');form.innerHTML='<h2 style="margin:0 0 8px">Hồ sơ giáo viên</h2><p>Nhập thông tin để cá nhân hóa không gian dạy học. Hồ sơ chỉ hiển thị trong tài khoản của bạn.</p><label for="tpName">Họ và tên *</label><input id="tpName" required maxlength="120" autocomplete="name"><label for="tpSchool">Trường / đơn vị công tác</label><input id="tpSchool" maxlength="160" autocomplete="organization"><label for="tpSubject">Môn giảng dạy</label><input id="tpSubject" maxlength="80"><label for="tpTitle">Cách xưng hô</label><select id="tpTitle"><option value="">Không chọn</option><option>Thầy</option><option>Cô</option></select><label for="tpEmail">Email đăng nhập Google</label><input id="tpEmail" readonly><p id="tpError" role="alert" style="color:#a32828"></p><button type="submit" class="primary" style="background:#2255a4;color:white;border:0;padding:11px 16px;border-radius:7px;cursor:pointer">Lưu thông tin</button> <button type="button" id="tpCancel">Hủy</button>';
  for(const el of form.querySelectorAll('input,select'))el.style.cssText='display:block;width:100%;box-sizing:border-box;margin:5px 0 12px;padding:10px;border:1px solid #c6d4e6;border-radius:7px;font:inherit';
  for(const el of form.querySelectorAll('label'))el.style.cssText='font-weight:600;display:block;font-size:14px';
  const $=id=>form.querySelector('#'+id);
  $('tpName').value=profile.fullName||user.displayName||'';$('tpSchool').value=profile.school||'';$('tpSubject').value=profile.subject||'Tin học';$('tpTitle').value=profile.title||'';$('tpEmail').value=user.email||'';
  $('tpCancel').hidden=required;
  const finish=value=>{const d=dialog;dialog=null;resolvePending=null;if(d){d.close();d.remove();}resolve(value);};
  $('tpCancel').onclick=()=>finish(null);dialog.addEventListener('cancel',e=>{e.preventDefault();if(!required)finish(null);});
  form.onsubmit=async e=>{e.preventDefault();const p={fullName:clean($('tpName').value,120),school:clean($('tpSchool').value,160),subject:clean($('tpSubject').value,80),title:$('tpTitle').value,updatedAt:serverTimestamp()};if(!p.fullName){$('tpError').textContent='Vui lòng nhập họ và tên.';return;}const save=form.querySelector('[type=submit]');save.disabled=true;try{if(auth.currentUser?.uid!==user.uid)throw Error('Phiên đăng nhập đã thay đổi');await setDoc(ref,p);if(auth.currentUser?.uid!==user.uid||!dialog)return;profile=p;update();finish(p);}catch(err){$('tpError').textContent='Không lưu được hồ sơ: '+(err.code||err.message);}finally{save.disabled=false;}};
  dialog.append(form);document.body.append(dialog);dialog.showModal();
 });}
 button.onclick=()=>edit(false);
 stop=onSnapshot(ref,s=>{if(auth.currentUser?.uid!==user.uid)return;profile=s.data()||{};update();},()=>{});
 if(!valid(profile)){const p=await edit(true);if(!p)return null;}
 return profile;
}
export async function ensureTeacherAccount(auth,db,user){
 const ref=doc(db,'teachers',user.uid);
 const snap=await getDoc(ref);
 if(auth.currentUser?.uid!==user.uid)return false;
 if(snap.exists())return snap.data().active===true;
 if(!confirm('Đăng ký không gian giáo viên bằng tài khoản Google này? Bạn chỉ được quản lý lớp, kết quả và học liệu của chính mình.'))return false;
 try{await setDoc(ref,{active:true,createdAt:serverTimestamp()});}
 catch(err){const current=await getDoc(ref);if(current.data()?.active!==true)throw err;}
 return auth.currentUser?.uid===user.uid;
}
