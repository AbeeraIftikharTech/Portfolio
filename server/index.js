import express from 'express';import fs from 'fs';import path from 'path';import crypto from 'crypto';import {fileURLToPath} from 'url';
import defaults from '../src/content.default.js';
import {makeMailer} from './mail.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
try{for(const l of fs.readFileSync(path.join(root,'.env'),'utf8').split(/\r?\n/)){const m=l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);if(m&&!l.trim().startsWith('#')&&!(m[1] in process.env))process.env[m[1]]=m[2].replace(/^["']|["']$/g,'')}}catch{}
const mailer=makeMailer();
console.log(mailer.enabled?`Contact form emails go to ${mailer.to}`:'Email not configured (see README): contact messages are saved to the admin inbox instead.');
const dataDir=process.env.DATA_DIR||path.join(root,'data'),upDir=path.join(dataDir,'uploads');
fs.mkdirSync(upDir,{recursive:true});
const cf=path.join(dataDir,'content.json'),mf=path.join(dataDir,'messages.json');
const rd=(f,d)=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch{return d}};
const wr=(f,v)=>fs.writeFileSync(f,JSON.stringify(v,null,2));
if(!fs.existsSync(cf))wr(cf,defaults);
{const s=rd(cf,{});if((s._v||0)<2){ // one-time upgrade of older saved content
const keep=Object.fromEntries(Object.entries(s.contact||{}).filter(([,v])=>v));
s.contact={...defaults.contact,...keep};
s.projects=(s.projects||defaults.projects).map(p=>({category:(defaults.projects.find(d=>d.title===p.title)||{}).category||'HR',github:'',docUrl:'',results:'',screenshots:[],...p}));
s._v=2;wr(cf,s)}}
const PASS=process.env.ADMIN_PASSWORD||'admin123';
if(!process.env.ADMIN_PASSWORD)console.warn('WARNING: using the default admin password "admin123". Set ADMIN_PASSWORD before going live.');
const SECRET=process.env.SECRET||crypto.createHash('sha256').update('secret:'+PASS).digest('hex');
const sig=x=>crypto.createHmac('sha256',SECRET).update(String(x)).digest('hex');
const mk=()=>{const exp=Date.now()+12*36e5;return exp+'.'+sig(exp)};
const ok=t=>{const[a,b]=String(t||'').split('.');return!!b&&Number(a)>Date.now()&&b.length===64&&crypto.timingSafeEqual(Buffer.from(sig(a)),Buffer.from(b))};
const auth=(q,r,n)=>ok((q.headers.authorization||'').replace('Bearer ',''))?n():r.status(401).json({error:'Unauthorized'});
const h=s=>crypto.createHash('sha256').update(String(s)).digest();
const app=express();app.set('trust proxy',1);app.use(express.json({limit:'8mb'}));
app.get('/api/content',(q,r)=>r.json({...defaults,...rd(cf,{})}));
app.post('/api/login',(q,r)=>{if(crypto.timingSafeEqual(h(q.body?.password),h(PASS)))return r.json({token:mk()});setTimeout(()=>r.status(401).json({error:'Wrong password'}),600)});
app.put('/api/content',auth,(q,r)=>{if(!q.body||typeof q.body!=='object'||Array.isArray(q.body))return r.status(400).json({error:'Invalid content'});wr(cf,q.body);r.json({ok:true})});
app.post('/api/upload',auth,(q,r)=>{const{name='',data=''}=q.body||{},ext=path.extname(name).toLowerCase();
if(!['.jpg','.jpeg','.png','.webp','.gif'].includes(ext))return r.status(400).json({error:'Use a JPG, PNG, WEBP or GIF image'});
const buf=Buffer.from(data,'base64');if(!buf.length||buf.length>5e6)return r.status(400).json({error:'Image must be under 5 MB'});
const f=crypto.randomBytes(8).toString('hex')+ext;fs.writeFileSync(path.join(upDir,f),buf);r.json({url:'/uploads/'+f})});
const hits=new Map();
app.post('/api/contact',async(q,r)=>{const ip=q.ip,n=(hits.get(ip)||0)+1;hits.set(ip,n);setTimeout(()=>hits.delete(ip),36e5);
if(n>10)return r.status(429).json({error:'Too many messages. Try later.'});
const{name,email,subject,message}=q.body||{},s=(v,m)=>typeof v==='string'&&v.trim().length>0&&v.length<=m;
if(!s(name,120)||!s(subject,200)||!s(message,5000)||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email||'')||message.trim().length<10)return r.status(400).json({error:'Please complete all fields.'});
if(mailer.enabled){try{await mailer.send({name:name.trim(),email:email.trim(),subject:subject.trim(),message:message.trim()});return r.json({ok:true})}catch(err){console.error('Email failed:',err.message);return r.status(502).json({error:'Email could not be sent.'})}}
try{const m=rd(mf,[]);m.unshift({id:crypto.randomBytes(6).toString('hex'),date:new Date().toISOString(),name:name.trim(),email:email.trim(),subject:subject.trim(),message:message.trim()});wr(mf,m.slice(0,1000));r.json({ok:true})}catch(err){console.error('Could not save message:',err.message);r.status(500).json({error:'Could not save the message.'})}});
app.get('/api/messages',auth,(q,r)=>r.json(rd(mf,[])));
app.delete('/api/messages/:id',auth,(q,r)=>{wr(mf,rd(mf,[]).filter(m=>m.id!==q.params.id));r.json({ok:true})});
app.use('/uploads',express.static(upDir,{maxAge:'7d'}));
app.use('/admin',express.static(path.join(root,'public/admin')));
if(fs.existsSync(path.join(root,'dist')))app.use(express.static(path.join(root,'dist')));
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Server running: site http://localhost:${port}  admin http://localhost:${port}/admin`));
