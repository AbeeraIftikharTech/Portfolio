// Storage: Upstash Redis (REST) when configured (works on Vercel), otherwise local files.
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const U=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL,K=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN;
export const remote=!!(U&&K);
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const dataDir=process.env.DATA_DIR||path.join(root,'data');
const TYPES={'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif'};
const cmd=async a=>{const r=await fetch(U,{method:'POST',headers:{Authorization:'Bearer '+K,'Content-Type':'application/json'},body:JSON.stringify(a)});const j=await r.json();if(j.error)throw new Error(j.error);return j.result};
const needStore=()=>{if(!remote&&process.env.VERCEL)throw new Error('Storage is not connected. Add an Upstash Redis database to this Vercel project and redeploy (see README).')};
const file=k=>path.join(dataDir,k+'.json');
export async function getJSON(k,d){if(remote){const v=await cmd(['GET',k]);return v==null?d:JSON.parse(v)}try{return JSON.parse(fs.readFileSync(file(k),'utf8'))}catch{return d}}
export async function setJSON(k,v){needStore();if(remote)return void await cmd(['SET',k,JSON.stringify(v)]);fs.mkdirSync(dataDir,{recursive:true});fs.writeFileSync(file(k),JSON.stringify(v,null,2))}
export async function setBlob(id,type,buf){needStore();if(remote)return void await cmd(['SET','up:'+id,JSON.stringify({t:type,d:buf.toString('base64')})]);const d=path.join(dataDir,'uploads');fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,id),buf)}
export async function getBlob(id){if(remote){const v=await cmd(['GET','up:'+id]);if(!v)return null;const{t,d}=JSON.parse(v);return{type:t,buf:Buffer.from(d,'base64')}}
try{return{type:TYPES[path.extname(id)]||'application/octet-stream',buf:fs.readFileSync(path.join(dataDir,'uploads',id))}}catch{return null}}
