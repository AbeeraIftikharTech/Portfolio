// Local / Node-host runner. On Vercel, api/index.js is used instead.
import express from 'express';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
import app,{mailer,usingDefaultPassword} from './app.js';
import {remote,dataDir} from './store.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
app.use('/admin',express.static(path.join(root,'public/admin')));
if(fs.existsSync(path.join(root,'dist')))app.use(express.static(path.join(root,'dist')));
console.log(remote?'Storage: Upstash Redis (cloud)':'Storage: local files in '+dataDir);
console.log(mailer.enabled?`Email enabled: replies from the admin panel are sent from ${mailer.to}`:'Email sending not set up: messages are saved in the admin inbox; use "Open in Gmail" to reply (see README to enable sending).');
if(usingDefaultPassword)console.warn('WARNING: using the default admin password "admin123". Set ADMIN_PASSWORD before going live.');
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Server running: site http://localhost:${port}  admin http://localhost:${port}/admin`));
