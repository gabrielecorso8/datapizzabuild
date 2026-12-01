(() => {
  const root=document.querySelector('#scenari');
  const cases=[
    {name:'Minuto Zero',sector:'Cultura · eventi',type:'Web app',intent:'Azienda pilota',mark:'01',problem:'Durante un ascolto collettivo, chi entra a metà fatica a ritrovare il punto della scaletta.',demo:'Una scaletta sincronizzata consultabile da telefono, con il brano in corso sempre visibile.',limit:'Da verificare su una rete affollata e con telefoni che entrano a evento iniziato.',placement:'Organizzatore di ascolti collettivi',collab:'Sviluppatore con esperienza di sincronizzazione tra dispositivi',metric:'Chi entra a metà trova il brano corrente entro 10 secondi.'},
    {name:'Officina Aperta',sector:'Artigianato · produzione',type:'Automazione',intent:'Contributo tecnico',mark:'02',problem:'Foto, misure e note di una commessa arrivano da canali diversi e si perdono nei passaggi.',demo:'Una scheda di commessa che raccoglie allegati e segnala le informazioni mancanti.',limit:'Usa dati di esempio: va provata senza esporre foto o dati dei clienti.',placement:'Responsabile delle commesse di una piccola falegnameria',collab:'Persona esperta di import da gestionali e archivi locali',metric:'Su cinque commesse simulate, il laboratorio individua i campi mancanti senza recuperare le chat.'},
    {name:'CartaViva',sector:'Educazione · divulgazione',type:'Esperienza interattiva',intent:'Licenza o acquisto',mark:'03',problem:'Una mappa e una linea del tempo separate rendono difficile seguire gli eventi di uno stesso periodo.',demo:'Una lezione esplorabile su mappa con tappe, domande e fonti.',limit:'Il facsimile non dimostra risultati didattici; contenuti e diritti vanno verificati prima di una licenza.',placement:'Docente che prepara una lezione di storia',collab:'Autrice di materiali didattici o curatore museale',metric:'In una prova guidata, il docente seleziona tre tappe coerenti e trova le relative fonti.'}
  ];
  root.innerHTML=`<div class="shell scenario-wrap">
    <div class="scenario-head"><span class="eyebrow">Laboratorio · Facsimili</span><h1>Una scheda, due prospettive.</h1><p>Scegli un prodotto. Presentalo come autore, poi cambia ruolo e prova a trovargli un settore o una competenza. Tutto resta su questo dispositivo.</p></div>
    <div class="scenario-picker" role="group" aria-label="Scegli un progetto dimostrativo"></div>
    <article class="scenario-card"><span class="eyebrow" id="caseMeta"></span><h2 id="caseName"></h2><p id="caseProblem"></p><dl class="case-facts"><div><dt>Cosa si potrebbe provare</dt><dd id="caseDemo"></dd></div><div><dt>Limite da verificare</dt><dd id="caseLimit"></dd></div></dl></article>
    <div class="scenario-switch" role="group" aria-label="Scegli la prospettiva"><button type="button" class="btn" id="authorMode">Come utente</button><button type="button" class="btn" id="curatorMode">Come team Datapizza</button></div>
    <div class="scenario-work">
      <section id="authorView" class="panel"><span class="eyebrow">01 / Presenta</span><h3>Che cosa cerchi, adesso?</h3><form id="caseAuthor" class="contact-form"><label>Intenzione<select name="intent"><option>Azienda pilota</option><option>Contributo tecnico</option><option>Licenza o acquisto</option><option>Opportunità di lavoro</option></select></label><label>La scelta che vuoi spiegare<textarea name="note" required maxlength="400" placeholder="Es. Ho fatto una schermata unica perché si usa durante un evento."></textarea></label><button class="btn btn-primary">Salva la scheda di prova</button></form></section>
      <section id="curatorView" class="panel" hidden><span class="eyebrow">02 / Accompagna</span><h3>Chi farebbe avanzare la prova?</h3><p>Parti dal problema e scegli una strada. I suggerimenti sono illustrativi e modificabili.</p><form id="caseCurator" class="contact-form"><label>Tipo di introduzione<select name="path"><option value="placement">Placement nel settore</option><option value="collab">Collaborazione tra autori</option></select></label><label>Chi coinvolgere<input name="target" required maxlength="160"></label><label>Che cosa verificare<textarea name="metric" required maxlength="420"></textarea></label><button class="btn btn-primary">Salva il piano di prova</button></form></section>
      <aside class="panel scenario-result"><span class="eyebrow">Il risultato</span><h3>Dal link al prossimo passo.</h3><p id="caseAuthorResult"></p><p id="caseCuratorResult"></p><button class="btn btn-ghost" id="caseDownload" type="button" hidden>Scarica il piano</button><p class="case-note">Simulazione privata. Nessuna scheda pubblicata e nessun invito inviato: nella proposta reale, un’introduzione partirebbe dopo il consenso dell’autore.</p><p role="status" id="caseStatus"></p></aside>
    </div><div class="hero-actions"><a class="btn btn-ghost" href="#studio">Torna ai progetti reali</a><a class="btn btn-ghost" href="#proposta">Leggi la proposta</a></div>
  </div>`;
  const by=id=>root.querySelector('#'+id), author=by('caseAuthor'), curator=by('caseCurator'), key='datapizza-products:scenarios:v1';
  let index=0,mode='author',saved={};
  try {saved=JSON.parse(localStorage.getItem(key)||'{}')||{}} catch {}
  const current=()=>cases[index], data=()=>saved[current().mark]||{};
  function save(content,message) {
    saved[current().mark]={...data(),...content};
    try {localStorage.setItem(key,JSON.stringify(saved))} catch {message+=' Disponibile fino alla chiusura della pagina.'}
    result();by('caseStatus').textContent=message;
  }
  function result() {
    const d=data();
    by('caseAuthorResult').textContent=d.author?'Scheda di prova · '+d.author.intent+' — '+d.author.note:'Scheda di prova · ancora da compilare.';
    by('caseCuratorResult').textContent=d.plan?'Piano di prova · '+d.plan.target+' — '+d.plan.metric:'Piano di prova · ancora da preparare.';
    by('caseDownload').hidden=!d.plan;
  }
  function selectMode(next) {
    mode=next;
    by('authorMode').setAttribute('aria-pressed',String(mode==='author'));
    by('curatorMode').setAttribute('aria-pressed',String(mode==='curator'));
    by('authorView').hidden=mode!=='author';by('curatorView').hidden=mode!=='curator';
  }
  function suggest() {
    const c=current(),collab=curator.elements.path.value==='collab';
    curator.elements.target.value=collab?c.collab:c.placement;
    curator.elements.metric.value=collab?'Concordare un contributo piccolo e verificabile. Caso da cui partire: '+c.demo:c.metric;
  }
  const buttons=cases.map((c,i)=>{
    const b=document.createElement('button');b.type='button';b.className='scenario-option';
    const meta=document.createElement('small');meta.textContent=c.mark+' / '+c.sector;
    const name=document.createElement('strong');name.textContent=c.name;b.append(meta,name);
    b.onclick=()=>{index=i;populate()};root.querySelector('.scenario-picker').append(b);return b;
  });
  function populate() {
    const c=current(),d=data();
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    for (const [id,label] of Object.entries({caseName:c.name,caseMeta:'Facsimile · '+c.type+' · '+c.sector,caseProblem:c.problem,caseDemo:c.demo,caseLimit:c.limit}))by(id).textContent=label;
    author.elements.intent.value=d.author?.intent||c.intent;author.elements.note.value=d.author?.note||'';
    curator.elements.path.value=d.plan?.path||'placement';suggest();
    if(d.plan){curator.elements.target.value=d.plan.target;curator.elements.metric.value=d.plan.metric}
    by('caseStatus').textContent='';result();
  }
  by('authorMode').onclick=()=>selectMode('author');by('curatorMode').onclick=()=>selectMode('curator');
  curator.elements.path.onchange=suggest;
  author.elements.note.oninput=()=>author.elements.note.setCustomValidity('');
  author.onsubmit=e=>{
    e.preventDefault();const f=new FormData(author),note=f.get('note').trim();
    if(!note){author.elements.note.setCustomValidity('Descrivi una scelta concreta.');author.elements.note.reportValidity();return}
    save({author:{intent:f.get('intent'),note}},'Scheda di prova salvata. Puoi cambiare prospettiva.');
  };
  for (const n of ['target','metric'])curator.elements[n].oninput=()=>curator.elements[n].setCustomValidity('');
  curator.onsubmit=e=>{
    e.preventDefault();const f=new FormData(curator),target=f.get('target').trim(),metric=f.get('metric').trim();
    if(!target||!metric){const field=curator.elements[!target?'target':'metric'];field.setCustomValidity('Compila questo campo.');field.reportValidity();return}
    save({plan:{path:f.get('path'),target,metric}},'Piano salvato. Puoi scaricarlo.');
  };
  by('caseDownload').onclick=()=>{
    const c=current(),d=data();if(!d.plan)return;
    const text=['DATAPIZZA PRODUCTS · FACSIMILE',c.name+' / '+c.sector,'Problema: '+c.problem,'Limite: '+c.limit,...(d.author?['Intenzione: '+d.author.intent,'Scelta: '+d.author.note]:[]),'Percorso: '+(d.plan.path==='placement'?'Placement nel settore':'Collaborazione tra autori'),'Persona o competenza: '+d.plan.target,'Prova: '+d.plan.metric,'Una proposta di lavoro: nessun incontro è stato organizzato.'].join('\n\n');
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='products-facsimile-'+c.mark+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
  };
  selectMode('author');populate();
})();