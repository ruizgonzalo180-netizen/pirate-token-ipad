'use strict';
const tiktok = (() => {
  const screen = $('tiktok');
  const view = $('tiktokView');
  const media = 'assets/play/social/';
  let timers = [], resultsReady = false;
  const follows = new Set(), hiddenSuggestions = new Set();
  const officialAvatar = media+'profile-avatar.webp', regionalAvatar = media+'regional-avatar.webp';
  const playlistPosts = {
    'Infinite':[0,2], 'Treasure Hunters':[1,7,8], 'Fortnitemares':[4], 'Sprites':[11],
    'Chapter 7':[0,2,3,5,6,9,10]
  };
  const accounts = [
    ['Typical Gamer','typicalgamer','5.5M',media+'suggest-0.webp',true],
    ['FNFestival','fnfestival','189.6K',media+'suggest-1.webp',true],
    ['z3rostarzz','z3rostarzz','90.8K',media+'suggest-2.webp',false],
    ['Kefirchika','kefirchika','12.4K',media+'suggest-3.webp',false],
    ['Fortnite Latam','fortnitelatam','827.9K',regionalAvatar,true],
    ['Fortnite ES','fortnitees','1.9M',regionalAvatar,true]
  ];
  function later(ms,fn){
    const scene=sceneVersion;
    timers.push(setTimeout(()=>{if(currentScreen==='tiktok'&&scene===sceneVersion)fn();},ms));
  }
  function loader(label){
    const el=make('div','tt-loader');el.setAttribute('role','status');el.setAttribute('aria-label',label);return el;
  }
  let route = 'search', query = '', tab = 'Top', followed = false, postIndex = 0, postOrigin = 'profile';
  try { followed = sessionStorage.getItem('pirate.following') === 'yes'; } catch {}
  const titles = ['Fortnite Infinite · S1', 'Zero Hour', 'Infinite', 'A new chapter', 'Puss in Boots', 'Doki Doki Literature Club', 'Fortnite collaboration', 'Treasure Hunters', 'Black Clover', 'Fortnite', 'Fortnite live event', 'Sprites'];
  const views = ['3.4M','5.3M','881.1K','2.6M','2.3M','4.1M','3.4M','900K','821.7K','1.6M','515.9K','451K','825.3K','','420.6K','2.1M'];
  const icons = {
    bell:'<path d="M19 10c0-4-2.6-6.4-6-6.8V2h-2v1.2C7.6 3.6 5 6 5 10c0 3-1 4.7-2 6h18c-1-1.3-2-3-2-6ZM10 19a2.3 2.3 0 0 0 4 0"/>',
    share:'<path d="M14 3 22 10l-8 7v-4c-4.5 0-8 1.5-11.5 6 .4-7.6 3.5-11.8 11.5-12z"/>',
    caret:'<path fill="currentColor" stroke="none" d="m6 9 6 7 6-7Z"/>',
    person:'<circle cx="10" cy="7" r="4" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M2 20a8 8 0 0 1 15-4l-4 5H2z"/><circle cx="17.5" cy="17.5" r="3.5"/><path d="m16 17.5 1 1 2-2"/>',
    plane:'<path d="m3 5 18-2-7 18-3.5-9-7.5-5z" fill="currentColor"/><path d="m10.5 12 6-6" stroke="#fff" stroke-width="1.2"/>',
    board:'<path d="M5 5h14l2 4v8l-4 3H7l-4-3V9z"/><path d="M8 10h8v4H8z"/>',
    posts:'<path d="M5 3v7m0 5v6m7-18v3m0 5v10m7-18v8m0 5v5"/>',
    music:'<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="5.5" cy="18" rx="3.5" ry="2.5" fill="currentColor"/><ellipse cx="16.5" cy="16" rx="3.5" ry="2.5" fill="currentColor"/>',
    repost:'<path d="m2 7 4-4 4 4M6 4v11a4 4 0 0 0 4 4h2m10-2-4 4-4-4m4 3V9a4 4 0 0 0-4-4h-2"/>',
    playlist:'<path d="M8 5V3h12v13h-2M3 7h13v14H3z"/><path fill="currentColor" stroke="none" d="m7 10 6 4-6 4z"/>',
    check:'<path stroke="#fff" stroke-width="3" d="m5 12 4 4L19 7"/>',
    back:'<path d="m15 4-8 8 8 8"/>', search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',
    clear:'<path d="m7 7 10 10M17 7 7 17"/>', history:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
    arrow:'<path d="M6 17 17 6M7 6h10v10"/>', grid:'<path d="M5 4v16M12 4v16M19 4v16M3 8h18M3 16h18"/>'
  };
  function glyph(kind) {
    const el = document.createElementNS('http://www.w3.org/2000/svg','svg');
    el.setAttribute('viewBox','0 0 24 24'); el.setAttribute('aria-hidden','true'); el.innerHTML=icons[kind]; return el;
  }
  function button(text,fn,cls='',label='') {
    const b=make('button',cls,text); b.type='button'; b.onclick=fn;
    if(label)b.setAttribute('aria-label',label); return b;
  }
  function image(src,cls='',alt='') {const e=make('img',cls);e.src=src.startsWith('upd-tt--')?new URL(src,document.baseURI).href:panelAsset(src);e.alt=alt;e.draggable=false;return e;}
  function postArt(group,i,title){
    return image(group==='post'?'upd-tt--post-'+i+'.webp':'upd-tt--search-post-'+i+'.webp','',title);
  }
  function story(){
    const dialog=make('dialog','tt-story');
    const progress=make('div','tt-story-progress');progress.append(make('i'));
    const header=make('div','tt-story-header');
    const account=button('',()=>dialog.close(),'tt-story-account','Back to Fortnite profile');
    account.append(image(officialAvatar),make('strong','','Fortnite Official'),tick(),make('small','','5h ago'));
    header.append(account,iconButton('share','Share story',()=>sheet('Share story',box=>{const field=make('input');field.value=location.href;field.readOnly=true;field.setAttribute('aria-label','Story link');box.append(field,button('Copy',async()=>{try{await navigator.clipboard.writeText(field.value);}catch{field.select();document.execCommand('copy');}box.close();}));})),iconButton('clear','Close story',()=>dialog.close()));
    const artwork=image('upd-tt--story.webp','tt-story-art','Fortnite Infinite · S1');
    const reply=make('form','tt-story-reply'),field=make('input');
    field.placeholder='Message…';field.setAttribute('aria-label','Reply to story');
    const send=make('button','','Send');send.type='submit';
    const heart=button('♡',()=>{const active=heart.getAttribute('aria-pressed')==='true';heart.setAttribute('aria-pressed',String(!active));heart.textContent=active?'♡':'♥';},'tt-story-heart','Like story');heart.setAttribute('aria-pressed','false');
    reply.append(field,send,heart);
    reply.onsubmit=e=>{e.preventDefault();const text=field.value.trim();if(!text)return;dialog.close();show('chat');$('message').value=text;syncDraft();$('message').focus();};
    dialog.append(progress,header,artwork,make('span','tt-story-caption','@Fortnite Official'),reply);view.append(dialog);dialog.showModal();
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  }
  function tick(){const el=make('span','tt-check');el.append(glyph('check'));el.setAttribute('aria-label','Verified');return el;}
  function back(){
    if(route==='post'){open(postOrigin==='results-featured'?'results':postOrigin,false,true);return;}
    if(route==='profile'){open('results');return;}
    if(route==='results'){open('search');return;}
    show('home');
  }
  function backButton(){
    const b=button('',back,'tt-icon','Back');b.append(glyph('back'));return b;
  }
  function updateFollowing(){
    for(const b of view.querySelectorAll('.tt-follow')){
      b.textContent=followed?'Following':'Follow';b.setAttribute('aria-pressed',String(followed));
    }
  }
  function followButton(){
    const b=button('',()=>{
      followed=!followed;
      try{sessionStorage.setItem('pirate.following',followed?'yes':'no');}catch{}
      updateFollowing();
    },'tt-follow');
    return b;
  }
  function normalized(s){return s.toLowerCase().trim().replace(/^@/,'').replace(/\bfornite\b/g,'fortnite');}
  function matches(s){
    const q=normalized(s);
    return q.length>0&&(['fortnite','fortnite official','fortnite infinite','fortnite 2','fortnite pirate shop token','fortnite reload','fortnite chapter 7','fortnite gameplay','fortnite clips','fortnite live','fortnite settings','pirate token','token pirata'].some(term=>term.startsWith(q)));
  }
  function search(value){
    if(!value.trim()){view.querySelector('input')?.focus();return;}
    query=value.trim();tab='Top';resultsReady=false;document.activeElement?.blur();open('results');
  }
  function queryForm(active){
    const form=make('form','tt-search-head');const box=make('div','tt-field');
    const field=make('input');field.type='text';field.inputMode='search';field.enterKeyHint='search';
    field.placeholder='Search TikTok';field.value=query;field.autocomplete='off';field.spellcheck=false;
    field.setAttribute('autocorrect','off');field.setAttribute('autocapitalize','none');field.setAttribute('aria-label','Search TikTok');
    const clear=button('',()=>{if(!active){query='';open('search',true);return;}field.value='';query='';clear.hidden=true;renderSuggestions();field.focus();},'tt-clear','Clear search');clear.append(glyph('clear'));clear.hidden=!query;
    box.append(glyph('search'),field,clear);
    const submit=make('button','tt-submit','Search');submit.type='submit';submit.setAttribute('aria-label','Search');
    if(!active)field.addEventListener('focus',()=>open('search',true),{once:true});
    field.addEventListener('input',()=>{query=field.value;clear.hidden=!query;renderSuggestions();});
    form.append(backButton(),box,submit);form.onsubmit=e=>{e.preventDefault();search(field.value);};return form;
  }
  function suggestion(term,historical=false){
    const b=button('',()=>search(term),'tt-suggestion');b.append(glyph(historical?'history':'search'),make('span','',term),glyph('arrow'));return b;
  }
  function renderSuggestions(){
    const body=$('ttSuggestions');if(!body)return;
    body.replaceChildren();const q=normalized(query);
    if(!q){
      body.append(suggestion('fortnite',true));
      body.append(make('h2','tt-section-title','You may like'));const trends=make('div','tt-trends');
      for(const s of ['Naruto returns to Fortnite','fortnite settings','Fortnite Infinite','Fortnite Treasure Hour'])trends.append(suggestion(s));
      body.append(trends);return;
    }
    const all=['fortnite','fortnite infinite','fortnite 2','fortnite edit','fortnite pirate shop token','fortnite reload','fortnite chapter 7','fortnite clips','fortnite live'];
    const suggestions=all.filter(s=>s.includes(q)||(q.length>=3&&'fornite'.startsWith(q)));
    if(!suggestions.length)suggestions.push(query.trim());
    for(const s of suggestions)body.append(suggestion(s));
  }
  function postsGrid(indices=Array.from({length:16},(_,i)=>i)){
    const grid=make('div','tt-posts');
    indices.forEach(i=>{
      const origin=route;
      const b=button('',()=>{postIndex=i;postOrigin=origin;open('post');},'','View Fortnite post '+(i+1));
      if(i<2)b.append(make('span','tt-pinned','Pinned'));
      if(views[i])b.append(make('span','tt-view-count','▷ '+views[i]));
      b.append(postArt('post',i,titles[i]||'Fortnite'));grid.append(b);
    });return grid;
  }
  function featuredResults(){
    const wrap=make('div','tt-featured-results'),lists=make('div','tt-search-playlists');
    for(const name of ['Infinite','Treasure Hunters','Fortnitemares','Sprites'])lists.append(button(name,()=>open('profile')));
    const cards=make('div','tt-featured-cards');
    for(const [n,i] of [2,0,1].entries()){
      const b=button('',()=>{postIndex=i;postOrigin='results-featured';open('post');},'','View featured Fortnite post '+(i+1));
      b.append(i===2?image('upd-tt--search-infinity.webp','',titles[i]):postArt('post',i,titles[i]),make('span','','♡ '+['93.8K','490.3K','121.4K'][n]));cards.append(b);
    }
    wrap.append(lists,cards);return wrap;
  }
  function officialRow(){
    const row=make('div','tt-user-row');
    const account=button('',()=>open('profile'),'tt-account','Fortnite Official');
    const copy=make('span','tt-user-copy');const name=make('strong','','fortnite');name.append(tick());
    copy.append(name,make('span','','Fortnite Official'),make('small','','19.7M followers · 269.4M likes'));
    account.append(image(officialAvatar,'tt-avatar'),copy);row.append(account,followButton());return row;
  }
  function iconButton(kind,label,fn,cls='tt-icon'){
    const el=button('',fn,cls,label);el.append(glyph(kind));return el;
  }
  function sheet(title,fill){
    const dialog=make('dialog','tt-sheet');
    const header=make('div','tt-sheet-heading');
    header.append(make('strong','',title),iconButton('clear','Close',()=>dialog.close()));
    dialog.append(header);fill(dialog);view.append(dialog);dialog.showModal();
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  }
  function otherFollow(account){
    const [name,id]=account;
    const b=button('',()=>{if(follows.has(id))follows.delete(id);else follows.add(id);sync();},'tt-small-follow');
    function sync(){
      for(const item of [b,...view.querySelectorAll('[data-account-follow="'+id+'"]')]){
        const active=follows.has(id);item.textContent=active?'Following':'Follow';
        item.setAttribute('aria-pressed',String(active));item.setAttribute('aria-label',(active?'Unfollow ':'Follow ')+name);
      }
    }
    b.dataset.accountFollow=id;sync();return b;
  }
  function accountRow(account,likes){
    const [name,id,count,art,verified]=account;
    const row=make('div','tt-user-row'),copy=make('span','tt-user-copy'),label=make('strong','',id);
    if(verified)label.append(tick());
    const details=count+' followers'+(likes?' · '+likes+' likes':'');
    const openCard=()=>sheet(name,box=>{box.append(image(art,'tt-card-photo'),make('p','','@'+id),make('p','',details),otherFollow(account));});
    copy.append(label,make('span','',name),make('small','',details));
    const accountButton=button('',openCard,'tt-account',name);accountButton.append(image(art,'tt-avatar'),copy);
    row.append(accountButton,otherFollow(account));return row;
  }
  const resultTabs=['Top','Users','LIVE','Videos','Photos','Sounds','Hashtags'];
  function chooseTab(name){if(tab===name)return;tab=name;resultsReady=false;open('results');}
  function results(){
    const head=queryForm(false);
    const more=button('···',()=>sheet('Search results',box=>resultTabs.forEach(name=>box.append(button(name,()=>{box.close();chooseTab(name);})))),'tt-more','Search options');
    head.querySelector('.tt-submit').replaceWith(more);view.append(head);
    const tabs=make('nav','tt-tabs');tabs.setAttribute('aria-label','Search results');
    for(const name of resultTabs){
      const b=button(name,()=>chooseTab(name));b.setAttribute('aria-pressed',String(tab===name));tabs.append(b);
    }
    const area=make('div','tt-results tt-scroll'),col=make('div','tt-results-col');area.append(col);view.append(tabs,area);
    const hasResults=matches(query);
    function banner(){
      if(tab!=='Top'||!hasResults)return;
      const card=button('',()=>open('profile'),'tt-publisher','View Fortnite');
      const copy=make('span','tt-user-copy');copy.append(make('strong','','Fortnite'),make('small','','Create, play, and battle with friends.'));
      card.append(image(media+'game-icon.webp'),copy,make('b','tt-view','View'));col.append(card);
    }
    function finish(){
      resultsReady=true;area.classList.remove('tt-pending');area.setAttribute('aria-busy','false');view.querySelector('.tt-loader')?.remove();
      if(!hasResults||!['Top','Users','Videos','Hashtags'].includes(tab)){col.append(make('p','tt-empty','No results for “'+query+'”'));return;}
      if(tab==='Hashtags'){col.append(button('#fortnite',()=>chooseTab('Videos'),'tt-section-title'));return;}
      if(tab!=='Videos'){
        const group=make('section','tt-results-group'),heading=make('div','tt-group-heading');
        heading.append(make('h2','tt-section-title','Users'));
        if(tab==='Top')heading.append(button('View all ›',()=>chooseTab('Users')));
        if(tab==='Users')group.append(heading,officialRow(),accountRow(accounts[4],'12.1M'),accountRow(accounts[5],'34.9M'));else group.append(officialRow(),featuredResults());col.append(group);
      }
      if(tab!=='Users'){
        const cards=make('div','tt-videos');
        for(const [i,caption] of ['FORTNITE INFINITE · A whole new world','Fortnite Infinite map'].entries()){
          const b=button('',()=>{postIndex=i;postOrigin='results';open('post');});
          b.append(postArt('result',i,caption),make('span','',caption));cards.append(b);
        }
        col.append(cards);
      }
      updateFollowing();
    }
    if(resultsReady){banner();finish();return;}
    const busy=loader('Loading search results');view.append(busy);
    area.classList.add('tt-pending');area.setAttribute('aria-busy','true');
    later(1430,banner);later(1900,finish);
  }
  function profile(instant){
    const page=make('div','tt-profile-page');
    if(!instant)page.classList.add('tt-enter');
    const top=make('div','tt-profile-head'),body=make('div','tt-profile tt-scroll');
    const bell=iconButton('bell','Post notifications',()=>sheet('Post notifications',box=>{
      for(const name of ['All','Personalized','None'])box.append(button(name,()=>{bell.dataset.setting=name;bell.setAttribute('aria-label','Post notifications: '+name);box.close();}));
    }));
    const share=iconButton('share','Share profile',()=>sheet('Share profile',box=>{
      const link=location.protocol.startsWith('http')?location.href:'@fortnite';
      const field=make('input');field.value=link;field.readOnly=true;field.setAttribute('aria-label','Profile link');
      box.append(field,button('Copy',async e=>{field.select();try{await navigator.clipboard.writeText(link);}catch{document.execCommand('copy');}e.currentTarget?.blur();box.close();}));
    }));
    top.append(backButton(),bell,share);
    const summary=make('div','tt-profile-summary'),handle=make('span','tt-handle','@fortnite');
    const publisher=make('small','tt-publisher-label','Artist');publisher.hidden=true;
    const displayName=make('h1','','Fortnite Official');
    try{displayName.textContent=sessionStorage.getItem('pirate.profileName')||'Fortnite Official';}catch{}
    const avatar=button('',story,'tt-story-ring','View Fortnite story');avatar.append(image(officialAvatar,'tt-profile-avatar'));
    summary.append(avatar,displayName,handle,publisher);
    const stats=make('div','tt-stats'),values=['33','19.7M','269.4M'];
    ['Following','Followers','Likes'].forEach(label=>{const item=make('div');item.append(make('b','','-'),make('small','',label));stats.append(item);});
    const actions=make('div','tt-actions'),bio=make('div','tt-bio');
    const board=button('',()=>sheet("Fortnite Official's board",box=>box.append(make('p','','The end of an era | 12.5.26 @ 1:20 PM ET'))),'tt-board');
    board.append(glyph('board'),document.createTextNode("Fortnite Official's board"));
    const portal=make('a','tt-portal','↗ https://portals.fortnite.com/');portal.href='https://portals.fortnite.com/';portal.target='_blank';portal.rel='noopener';
    bio.append(make('p','','The end of an era | 12.5.26 @ 1:20 PM ET'),portal,board);bio.hidden=true;
    const tray=make('section','tt-recs');tray.setAttribute('aria-label','Suggested accounts');tray.hidden=true;
    const content=make('div','tt-profile-content'),busy=loader('Loading profile');
    body.append(summary,tray,bio,content);summary.append(stats,actions);page.append(body,top,busy);view.append(page);
    let ready=false,expanded=false,tooltip=false,trayVersion=0,followVersion=0,selected='Posts',playlist='';
    function followingOptions(){
      sheet('Following',box=>{
        box.append(button('Customize name',()=>{
          box.close();sheet('Customize name',editor=>{
            const field=make('input');field.value=displayName.textContent;field.maxLength=40;field.setAttribute('aria-label','Name');
            const form=make('form');const save=make('button','','Save');save.type='submit';
            form.append(field,save);editor.append(form);
            form.onsubmit=e=>{e.preventDefault();displayName.textContent=field.value.trim()||'Fortnite Official';try{sessionStorage.setItem('pirate.profileName',displayName.textContent);}catch{}editor.close();};
          });
        }),button('Unfollow',()=>{box.close();setFollowing(false);}));
      });
    }
    function drawActions(){
      actions.replaceChildren();
      const message=button('',()=>show('chat'),'tt-message','Message');
      if(followed)message.append(glyph('plane'));
      message.append(document.createTextNode('Message'));
      if(!followed)actions.append(button('Follow',()=>setFollowing(true),'tt-follow'),message);
      else{
        const status=iconButton('person','Following',followingOptions,'tt-action-round');
        actions.append(message,status);
        if(tooltip){const hint=make('span','tt-follow-hint','Customize name for this person');status.append(hint);}
      }
      const toggle=iconButton('caret','Suggested accounts',()=>expand(!expanded),'tt-action-round tt-caret');
      toggle.setAttribute('aria-expanded',String(expanded));actions.append(toggle);
    }
    function setFollowing(active){
      followed=active;try{sessionStorage.setItem('pirate.following',active?'yes':'no');}catch{}
      tooltip=false;const followAction=++followVersion;
      if(!active){expand(false);return;}
      drawActions();const intent=++trayVersion;
      later(140,()=>{if(followed&&followAction===followVersion){tooltip=true;drawActions();}});
      later(850,()=>{if(followed&&intent===trayVersion)expand(true);});
      later(2700,()=>{if(followAction===followVersion){tooltip=false;actions.querySelector('.tt-follow-hint')?.remove();}});
    }
    function expand(yes){
      expanded=yes;const current=++trayVersion;
      bio.hidden=!ready||yes;tray.hidden=!yes;tray.replaceChildren();drawActions();
      if(!yes)return;
      const title=make('div','tt-recs-heading');
      title.append(make('strong','','Suggested accounts  ⓘ'),button('View all ›',()=>sheet('Suggested accounts',box=>accounts.forEach(a=>box.append(accountRow(a))))));
      const strip=make('div','tt-recs-strip');tray.append(title,strip);
      for(const a of accounts.filter(a=>!hiddenSuggestions.has(a[1]))){
        const card=make('div','tt-rec'),label=make('b','',a[0]);
        if(a[4])label.append(tick());
        const remove=iconButton('clear','Remove '+a[0],()=>{hiddenSuggestions.add(a[1]);card.remove();},'tt-dismiss');
        const photo=image(a[3],'tt-rec-photo');
        card.append(remove,photo,label,make('small','',a[2]+' followers'),otherFollow(a));strip.append(card);
      }
      later(550,()=>{if(current===trayVersion)strip.classList.add('tt-recs-loaded');});
    }
    const tabs=make('div','tt-profile-tabs'),chips=make('div','tt-playlists'),gallery=make('div');
    function drawGallery(){
      for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.getAttribute('aria-label')===selected));
      chips.hidden=selected!=='Posts'||!content.classList.contains('tt-has-playlists');
      for(const b of chips.querySelectorAll('[data-playlist]'))b.setAttribute('aria-pressed',String(b.dataset.playlist===playlist));
      gallery.replaceChildren(selected==='Posts'?postsGrid(playlist?playlistPosts[playlist]:undefined):make('p','tt-empty',selected==='Music'?'No music yet':'No reposts yet'));
    }
    function togglePlaylist(name){selected='Posts';playlist=playlist===name?'':name;drawGallery();}
    for(const [name,kind] of [['Music','music'],['Posts','posts'],['Reposts','repost']]){
      const b=iconButton(kind,name,()=>{selected=name;playlist='';drawGallery();},'tt-profile-tab');
      if(name==='Posts')b.append(glyph('caret'));tabs.append(b);
    }
    for(const name of Object.keys(playlistPosts)){
      const b=button('',()=>togglePlaylist(name));b.dataset.playlist=name;b.append(glyph('playlist'),document.createTextNode(name));chips.append(b);
    }
    chips.append(button('View all  ›',()=>sheet('Playlists',box=>Object.keys(playlistPosts).forEach(name=>box.append(button(name,()=>{box.close();togglePlaylist(name);})))),'tt-all-lists'));
    function finish(){
      ready=true;busy.remove();handle.append(tick());publisher.hidden=false;
      [...stats.children].forEach((item,i)=>{item.firstChild.textContent=values[i];});
      bio.hidden=expanded;content.setAttribute('aria-busy','false');content.append(tabs,chips,gallery);drawGallery();
    }
    function revealChips(){content.classList.add('tt-has-playlists');chips.hidden=selected!=='Posts';}
    drawActions();content.setAttribute('aria-busy','true');
    if(instant){finish();revealChips();}else{later(1150,finish);later(1930,revealChips);}
  }
  function open(next='search',focus=false,instant=false){
    timers.forEach(clearTimeout);timers=[];
    const slide=next==='profile'&&route==='results'&&!instant;
    let previous=null;
    if(slide){
      previous=make('div','tt-route-background');previous.inert=true;previous.setAttribute('aria-hidden','true');
      previous.append(...view.childNodes);
    }
    route=next;show('tiktok');screen.dataset.view=next;view.replaceChildren();
    if(next==='search'){
      const body=make('div','tt-search-body tt-scroll');body.id='ttSuggestions';view.append(queryForm(true),body);renderSuggestions();
      if(focus){const f=view.querySelector('input');f.focus();f.setSelectionRange(f.value.length,f.value.length);}
    }else if(next==='results'){results();}
    else if(next==='profile'){if(previous)view.append(previous);profile(instant);if(previous)later(330,()=>previous.remove());}
    else {
      const shell=make('div','tt-post-view');const profilePost=postOrigin==='profile'||postOrigin==='results-featured';
      shell.append(backButton(),postArt(profilePost?'post':'result',postIndex,profilePost?titles[postIndex]:'Fortnite'),button('Fortnite Official',()=>open('profile'),'tt-post-account'));view.append(shell);
    }
  }
  function reset(){resultsReady=false;follows.clear();hiddenSuggestions.clear();query='';tab='Top';followed=false;try{sessionStorage.removeItem('pirate.following');sessionStorage.removeItem('pirate.profileName');}catch{}open('search');}
  function chatBack(){if(!query)query='fortnite';open('profile',false,true);}
  screen.prepend(document.querySelector('#chat .status').cloneNode(true));
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&currentScreen==='tiktok'&&!view.querySelector('dialog[open]')){if(document.activeElement instanceof HTMLInputElement)document.activeElement.blur();else back();}});
  open('search');
  return {open,reset,chatBack};
})();


