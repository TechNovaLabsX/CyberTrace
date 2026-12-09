'use strict';
(() => {
 const e=id=>document.getElementById(id), records=[], limit=16*1024*1024;
 const button=e('tool').querySelector('button');
 async function add(file,note,mask){
  if(records.length>=30)throw new Error('Journal is full. Download it before reloading.');
  if(file.size>limit)throw new Error('Choose a file no larger than 16 MiB.');
  if(!crypto.subtle)throw new Error('Open this tool on localhost or HTTPS for hashing.');
  const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
  const sha256=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
  return {timestamp:new Date().toISOString(),filename:mask?null:file.name.slice(0,256),size:file.size,sha256,note};
 }
 let busy=false;
 async function run(file,note,mask){
  if(busy)return;
  busy=true;button.disabled=e('sample').disabled=true;
  try{
   const row=await add(file,note,mask);records.push(row);
   const li=document.createElement('li');
   li.textContent=row.note+' • '+(row.filename||'Filename omitted')+' • '+row.size+' bytes • SHA-256 '+row.sha256;
   e('result').prepend(li);e('status').textContent='Added one record.';e('export').disabled=false;
  }catch(error){e('status').textContent=error.message;}finally{busy=false;button.disabled=e('sample').disabled=false;}
 }
 e('sample').addEventListener('click',()=>void run(new File(['abc'],'fictional.txt'),'Fictional sample',true));
 e('tool').addEventListener('submit',event=>{
  event.preventDefault();const file=e('file').files[0],note=e('note').value.trim();
  if(!file||!note){e('status').textContent='Select a file and provide a handling note.';return;}
  void run(file,note,e('mask').checked);
 });
 e('export').addEventListener('click',()=>{
  const object=URL.createObjectURL(new Blob([JSON.stringify({format:'CyberTrace journal v1',records},null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=object;a.download='cybertrace-journal.json';a.click();setTimeout(()=>URL.revokeObjectURL(object),1000);
  e('status').textContent='Journal download started. It includes your handling notes.';
 });
})();
