// Local XLSX reader for ordinary Excel roster files. No upload or CDN.
export async function readRosterXlsx(file){
 if(file.size>5*1024*1024)throw Error('Tệp Excel tối đa 5 MB.');
 const bytes=new Uint8Array(await file.arrayBuffer()),dv=new DataView(bytes.buffer);
 let end=-1;for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(dv.getUint32(i,true)===0x06054b50){end=i;break;}
 if(end<0)throw Error('Tệp XLSX không hợp lệ.');
 const entries=new Map(),count=dv.getUint16(end+10,true);let p=dv.getUint32(end+16,true);
 if(count>5000)throw Error('Tệp có quá nhiều thành phần.');
 for(let i=0;i<count;i++){if(dv.getUint32(p,true)!==0x02014b50)throw Error('Cấu trúc Excel không hợp lệ.');const method=dv.getUint16(p+10,true),size=dv.getUint32(p+20,true),raw=dv.getUint32(p+24,true),n=dv.getUint16(p+28,true),e=dv.getUint16(p+30,true),c=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true),name=new TextDecoder().decode(bytes.subarray(p+46,p+46+n));entries.set(name,{method,size,raw,off});p+=46+n+e+c;}
 async function xml(name){const x=entries.get(name);if(!x)throw Error('Thiếu thành phần Excel: '+name);if(x.raw>12*1024*1024)throw Error('Trang Excel quá lớn.');if(dv.getUint32(x.off,true)!==0x04034b50)throw Error('Thành phần Excel lỗi.');const start=x.off+30+dv.getUint16(x.off+26,true)+dv.getUint16(x.off+28,true);let data=bytes.slice(start,start+x.size);if(x.method===8){const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let chunks=[],total=0;while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>12*1024*1024){await reader.cancel();throw Error('Trang Excel quá lớn.');}chunks.push(value);}data=new Uint8Array(await new Blob(chunks).arrayBuffer());}else if(x.method!==0)throw Error('Kiểu nén Excel không được hỗ trợ.');const doc=new DOMParser().parseFromString(new TextDecoder().decode(data),'application/xml');if(doc.querySelector('parsererror'))throw Error('XML Excel không hợp lệ.');return doc;}
 const tags=(node,name)=>Array.from(node.getElementsByTagNameNS('*',name));
 const book=await xml('xl/workbook.xml'),sheets=tags(book,'sheet'),rels=await xml('xl/_rels/workbook.xml.rels');if(!sheets.length)throw Error('Không có trang tính.');
 const shared=entries.has('xl/sharedStrings.xml')?tags(await xml('xl/sharedStrings.xml'),'si').map(si=>tags(si,'t').map(t=>t.textContent).join('')):[];
 const sheet=sheets[0],rid=sheet.getAttribute('r:id')||sheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id'),rel=tags(rels,'Relationship').find(x=>x.getAttribute('Id')===rid);if(!rel||rel.getAttribute('TargetMode')==='External')throw Error('Không tìm được trang tính đầu tiên.');
 const target=rel.getAttribute('Target'),path=target.startsWith('/')?target.slice(1):'xl/'+target.replace(/^\.\//,'');const doc=await xml(path);
 const rows=tags(doc,'row').map(row=>{const map={};for(const cell of tags(row,'c')){const col=(cell.getAttribute('r')||'').match(/^[A-Z]+/)?.[0];if(!col)continue;const type=cell.getAttribute('t'),v=tags(cell,'v')[0]?.textContent||'';map[col]=type==='s'?shared[Number(v)]||'':type==='inlineStr'?tags(cell,'t').map(t=>t.textContent).join(''):v;}return map;});
 const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase().replace(/[^a-z0-9]/g,'');
 let sttCol='A',nameCols=['B'],from=0,found=false;
 for(let i=0;i<Math.min(rows.length,30);i++){const pairs=Object.entries(rows[i]),st=pairs.find(([,v])=>['stt','sothutu','tt'].includes(norm(v))),full=pairs.find(([,v])=>['hovaten','hoten','tenhocsinh','hovatenhocsinh'].includes(norm(v))),last=pairs.find(([,v])=>['ho','hovadem','hodem'].includes(norm(v))),first=pairs.find(([,v])=>norm(v)==='ten');if(st&&(full||(last&&first))){sttCol=st[0];nameCols=full?[full[0]]:[last[0],first[0]];from=i+1;found=true;break;}}
 const out=[];for(const row of rows.slice(from)){const n=String(row[sttCol]||'').trim(),name=nameCols.map(c=>row[c]||'').join(' ').trim().replace(/[\r\n\t]+/g,' ');if(/^\d+$/.test(n)&&name)out.push(n+'\t'+name);}
 if(!out.length)throw Error('Không tìm thấy STT và họ tên trong trang tính đầu tiên.');return {text:out.join('\n'),sheet:sheet.getAttribute('name'),count:out.length,found};
}
