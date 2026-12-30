// Gera index.html a partir de template.html + dados.json.
// Uso: node build.js   (precisa do pacote "playwright")
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
(async()=>{
  const dir=__dirname;
  const dados=JSON.parse(fs.readFileSync(path.join(dir,'dados.json'),'utf8'));
  const tpl=fs.readFileSync(path.join(dir,'template.html'),'utf8');
  const tmp=path.join(dir,'.tmp-build.html');
  fs.writeFileSync(tmp,tpl.replace('/*DADOS*/null',JSON.stringify(dados).replace(/</g,'\\u003c')));
  const b=await chromium.launch();const p=await b.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+tmp);
  if(errs.length)throw new Error(errs.join('; '));
  fs.writeFileSync(path.join(dir,'index.html'),'<!DOCTYPE html>\n'+await p.evaluate(()=>document.documentElement.outerHTML));
  await b.close();fs.unlinkSync(tmp);
  console.log('index.html gerado');
})();
