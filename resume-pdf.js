/* The published HTML is the canonical source; no duplicate CV content. */
(() => {
  'use strict';
  const text = el => (el?.textContent || '').replace(/\s+/g, ' ').trim();
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const required = (root, selector) => {
    const el = root.querySelector(selector);
    if (!el) throw new Error('Dados do currículo ausentes: ' + selector);
    return el;
  };
  const months = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  function monthIndex(value) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value || '')) throw new Error('Data inválida');
    const [year, month] = value.split('-').map(Number);
    return year * 12 + month - 1;
  }
  function dateLabel(value) {
    const n = monthIndex(value);
    return months[n % 12] + '/' + Math.floor(n / 12);
  }
  function experienceYears(dates, now = new Date()) {
    const end = now.getFullYear() * 12 + now.getMonth();
    const ranges = dates.map(d => [monthIndex(d.dataset.inicio), Math.min(end, d.dataset.fim ? monthIndex(d.dataset.fim) : end)])
      .filter(([a,b]) => a <= b).sort((a,b) => a[0]-b[0]);
    let total = 0, last = -Infinity;
    for (const [a,b] of ranges) {
      total += Math.max(0,b-Math.max(a,last));
      last = Math.max(last,b);
    }
    return Math.floor(total / 12);
  }
  function collect(root = document) {
    const hero = required(root,'#inicio');
    const about = required(root,'#sobre');
    const fields = new Map(all(about,'h4').map(h => [text(h), all(h.parentElement,'p').map(text)]));
    const dates = all(root,'#experiencia [data-inicio]');
    if (!dates.length) throw new Error('Experiências ausentes');
    const years = experienceYears(dates);
    const updateYears = s => s.replace(/mais de \d+ anos de experiência/gi, m => m.replace(/\d+/,String(years)));
    const bio = all(about,'h3').find(h => text(h) === 'Quem sou eu');
    const experiences = dates.map(d => {
      const card = d.parentElement.parentElement.parentElement;
      return {
        start: monthIndex(d.dataset.inicio),
        title: text(required(card,'h3')),
        company: text(required(card,'h4')),
        period: dateLabel(d.dataset.inicio) + ' – ' + (d.dataset.fim ? dateLabel(d.dataset.fim) : 'Atual'),
        description: text(required(card,'p')),
        bullets: all(card,'li').map(text),
        technologies: all(card,'p').slice(1).map(text).join(' ')
      };
    }).sort((a,b)=>b.start-a.start);
    const skills = all(root,'#habilidades article').map(a => ({title:text(required(a,'h3')), items:all(a,'li').map(text)}));
    const languages = all(root,'#habilidades h3').find(h=>text(h)==='Idiomas');
    const projects = all(root,'#projetos article').filter(a=>a.dataset.showOnResume!=='false').map(a=>({
      title:text(required(a,'h3')), paragraphs:all(a,'p').map(text), url:required(a,'a[href]').href
    }));
    const education = all(root,'#formacao article').map(a=>({title:text(required(a,'h3')), details:all(a,'p').map(text)}));
    const name = text(required(hero,'h1'));
    const title = text(required(hero,'h1 + p'));
    const linkedin = required(hero,'a[href*="linkedin.com"]').href;
    const site = required(root,'link[rel="canonical"]').href;
    return {name,title,years,location:fields.get('Localização')?.join(' '),email:fields.get('Email')?.[0],
      phone:fields.get('Telefone')?.[0],availability:fields.get('Modalidade de trabalho')||[],
      linkedin,site,summary:all(bio?.parentElement || hero,'p').slice(0,2).map(p=>updateYears(text(p))).join(' '),
      experiences,skills,projects,education,languages:languages?all(languages.parentElement,'p').map(text):[]};
  }

  function render(data, JsPDF) {
    const doc = new JsPDF({unit:'mm',format:'a4',compress:true});
    const margin = 16, width = 178, bottom = 279;
    let y = 16;
    const navy = [25,48,76], ink = [37,45,56], muted = [84,98,115], mint = [186,228,210], teal = [35,111,98];
    function style(size,bold=false,color=ink) {
      doc.setFont('helvetica',bold?'bold':'normal');
      doc.setFontSize(size); doc.setTextColor(...color);
    }
    function ensure(height) {
      if (y+height>bottom) {doc.addPage();doc.setFillColor(...navy);doc.rect(0,0,210,15,'F');doc.setFillColor(...mint);doc.rect(0,15,210,1,'F');style(11,true,[255,255,255]);doc.text(data.name,margin,9.5);style(8,false,[255,255,255]);doc.text(data.title,194,9.5,{align:'right'});y=22;}
    }
    function lines(value,size=10,bold=false) {
      style(size,bold); return doc.splitTextToSize(value,width);
    }
    function paragraph(value,{size=10,bold=false,color=ink,after=1.5,url}={}) {
      if(!value)return;
      const wrapped=lines(value,size,bold), step=size*0.43;
      for(const line of wrapped) {
        ensure(step);style(size,bold,color);
        doc.text(line,margin,y+step*0.78);
        if(url)doc.link(margin,y,Math.min(width,doc.getTextWidth(line)),step,{url});
        y+=step;
      }
      y+=after;
    }
    function heading(value) {
      ensure(18);y+=2;
      doc.setFillColor(...teal);doc.rect(margin,y,.9,5,'F');
      style(11,true,navy);doc.text(value.toUpperCase(),margin+3,y+4);y+=6;
      doc.setDrawColor(190,203,219);doc.setLineWidth(0.25);
      doc.line(margin,y,margin+width,y);y+=2;
    }
    function entry(title,subtitle,description) {
      ensure(18);
      paragraph(title,{size:11,bold:true,color:navy,after:0.5});
      paragraph(subtitle,{size:9.5,bold:true,color:teal,after:1});
      paragraph(description,{after:1.3});
    }
    doc.setFillColor(...navy);doc.rect(0,0,210,34,'F');doc.setFillColor(...mint);doc.rect(0,34,210,1.5,'F');y=7;
    paragraph(data.name,{size:23,bold:true,color:[255,255,255],after:1.5});
    paragraph(data.title,{size:12,bold:true,color:mint,after:2});
    paragraph([data.location,data.phone,data.email].filter(Boolean).join(' | '),{size:9,color:[255,255,255],after:0.5});y=39;
    style(9,false,navy);
    const links=[data.linkedin,data.site].filter(Boolean);
    const linkWidth=links.reduce((sum,url)=>sum+doc.getTextWidth(url),0)+6;
    if(linkWidth<=width){
      let x=margin;
      for(const url of links){const tw=doc.getTextWidth(url);doc.text(url,x,y+3);doc.link(x,y,tw,4,{url});x+=tw+6;}
      y+=5;
    }else for(const url of links)paragraph(url,{size:9,color:navy,url,after:.5});
    heading('Resumo profissional');paragraph(data.summary);
    heading('Habilidades técnicas');
    for(const skill of data.skills) {ensure(lines(skill.items.join(', '),9.5).length*4.085+8);paragraph(skill.title,{size:9.5,bold:true,color:navy,after:.3});paragraph(skill.items.join(', '),{size:9.5,after:.8});}
    heading('Experiência profissional');
    for(const exp of data.experiences) {
      const count = exp === data.experiences[0] ? 4 : 2;
      const chosen=exp.bullets.slice(0,count);const leader=exp.bullets.find(b=>/liderança|mentoria/i.test(b));if(leader&&!chosen.includes(leader))chosen.push(leader);
      const height=lines(exp.title,11,true).length*4.73+lines(exp.company+' | '+exp.period,9.5,true).length*4.085+lines(exp.description).length*4.3+chosen.reduce((sum,b)=>sum+lines('• '+b,9.5).length*4.085+.7,0)+(exp.technologies?lines(exp.technologies,9).length*3.87+2:0)+6;
      const before=doc.getNumberOfPages();
      ensure(Math.min(height+12,257));
      if(doc.getNumberOfPages()!==before)heading('Experiência profissional – continuação');
      entry(exp.title,exp.company+' | '+exp.period,exp.description);
      for(const bullet of chosen)paragraph('• '+bullet,{size:9.5,after:0.4});
      paragraph(exp.technologies,{size:9,color:muted,after:1});y+=1.3;if(y<bottom){doc.setDrawColor(222,229,232);doc.setLineWidth(.18);doc.line(margin,y-1,194,y-1);}
    }
    if(data.projects.length) {
      heading('Projetos & produtos digitais');
      for(const project of data.projects) {
        entry(project.title,project.paragraphs[0],project.paragraphs.slice(1,2).join(' '));
        paragraph(project.url,{size:9,color:navy,url:project.url,after:2});
      }
    }
    if(data.education.length) {
      heading('Formação acadêmica');
      for(const e of data.education) entry(e.title,e.details.join(' | '),'');
    }
    if(data.languages.length||data.availability.length){
      const extra=[data.languages.join(' | '),data.availability.join(' | ')].filter(Boolean);
      const extraHeight=extra.reduce((sum,value)=>sum+lines(value).length*4.3+1,0);
      ensure(12+extraHeight);
      heading('Informações adicionais');
      for(const value of extra)paragraph(value,{after:1});
    }
    const pages=doc.getNumberOfPages();
    for(let i=1;i<=pages;i++){
      doc.setPage(i);style(8,false,muted);
      doc.setDrawColor(201,214,220);doc.setLineWidth(.25);doc.line(margin,284,194,284);doc.text(data.site.replace(/^https?:\/\//,'').replace(/\/$/,''),margin,289);doc.text(i+' / '+pages,194,289,{align:'right'});
    }
    doc.setProperties({title:data.name+' - Currículo',author:data.name,subject:data.title});
    return doc;
  }

  let library;
  function loadLibrary() {
    if(window.jspdf?.jsPDF)return Promise.resolve(window.jspdf.jsPDF);
    if(!library)library=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='https://cdn.jsdelivr.net/npm/jspdf@3.0.3/dist/jspdf.umd.min.js';
      script.onload=()=>window.jspdf?.jsPDF?resolve(window.jspdf.jsPDF):reject(new Error('Biblioteca indisponível'));
      script.onerror=()=>reject(new Error('Falha ao carregar biblioteca PDF'));
      document.head.appendChild(script);
    }).catch(error=>{library=null;throw error;});
    return library;
  }
  const buttons=all(document,'[data-resume-download]');
  const status=document.createElement('div');
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  Object.assign(status.style,{position:'fixed',bottom:'16px',right:'16px',maxWidth:'calc(100% - 32px)',zIndex:'100',padding:'12px 16px',borderRadius:'8px',background:'#19304c',color:'#fff',display:'none'});
  document.body.appendChild(status);
  let busy=false,timer;
  function message(value){clearTimeout(timer);status.textContent=value;status.style.display=value?'block':'none';}
  async function download(event){
    event.preventDefault();
    if(busy)return;
    busy=true;buttons.forEach(b=>b.setAttribute('aria-disabled','true'));
    message('Gerando currículo...');
    try {
      const data=collect();
      const PDF=await loadLibrary();
      render(data,PDF).save('Diego-Sousa-Curriculo.pdf');
      message('Currículo gerado.');
    } catch(error){
      console.error('Currículo:',error);
      message('Não foi possível gerar o currículo. Tente novamente.');
    } finally {
      busy=false;buttons.forEach(b=>b.removeAttribute('aria-disabled'));
      timer=setTimeout(()=>message(''),6000);
    }
  }
  buttons.forEach(b=>b.addEventListener('click',download));
  const years=experienceYears(all(document,'#experiencia [data-inicio]'));
  for(const p of all(document,'#inicio p, #sobre p')){
    if(/mais de \d+ anos de experiência/i.test(text(p)))p.textContent=text(p).replace(/(mais de )\d+( anos de experiência)/gi,'$1'+years+'$2');
  }
  // Export only the pure data and layout functions for regression tests.
  window.resumePdf={collect,render,experienceYears};
})();
