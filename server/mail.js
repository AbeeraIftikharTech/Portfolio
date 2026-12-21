import nodemailer from 'nodemailer';
const clean=s=>String(s??'').replace(/[\r\n]+/g,' ').trim();
// Sends contact-form messages to your Gmail using an app password.
export function makeMailer(env=process.env,override){
  const user=clean(env.GMAIL_USER),pass=String(env.GMAIL_APP_PASSWORD||'').replace(/\s+/g,''),to=clean(env.MAIL_TO)||user;
  if(!override&&(!user||!pass))return{enabled:false};
  const t=override||nodemailer.createTransport({service:'gmail',auth:{user,pass}});
  return{enabled:true,to,reply:({to:dest,subject,text})=>t.sendMail({from:`"Abeera Iftikhar" <${user}>`,to:clean(dest),replyTo:user,subject:clean(subject),text}),send:({name,email,subject,message})=>t.sendMail({
    from:`"Portfolio contact" <${user}>`,to,
    replyTo:`"${clean(name).replace(/"/g,'')}" <${clean(email)}>`,
    subject:`[Portfolio] ${clean(subject)}`,
    text:`New message from your portfolio website\n\nName: ${clean(name)}\nEmail: ${clean(email)}\nSubject: ${clean(subject)}\n\n${message}\n`})};
}
