(function () {
  'use strict';
  const categoryNames={standard:'Standard',reasoning:'Reasoning',diagram:'Diagram'};
  const providerNames={groq:'Groq',cloudflare:'Cloudflare Workers AI',gemini:'Gemini Flash',openrouter:'OpenRouter'};
  const quotaNames={rpm:'Requests / minute',rpd:'Requests / day',tpm:'Tokens / minute',tpd:'Tokens / day',neurons:'Neurons / day'};
  const keyOf=model=>model.provider+':'+model.model;
  let active=null;

  function el(tag,text,className) {
    const node=document.createElement(tag);
    if(text!==undefined)node.textContent=text;
    if(className)node.className=className;
    return node;
  }
  function button(text,run) {
    const node=el('button',text);
    node.type='button';
    node.addEventListener('click',run);
    return node;
  }
  function label(title,control) {
    const node=el('label',title);
    control.setAttribute('aria-label',title);
    node.append(control);
    return node;
  }
  function select(entries,value) {
    const node=el('select');
    for(const [id,text] of entries) {
      const option=el('option',text);
      option.value=id;
      node.append(option);
    }
    node.value=value;
    return node;
  }
  function field(type,value,options={}) {
    const node=el('input');
    node.type=type;
    Object.assign(node,options);
    if(type==='checkbox')node.checked=value===true;
    else node.value=value??'';
    return node;
  }
  function panel(title) {
    const node=el('section',undefined,'mora-januda-section');
    node.append(el('h3',title));
    return node;
  }
  function stillCurrent(s) {
    return active===s&&s.host.isConnected&&getUserId()===s.owner&&
      (!window.MoraAdminSecurity||window.MoraAdminSecurity.canAccess());
  }
  async function perform(s,fn) {
    if(s.pending||!stillCurrent(s))return false;
    s.pending=true;
    s.status.textContent='Working…';
    s.host.setAttribute('aria-busy','true');
    try {
      await fn();
      if(stillCurrent(s))s.status.textContent='';
      return stillCurrent(s);
    }catch(error){
      if(stillCurrent(s)){
        s.status.textContent=error.message||'Could not load Januda Ayya settings.';
        const loopback=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
        if(loopback&&['JANUDA_API_MISSING','JANUDA_ADMIN_POLICY_MISSING'].includes(error.code)){
          const preview=el('a','Open the local Admin preview');
          preview.href='http://127.0.0.1:4279/januda-preview?view=admin';
          preview.target='_blank';
          preview.rel='noopener noreferrer';
          s.status.append(' To try settings with synthetic data, ',preview,'.');
        }
      }
      return false;
    }finally{
      s.pending=false;
      if(stillCurrent(s))s.host.removeAttribute('aria-busy');
    }
  }
  async function load(s) {
    if(await perform(s,async()=>{
      s.snapshot=await fetchJanudaProxy({op:'admin_read'});
    }))draw(s);
  }
  async function save(s,change) {
    if(s.pending||!stillCurrent(s))return;
    const settings=structuredClone(s.snapshot.settings);
    change(settings);
    if(await perform(s,async()=>{
      const result=await fetchJanudaProxy({op:'admin_save',revision:s.snapshot.revision,settings});
      s.snapshot={...s.snapshot,...result};
    })){
      draw(s);
      s.status.textContent='Saved. New tutoring requests use these settings.';
    }
  }
  function providerStatus(s,model) {
    if(model.archived)return 'Archived';
    if(!model.enabled)return 'Disabled';
    return s.snapshot.accounts[model.provider]?'Enabled':'Free account unavailable';
  }
  function modelList(s) {
    const section=panel('Models');
    const head=el('div',undefined,'mora-januda-card-head');
    const heading=section.querySelector('h3');
    if(heading)head.append(heading);
    const addBtn=button('Add model',()=>{s.editing={};draw(s);s.content.querySelector('.mora-januda-model-form input[type=text]')?.focus();});
    addBtn.className='mora-januda-soft-btn';
    head.append(addBtn);
    section.append(head);
    if(!s.snapshot.settings.models.length)section.append(el('p','No models configured.'));
    const listWrap=el('div',undefined,'mora-januda-model-list');
    for(const model of s.snapshot.settings.models) {
      const row=el('div',undefined,'mora-januda-model');
      const names=el('div',undefined,'mora-januda-model-meta');
      const titleLine=el('div',undefined,'mora-januda-model-title');
      titleLine.append(el('span',providerNames[model.provider],'mora-januda-provider-pill'),el('strong',model.model));
      names.append(titleLine,el('div',providerStatus(s,model)));
      const used=s.snapshot.usage.find(u=>u.provider===model.provider&&u.model===model.model);
      const quota=model.limits.rpd;
      const requests=used?.requests||0, tokens=used?.tokens||0, failures=used?.failures||0;
      const remaining=quota===null?'': ' · '+Math.max(0,quota-requests).toLocaleString()+' requests left';
      names.append(el('div',requests.toLocaleString()+' requests · '+tokens.toLocaleString()+' tokens · '+failures.toLocaleString()+' failures'+remaining));
      const actions=el('div',undefined,'mora-januda-actions');
      actions.append(button('Edit',()=>{s.editing=model;draw(s);s.content.querySelector('.mora-januda-model-form input[type=text]')?.focus();}));
      if(model.enabled)actions.append(button('Disable',()=>save(s,settings=>{
        settings.models.find(item=>keyOf(item)===keyOf(model)).enabled=false;
      })));
      if(!model.archived)actions.append(button('Archive',()=>save(s,settings=>{
        Object.assign(settings.models.find(item=>keyOf(item)===keyOf(model)),{enabled:false,archived:true});
        for(const category of Object.keys(categoryNames))settings.routes[category]=settings.routes[category].filter(key=>key!==keyOf(model));
      })));
      row.append(names,actions);
      listWrap.append(row);
    }
    if(s.snapshot.settings.models.length)section.append(listWrap);
    return section;
  }
  function modelForm(s) {
    const model=s.editing;
    const section=panel(model.model?'Edit model':'Add model');
    section.classList.add('mora-januda-model-card');
    const form=el('form',undefined,'mora-januda-model-form mora-januda-fields');
    const provider=select(Object.entries(providerNames),model.provider||'groq');
    const name=field('text',model.model,{required:true,maxLength:150,spellcheck:false});
    const vision=field('checkbox',model.vision);
    const advanced=field('checkbox',model.advanced);
    const verified=field('checkbox',model.verified);
    const enabled=field('checkbox',model.enabled);
    const archived=field('checkbox',model.archived);
    const unverify=()=>{
      verified.checked=false;
      enabled.checked=false;
    };
    provider.addEventListener('change',unverify);
    name.addEventListener('input',unverify);
    const identity=el('div',undefined,'mora-januda-fields');
    identity.append(label('Provider',provider),label('Model ID',name));
    const flags=el('fieldset',undefined,'mora-januda-route mora-januda-flags');
    flags.append(el('legend','Model settings'),label('Vision support',vision),
      label('Advanced reasoning allowance',advanced),label('Free entitlement verified',verified),
      label('Enabled',enabled),label('Archived',archived));
    form.append(identity,flags);
    const quota=Object.fromEntries(Object.keys(quotaNames).map(key=>[
      key,field('number',model.limits?.[key],{min:1,max:100000000,step:1})
    ]));
    const limits=el('div',undefined,'mora-januda-fields');
    for(const [key,control] of Object.entries(quota))limits.append(label(quotaNames[key],control));
    const inputRate=field('number',model.neuronRates?.[0],{min:1,max:10000000,step:1});
    const outputRate=field('number',model.neuronRates?.[1],{min:1,max:10000000,step:1});
    const rates=[label('Input neurons per million tokens',inputRate),label('Output neurons per million tokens',outputRate)];
    const refreshRates=()=>rates.forEach(row=>row.hidden=provider.value!=='cloudflare');
    provider.addEventListener('change',refreshRates);
    refreshRates();
    limits.append(...rates);
    form.append(limits);
    const cancel=button('Cancel',()=>{s.editing=null;draw(s);});
    const submit=el('button','Save model');submit.type='submit';
    const actions=el('div',undefined,'mora-januda-actions');
    actions.append(submit,cancel);
    form.append(actions);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const next={
        model:name.value.trim(),provider:provider.value,vision:vision.checked,advanced:advanced.checked,
        enabled:enabled.checked&&!archived.checked,verified:verified.checked,archived:archived.checked,
        limits:Object.fromEntries(Object.entries(quota).map(([key,input])=>[key,input.value?input.valueAsNumber:null]))
      };
      if(next.provider==='cloudflare'&&(inputRate.value||outputRate.value))
        next.neuronRates=[inputRate.valueAsNumber,outputRate.valueAsNumber];
      const previousKey=model.model?keyOf(model):null;
      if(keyOf(next)!==previousKey&&s.snapshot.settings.models.some(item=>keyOf(item)===keyOf(next))){
        s.status.textContent='This model already exists. Use Edit in the model list.';
        return;
      }
      s.editing=null;
      save(s,settings=>{
        if(previousKey)settings.models=settings.models.map(item=>keyOf(item)===previousKey?next:item);
        else settings.models.push(next);
        for(const category of Object.keys(categoryNames)){
          const eligible=!next.archived&&(category!=='diagram'||next.vision)&&(category!=='reasoning'||next.advanced);
          settings.routes[category]=settings.routes[category].flatMap(key=>
            key!==previousKey?[key]:eligible?[keyOf(next)]:[]);
        }
      }).then(()=>{if(s.content.contains(form))s.editing=model;});
    });
    section.append(el('p','Fill in the limits that apply to this model. Its route also uses the server account limits.'),form);
    return section;
  }
  function categoryRoutes(s) {
    const section=panel('Category routing');
    section.append(el('p','The first eligible model is tried first. Januda Ayya can try one fallback after a temporary failure.'));
    for(const [category,name] of Object.entries(categoryNames)){
      const group=el('fieldset',undefined,'mora-januda-route');
      group.append(el('legend',name));
      const order=s.snapshot.settings.routes[category];
      if(!order.length)group.append(el('p','No models assigned.'));
      for(const [index,key] of order.entries()){
        const model=s.snapshot.settings.models.find(row=>keyOf(row)===key);
        const row=el('div',undefined,'mora-januda-model');
        row.append(el('span',model.model+' · '+providerStatus(s,model)));
        const actions=el('div',undefined,'mora-januda-actions');
        if(index>0)actions.append(button('Move up',()=>save(s,settings=>{
          const list=settings.routes[category];
          [list[index-1],list[index]]=[list[index],list[index-1]];
        })));
        actions.append(button('Remove',()=>save(s,settings=>settings.routes[category].splice(index,1))));
        row.append(actions);
        group.append(row);
      }
      const available=s.snapshot.settings.models.filter(model=>!model.archived&&!order.includes(keyOf(model))&&
        (category!=='diagram'||model.vision)&&(category!=='reasoning'||model.advanced));
      if(available.length&&order.length<8){
        const options=available.map(model=>[keyOf(model),model.model]);
        const choices=select(options,options[0][0]);
        const add=el('div',undefined,'mora-januda-actions');
        add.append(label('Model to add',choices),button('Add to '+name,()=>save(s,settings=>settings.routes[category].push(choices.value))));
        group.append(add);
      }
      section.append(group);
    }
    return section;
  }
  function allowances(s) {
    const section=panel('Student allowances');
    const form=el('form',undefined,'mora-januda-fields');
    const turns=field('number',s.snapshot.settings.turnsPerDay,{required:true,min:1,max:100});
    const advanced=field('number',s.snapshot.settings.advancedPerDay,{required:true,min:0,max:100});
    const submit=el('button','Save allowances');submit.type='submit';
    form.append(label('Daily turns',turns),label('Daily advanced turns',advanced),submit);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      save(s,settings=>{
        settings.turnsPerDay=turns.valueAsNumber;
        settings.advancedPerDay=advanced.valueAsNumber;
      });
    });
    section.append(form);
    return section;
  }
  function usage(s) {
    const section=panel('Provider capacity');
    const {accounts,usage}=s.snapshot;
    if(!Object.keys(accounts).length)section.append(el('p','No verified free accounts are connected.'));
    for(const [provider,quota] of Object.entries(accounts)){
      const rows=usage.filter(row=>row.provider===provider);
      const totals=Object.fromEntries(['requests','tokens','neurons','failures'].map(key=>[
        key,rows.reduce((sum,row)=>sum+row[key],0)
      ]));
      const metric=(key,total,unit)=>quota[key]===null?total.toLocaleString()+' '+unit:
        total.toLocaleString()+' / '+quota[key].toLocaleString()+' '+unit;
      section.append(el('p',providerNames[provider]+' · '+[
        metric('rpd',totals.requests,'requests'),metric('tpd',totals.tokens,'tokens'),
        ...(quota.neurons===null?[]:[metric('neurons',totals.neurons,'neurons')]),
        totals.failures.toLocaleString()+' failures'
      ].join(' · ')));
    }
    return section;
  }

  function questionOverride(s) {
    const section=panel('Question category');
    section.append(el('p','Look up an existing question by its content identity to review or correct its category.'));
    const form=el('form',undefined,'mora-januda-fields');
    const kind=select([['bundled','Bundled'],['published','Published']],'bundled');
    const moduleKey=field('text','',{required:true});
    const questionId=field('text','',{required:true});
    const result=el('div');result.setAttribute('aria-live','polite');
    const scope=el('div',undefined,'mora-januda-fields');
    const placement=field('text',''),entry=field('text',''),version=field('text','');
    const bucket=select(['pastUnit','pastPaper','targetNormal','targetHard'].map(key=>[key,key]),'pastUnit');
    scope.append(label('Placement ID',placement),label('Entry ID',entry),label('Version ID',version),label('Source',bucket));
    const update=()=>{scope.hidden=kind.value==='bundled';result.replaceChildren();};
    kind.addEventListener('change',update);
    form.addEventListener('input',()=>result.replaceChildren());
    update();
    const submit=el('button','Look up question');submit.type='submit';
    form.append(label('Content',kind),label('Module key',moduleKey),label('Question ID',questionId),scope,submit);
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      const question={kind:kind.value,moduleKey:moduleKey.value.trim(),questionId:questionId.value.trim()};
      if(question.kind==='published')Object.assign(question,{
        placementId:placement.value.trim(),entryId:entry.value.trim(),versionId:version.value.trim(),bucket:bucket.value
      });
      async function inspect(category) {
        let data;
        const answer=await perform(s,async()=>{
          data=await fetchJanudaProxy(category===undefined?{op:'admin_question',question}:{op:'admin_override',question,category});
        });
        if(!answer)return;
        const choice=select([['','Automatic ('+categoryNames[data.automatic]+')'],...Object.entries(categoryNames)],data.override||'');
        result.replaceChildren(el('p','Current category: '+categoryNames[data.category]),
          label('Category override',choice),button('Save category',()=>inspect(choice.value||null)));
      }
      await inspect();
    });
    section.append(form,result);
    return section;
  }
  function draw(s) {
    if(!stillCurrent(s))return;
    s.content.replaceChildren();
    if(!s.snapshot)return;
    if(s.editing)s.content.append(modelForm(s));
    s.content.append(modelList(s),categoryRoutes(s),allowances(s),usage(s),questionOverride(s));
  }
  function open({host}) {
    const s={owner:getUserId(),host,status:el('p'),content:el('div')};
    active=s;
    s.status.setAttribute('role','status');
    s.content.className='mora-januda-admin';
    const heading=el('div',undefined,'mora-januda-toolbar');
    const titleWrap=el('div',undefined,'mora-januda-title-wrap');
    const badge=el('div',undefined,'mora-januda-icon-badge');
    badge.setAttribute('aria-hidden','true');
    if(typeof document.createElementNS==='function'){
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 24 24');
      svg.setAttribute('width','20');
      svg.setAttribute('height','20');
      svg.setAttribute('fill','none');
      svg.setAttribute('stroke','currentColor');
      svg.setAttribute('stroke-width','2');
      svg.setAttribute('stroke-linecap','round');
      svg.setAttribute('stroke-linejoin','round');
      for(const d of ['m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z','M5 3v4','M19 17v4','M3 5h4','M17 19h4']){
        const p=document.createElementNS('http://www.w3.org/2000/svg','path');
        p.setAttribute('d',d);
        svg.appendChild(p);
      }
      badge.appendChild(svg);
    }
    const copy=el('div');
    copy.append(el('h2','Januda Ayya','mora-admin-page-title'),el('p','Configure models, fallback routing, student turn allowances, and question lookups.','mora-admin-description'));
    titleWrap.append(badge,copy);
    heading.append(titleWrap,button('Reload settings',()=>load(s)));
    host.replaceChildren(heading,s.status,s.content);
    load(s);
  }
  function close(){active=null;}
  window.MoraJanudaAdmin={open,close};
})();
