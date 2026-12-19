(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const F=Feast,game=new F.Game(), renderer=new F.art.Renderer($("scene"),$("map-labels")), minimap=new F.art.Minimap($("minimap"));
  minimap.canvas.addEventListener("click",()=>{minimap.toggle();minimap.canvas.title=minimap.expanded?"全图标识 · 点击收回":"小地图 · 点击展开全图";});
  const paths={
    download:'<path d="M12 3v11m-4-4 4 4 4-4M4 16v4h16v-4"/>',
    book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
    muted:'<path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6m0-6-5 6"/>',
    sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6v6l4 2"/>',
    user:'<circle cx="12" cy="8" r="3.2"/><path d="M5 20v-2a7 6 0 0 1 14 0v2z"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 19v-2a6 5 0 0 1 12 0v2zM16 5a3 3 0 0 1 0 6m1 2c3 0 4 2 4 5"/>',
    play:'<path d="m6 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
    pause:'<path d="M7 5h3v14H7zm7 0h3v14h-3z" fill="currentColor" stroke="none"/>',
    basket:'<path d="m7 9 4-6m6 6-4-6M3 9h18l-2 11H5zM8 12l1 5m3-5v5m4-5-1 5"/>',
    swap:'<path d="M4 8h15l-3-3m4 11H5l3 3"/>',
    spark:'<path d="m11 3 2.1 6.1L19 12l-5.9 2.4L11 21l-2.3-6.6L3 12l5.7-2.9zM19 2v5m-2.5-2.5h5"/>',
    keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m3 0h1m3 0h1m3 0h1m-10 3h8"/>',
    dash:'<path d="M2 8h12c6 0 6-6 2-6m-12 10h15c4 0 4 5 0 5M2 16h9c4 0 4 5 0 5"/>',
    ward:'<path d="m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6zM9 12l2 2 4-5"/>'
  };
  const svg=key=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(paths[key]||paths.spark)+'</svg>';
  const icon=(el,key)=>{el.dataset.icon=key;el.innerHTML=svg(key);};
  document.querySelectorAll("[data-icon]").forEach(el=>icon(el,el.dataset.icon));
  document.querySelectorAll("canvas[data-art]").forEach(el=>F.art.icon(el,el.dataset.art));
  const set=(el,v)=>{v=String(v);if(el.textContent!==v)el.textContent=v;};
  set($("release-type"),F.release.version.startsWith("0.")?"测试版":"正式版");
  set($("release-version"),F.release.version);
  set($("release-creator"),F.release.creator);
  const updateButton = $("update");
  const updateLabel = $("update-label");
  const updateStatus = $("update-status");
  let updateReady = false;
  updateButton.onclick = async () => {
    if (updateReady) {
      if (!["ready", "lost", "won"].includes(game.state.phase) &&
          !window.confirm("进入新版会结束当前这一局。现在进入吗？")) return;
      location.reload();
      return;
    }
    const endpoint = document.querySelector('meta[name="feast-local-update"]');
    if (!endpoint) {
      updateStatus.textContent = "请用「开始游戏.cmd」启动以更新版本。若仍看到此提示，请安装 Node.js 18 或更高版本后重新启动。";
      return;
    }
    updateButton.disabled = true;
    updateStatus.textContent = "正在从 GitHub 拉取活动分支…";
    try {
      const response = await fetch(endpoint.content, {
        method: "POST", headers: { "X-Feast-Update": "1" }, cache: "no-store"
      });
      const result = await response.json();
      updateStatus.textContent = result.message;
      if (response.ok && result.state === "updated") {
        updateReady = true;
        updateLabel.textContent = updateButton.title = updateButton.ariaLabel = "进入新版";
      }
    } catch {
      updateStatus.textContent = "无法连接本机启动器，请重新双击「开始游戏.cmd」。";
    } finally {
      updateButton.disabled = false;
    }
  };
  const fmt=n=>{const whole=Math.ceil(Math.max(0,n));return String(Math.floor(whole/60)).padStart(2,"0")+":"+String(whole%60).padStart(2,"0");};
  const create=(tag,cl,txt)=>{const el=document.createElement(tag);if(cl)el.className=cl;if(txt!==undefined)el.textContent=txt;return el;};
  const art=(id,cl,w=48,h=44,palette)=>{const el=create("canvas",cl);el.width=w;el.height=h;el.setAttribute("aria-hidden","true");F.art.icon(el,id,palette);return el;};
  const keycaps=keys=>'<span class="keycap-pack">'+keys.map(k=>'<kbd>'+k+'</kbd>').join("")+'</span>';
  function keyGroup(n){
    return '<div class="key-group"><span class="key-hint"><small>'+n+'P</small>'+keycaps(n===1?["W","A","S","D"]:["↑","←","↓","→"])+' 移动</span><span class="key-hint">'+keycaps(n===1?["空格"]:["Enter"])+' 技能</span></div>';
  }
  const escapeHint='<span class="key-hint">'+keycaps(["Esc"])+' 暂停</span>';
  $("guide-keys").innerHTML=keyGroup(1)+keyGroup(2);
  let cards=[],rows=[],signature="";
  function rebuild(){
    const s=game.state;
    $("item-list").replaceChildren();rows=s.items.map(item=>{
      const row=create("div","item-row"),state=create("span","item-state");
      row.append(art(item.art,"item-icon"),create("span","item-name",item.name),state);
      $("item-list").append(row);return state;
    });
    $("players").replaceChildren();$("players").classList.toggle("compact",s.players.length===2);
    cards=s.players.map(p=>{
      const c=p.character,skill=F.skills[c.skill];
      const row=create("div","player-row"),top=create("div","player-info"),text=create("div"),name=create("div","player-name");
      name.append(create("span","player-badge "+(p.slot===2?"two":""),p.slot+"P"),document.createTextNode(c.name+" · "+c.role));
      text.append(name,create("div","player-note",skill.hint));top.append(art(c.art,"portrait",36,38,c.palette),text);
      const line=create("div","skill-line"),mark=create("span");mark.innerHTML=svg(c.skill);
      const status=create("b"),food=create("div","player-note");line.append(mark,document.createTextNode(skill.name),status);row.append(top,line,food);
      if(s.players.length===1){const foot=create("div","skill-foot");foot.innerHTML='<span><kbd>空格</kbd> 发动技能</span>';foot.append(create("span","","冷却 "+skill.cooldown+" 秒"));row.append(foot);}
      $("players").append(row);
      return {status,food};
    });
    $("key-hints").innerHTML=keyGroup(1)+(game.mode===2?keyGroup(2):"")+escapeHint;
    document.querySelector(".subtext").textContent="把 "+s.items.length+" 份开席物品送到任意一张餐桌";
  }
  function sync(){
    const s=game.state,phase=s.phase,isReady=phase==="ready",paused=phase==="paused",end=["won","lost"].includes(phase);
    const sig=s.players.map(p=>p.character.id).join()+"/"+s.items.map(i=>i.id).join();
    if(sig!==signature){signature=sig;rebuild();}
    set($("time"),s.exploring?"不限时":fmt(s.remaining));$("time").parentElement.classList.toggle("urgent",!s.exploring&&s.remaining<=30);
    set($("phase"),({ready:"待开席",playing:s.exploring?"自由探索":"备席中",paused:"已暂停",won:"已开席",lost:"已打烊"})[phase]);$("phase").classList.toggle("live",phase==="playing"||phase==="won");
    set($("count"),s.served);set($("total"),s.items.length);
    $("wood-tip").hidden=!s.items.some(i=>i.status==="cooking");
    set($("wood-hint"),"柴火省 3 秒，彩蛋省 5 秒。已添柴 "+s.woodCount+" 捆");
    s.items.forEach((item,i)=>{
      const carrier=s.players.find(p=>p.carry===item.id);
      const state=({cooking:isReady?"备餐中":"备餐 "+fmt(item.wait),available:"可取菜",carried:(carrier?.slot||1)+"P 携带",served:"已上桌"})[item.status];
      set(rows[i],state);rows[i].className="item-state "+(item.status==="served"?"done":carrier?"carried":"");
    });
    s.players.forEach((p,i)=>{
      const buff=p.character.skill==="ward"?p.buffs.shield:p.character.skill==="dash"?p.buffs.haste:null;
      const status=buff?"生效 "+Math.ceil(buff.time)+"s":p.cooldown>0?"冷却 "+Math.ceil(p.cooldown)+"s":"就绪";
      set(cards[i].status,status);cards[i].status.style.color=buff?"#f4d18d":p.cooldown>0?"#a8b7cb":"";
      cards[i].food.hidden=!p.harvest;
      set(cards[i].food,p.harvest?"食物 · 耕耘收获（单独携带）":"");
    });
    const active=s.events[0],next=s.exploring?null:game.nextEvent(),evt=active?.def||next?.event;
    set($("event-name"),evt?.name||"冬夜安宁");set($("event-effect"),evt?.effect||"会场恢复平常的节奏");
    set($("event-status"),active?"生效中":next?"待触发":"已结束");
    const history=game.schedule.filter(p=>p.triggered);
    const base=history.length?history[history.length-1].start+history[history.length-1].event.duration:0;
    const percent=active?(active.end-s.elapsed)/active.def.duration*100:next?(s.elapsed-base)/(next.start-base)*100:100;
    $("event-fill").style.width=Math.min(100,Math.max(1,percent))+"%";
    set($("event-time"),active?"效果剩余 "+fmt(active.end-s.elapsed):next?fmt(next.start-s.elapsed)+" 后触发  ·  持续 "+evt.duration+" 秒":"本局时令已结束");
    const toast=s.edgeHintTime>0?"前面的区域，以后再来探索吧":s.toast?.text||"";
    set($("toast"),toast);$("toast").classList.toggle("visible",Boolean(toast)&&phase==="playing");
    $("single").setAttribute("aria-pressed",String(game.mode===1));$("double").setAttribute("aria-pressed",String(game.mode===2));
    $("single").disabled=$("double").disabled=!isReady;$("cycle").hidden=!isReady||game.roster.length<2;
    const primary=phase==="playing"?"暂停游戏":paused?"继续游戏":end?"再开一席":"开始游戏";
    set($("primary-label"),primary);
    const mainIcon=$("primary").firstElementChild,iconKey=phase==="playing"?"pause":"play";if(mainIcon.dataset.icon!==iconKey)icon(mainIcon,iconKey);
    $("overlay").hidden=!(paused||end)||$("easter").open||$("venue-dialog").open;
    $("explore").hidden=phase!=="won";
    $("overlay-primary").className=phase==="won"?"soft-button":"gold-button";
    if(paused||end){
      set($("result-title"),paused?"会场已暂停":phase==="won"?"齐活，开席！":"会场打烊啦");
      let description=s.exploring?"雪地上还留着你刚走过的脚印，回来时接着逛吧。":"炉火和倒计时都在等你。";
      if(phase==="won")description="最后一碗也上桌了！趁同伴们围桌吃饺子，去街上走走吧，今晚的灯还亮着。";
      if(phase==="lost"){
        const missing=s.items.filter(i=>i.status!=="served").map(i=>i.name).join("、");
        const tip=s.items.some(i=>i.status==="cooking")?"下次沿途多添几捆柴，也留意能省 5 秒的彩蛋。":"菜都出锅了！下次早点取菜，送到最近的餐桌。";
        description="收摊的钟响了，"+missing+"还没上桌。"+tip;
      }
      set($("result-description"),description);
      set($("result-stats"),"已上桌 "+s.served+" / "+s.items.length+"　·　"+(end?"用时 "+fmt(s.elapsed)+"　·　柴火 "+s.woodCount+" 捆 / 彩蛋 "+s.eggCount+" 个":s.exploring?"自由探索 · 不限时":"剩余 "+fmt(s.remaining)));
      set($("overlay-primary"),paused?(s.exploring?"继续探索":"继续游戏"):"再开一席");
    }
  }
  let audioOn=false,ac;
  function beep(hz,length=.12,offset=0){
    if(!audioOn||!ac)return;
    const oscillator=ac.createOscillator(),gain=ac.createGain(),start=ac.currentTime+offset;
    oscillator.type="sine";oscillator.frequency.setValueAtTime(hz,start);
    gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.075,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+length);
    oscillator.connect(gain);gain.connect(ac.destination);oscillator.start(start);oscillator.stop(start+length+.015);
  }
  $("audio").onclick=async()=>{
    try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();await ac.resume();audioOn=!audioOn;}catch{audioOn=false;}
    icon($("audio").firstElementChild,audioOn?"sound":"muted");
    $("audio").ariaLabel=$("audio").title=audioOn?"关闭音效":"开启音效";$("audio").setAttribute("aria-pressed",String(audioOn));beep(660);
  };
  for(const [event,hz] of [["round:start",440],["item:picked",660],["wood:picked",550],["skill:used",780],["obstacle:contact",180],["item:delivered",880],["event:start",990],["easter:found",700],["harvest:claimed",660],["harvest:delivered",880],["round:end",523]])game.on(event,()=>{beep(hz);if(event==="item:delivered"||event==="round:end")beep(hz*1.25,.18,.13);});
  $("fullscreen").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{$("fullscreen").title="请按 F11 切换全屏";}};
  document.addEventListener("fullscreenchange",()=>{$("fullscreen").ariaLabel=$("fullscreen").title=document.fullscreenElement?"退出全屏":"全屏";});
  $("single").onclick=()=>game.setMode(1);$("double").onclick=()=>game.setMode(2);$("cycle").onclick=()=>game.cycle();
  function mainAction(){if(game.state.phase==="playing")game.pause();else if(game.state.phase==="paused")game.resume();else game.start();$("primary").blur();}
  $("primary").onclick=mainAction;$("overlay-primary").onclick=mainAction;$("overlay-back").onclick=()=>game.reset();
  $("explore").onclick=()=>game.explore();
  let returnToPlay=false;
  $("help").onclick=()=>{returnToPlay=game.state.phase==="playing";if(returnToPlay)game.pause();$("guide").showModal();};
  $("help-close").onclick=$("help-ok").onclick=()=>$("guide").close();
  $("guide").addEventListener("close",()=>{if(returnToPlay&&document.hasFocus())game.resume();returnToPlay=false;});
  let easterReturn=false;
  game.on("easter:found",(game,{egg})=>{
    easterReturn=game.state.phase==="playing";
    if(easterReturn)game.pause();
    set($("easter-title"),egg.title||egg.name);
    const img=$("easter-image");img.hidden=!egg.image;if(egg.image)img.src=egg.image;
    const lines=[...(egg.lines||[])];
    if(egg.lead&&game.state.items.some(i=>i.status==="cooking")&&!game.state.exploring)lines.push("备餐加速 · 在煮的菜提前 "+egg.lead+" 秒");
    $("easter-lines").replaceChildren(...lines.map(line=>create("p",null,line)));
    if(!$("easter").open)$("easter").showModal();
  });
  function closeVisit(dialog,resume){
    dialog.close();
    if(resume&&document.hasFocus())game.resume();
    sync();
  }
  function leaveEgg(){
    closeVisit($("easter"),easterReturn);
    easterReturn=false;
  }
  $("easter-close").onclick=$("easter-ok").onclick=leaveEgg;
  $("easter").addEventListener("cancel",event=>{event.preventDefault();leaveEgg();});
  const visit=$("venue-dialog");
  let visitRemaining=0;
  function showHarvest(venue){
    const panel=$("harvest-claim"),buttons=$("harvest-buttons");
    panel.hidden=venue.id!=="farm"||F.harvest.enabled===false;
    buttons.replaceChildren();set($("harvest-message"),"");
    if(panel.hidden)return;
    for(const player of game.state.players){
      const button=create("button","soft-button");
      button.disabled=!F.harvest.canClaim(game,player);
      button.textContent=player.slot+"P · "+(player.harvestClaimed?"本局已领取":venue.atDoor(player)?"领取耕耘收获":"请先到农场门口");
      button.onclick=()=>{
        const claimed=F.harvest.claim(game,player);
        showHarvest(venue);
        set($("harvest-message"),claimed?player.slot+"P 已领取，返回会场后送到仍在备餐的摊位即可。":"暂时无法领取，请确认已到农场门口且本局尚未领取。");
        sync();
      };
      buttons.append(button);
    }
  }
  game.on("venue:entered",(_game,{venue})=>{
    visitRemaining=venue.visitSeconds;
    set($("visit-note"),game.state.exploring?"离开后继续自由探索":"开席倒计时已暂停");
    set($("visit-title"),venue.name);set($("visit-description"),venue.description);set($("visit-time"),fmt(visitRemaining));
    $("visit-art").setAttribute("aria-label",venue.name);
    F.art.drawVenue($("visit-art"),venue.id);
    showHarvest(venue);
    visit.showModal();sync();
  });
  function leaveVenue(){
    closeVisit(visit,true);
  }
  $("visit-back").onclick=leaveVenue;
  visit.addEventListener("cancel",event=>{event.preventDefault();leaveVenue();});
  const controls=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight","Space","Enter","NumpadEnter","Escape"]);
  addEventListener("keydown",e=>{
    if(!controls.has(e.code)||e.altKey||e.ctrlKey||e.metaKey||$("guide").open||$("easter").open||visit.open)return;
    if(e.code==="Escape"){
      if(game.state.phase==="playing"||game.state.phase==="paused"){e.preventDefault();if(!e.repeat)mainAction();}return;
    }
    if(game.state.phase!=="playing")return;
    e.preventDefault();
    if(e.code==="Space"||e.code==="Enter"||e.code==="NumpadEnter"){
      if(!e.repeat)game.skill(e.code==="Space"?1:2);
    }else game.keys.add(e.code);
  });
  addEventListener("keyup",e=>game.keys.delete(e.code));
  addEventListener("blur",()=>game.pause());
  document.addEventListener("visibilitychange",()=>{if(document.hidden)game.pause();});
  game.on("state:change",sync);
  F.art.sky($("night-sky"));addEventListener("resize",()=>F.art.sky($("night-sky")));
  let previous=performance.now(),lastUI=0,visualTime=0;
  function frame(now){
    const delta=Math.min(.1,Math.max(0,(now-previous)/1000));previous=now;
    if(visit.open&&document.hasFocus()){
      visitRemaining=Math.max(0,visitRemaining-delta);set($("visit-time"),fmt(visitRemaining));
      if(visitRemaining===0)leaveVenue();
    }
    if(game.state.phase==="playing"){
      // Small fixed maximum substeps keep collision and pickup consistent on slower projectors.
      for(let left=delta;left>0;left-=1/60)game.tick(Math.min(left,1/60));
    }
    if(game.state.phase==="ready"||game.state.phase==="playing")visualTime+=delta;
    renderer.draw(game,visualTime);
    minimap.draw(game,renderer.cam,visualTime);
    if(now-lastUI>=80){sync();lastUI=now;}
    requestAnimationFrame(frame);
  }
  sync();renderer.draw(game,0);requestAnimationFrame(frame);
})();
