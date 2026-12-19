"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
function load(){
  const context=vm.createContext({console});context.window=context;
  for(const file of scripts){
    const source=fs.readFileSync(path.join(root,file),"utf8");
    new vm.Script(source,{filename:file});
    if(!file.startsWith("js/art/")&&file!=="js/ui.js")vm.runInContext(source,context,{filename:file});
  }
  const F=context.Feast,game=new F.Game();
  return {F,game,context};
}
function visitFarm(F,game,players=game.state.players){
  const farm=F.venues.find(v=>v.id==="farm");
  for(const p of players){p.x=farm.x;p.y=farm.y+12;}
  game.tick(.01);
  assert.equal(game.state.phase,"paused");
  assert.equal(game.state.venueDoor,farm);
}
function step(game,p,x,y){p.x=x;p.y=y;game.emit("player:step",{player:p,dt:0});}

test("each visiting player claims once; food coexists with a carried dish",()=>{
  const {F,game}=load();game.setMode(2);game.start();
  const [p1,p2]=game.state.players,dish=game.state.items[0];
  p1.x=dish.x;p1.y=dish.y;game.serve(p1);
  assert.equal(F.harvest.claim(game,p1),false);
  visitFarm(F,game,[p1]);
  assert.equal(F.harvest.claim(game,p2),false);
  assert.equal(F.harvest.claim(game,p1),true);
  assert.equal(p1.carry,dish.id);assert.equal(p1.harvest,true);
  assert.equal(F.harvest.claim(game,p1),false);
  p2.x=p1.x;p2.y=p1.y;
  assert.equal(F.harvest.claim(game,p2),true);
  assert.equal(F.harvest.claim(game,{...p2,harvestClaimed:false}),false);
  const elapsed=game.state.elapsed;game.tick(10);assert.equal(game.state.elapsed,elapsed);
});

test("delivery during a real tick reduces only its destination by 20 seconds",()=>{
  const {F,game}=load();game.start();
  const p=game.state.players[0],[dish,other,target]=game.state.items;
  p.x=dish.x;p.y=dish.y;game.serve(p);
  visitFarm(F,game);F.harvest.claim(game,p);game.resume();
  const before=target.wait,otherBefore=other.wait;
  let deliveries=0;game.on("harvest:delivered",()=>deliveries++);
  p.x=target.x;p.y=target.y;game.tick(.01);
  assert.ok(Math.abs(target.wait-(before-20-.01))<1e-9);
  assert.ok(Math.abs(other.wait-(otherBefore-.01))<1e-9);
  assert.equal(p.harvest,false);assert.equal(p.carry,dish.id);
  game.tick(.01);assert.equal(deliveries,1);
  assert.equal(game.state.served,0);assert.equal(game.state.items.length,3);
  assert.equal(game.disabled.size,0);
});

test("less than 20 seconds becomes ready at zero and emits item:ready once",()=>{
  const {F,game}=load();game.start();visitFarm(F,game);
  const p=game.state.players[0],target=game.state.items[2];
  F.harvest.claim(game,p);game.resume();target.wait=7;
  let ready=0;game.on("item:ready",(_g,{item})=>{if(item===target)ready++;});
  step(game,p,target.x,target.y);step(game,p,target.x,target.y);
  assert.equal(target.wait,0);assert.equal(target.status,"available");assert.equal(ready,1);
  assert.equal(p.harvest,false);assert.equal(p.harvestClaimed,true);
  game.tick(.01);visitFarm(F,game);assert.equal(F.harvest.claim(game,p),false);
});

test("tables, ready/served/carried dishes, distance, pause and exploration do not consume food",()=>{
  const {F,game}=load();game.start();visitFarm(F,game);
  const p=game.state.players[0];F.harvest.claim(game,p);game.resume();
  const table=F.level.tables[0];step(game,p,table.x,table.y);
  for(const status of ["available","served","carried"]){
    const target=game.state.items[0];target.status=status;step(game,p,target.x,target.y);
    assert.equal(p.harvest,true);
  }
  const target=game.state.items[2],before=target.wait;
  step(game,p,target.x+14,target.y);assert.equal(p.harvest,true);
  game.pause();step(game,p,target.x,target.y);assert.equal(p.harvest,true);
  game.resume();game.state.exploring=true;step(game,p,target.x,target.y);
  assert.equal(p.harvest,true);assert.equal(target.wait,before);
});

test("two players can deliver independently to the same or different stalls",()=>{
  for(const same of [true,false]){
    const {F,game}=load();game.setMode(2);game.start();visitFarm(F,game);
    const [p1,p2]=game.state.players;
    F.harvest.claim(game,p1);F.harvest.claim(game,p2);game.resume();
    const a=game.state.items[1],b=same?a:game.state.items[2],aBefore=a.wait,bBefore=b.wait;
    step(game,p1,a.x,a.y);step(game,p2,b.x,b.y);
    assert.equal(a.wait,aBefore-(same?40:20));
    if(!same)assert.equal(b.wait,bBefore-20);
    assert.equal(p1.harvest,false);assert.equal(p2.harvest,false);
  }
});

test("restart resets inventory and allowance; normal cooking acceleration still affects all cooking dishes",()=>{
  const {F,game}=load();game.setMode(2);game.start();visitFarm(F,game);
  for(const p of game.state.players)F.harvest.claim(game,p);
  game.start();assert.equal(game.state.remaining,240);
  for(const p of game.state.players){assert.equal(p.harvest,false);assert.equal(p.harvestClaimed,false);}
  const waits=game.state.items.map(i=>i.wait);game.advanceCooking(3);game.advanceCooking(5);
  game.state.items.forEach((i,n)=>assert.equal(i.wait,Math.max(0,waits[n]-8)));
  visitFarm(F,game);
  for(const p of game.state.players)assert.equal(F.harvest.claim(game,p),true);
});

test("harvest is optional for victory and can be disabled",()=>{
  const {F,game}=load();F.harvest.enabled=false;game.start();visitFarm(F,game);
  assert.equal(F.harvest.claim(game,game.state.players[0]),false);game.resume();
  game.advanceCooking(300);
  const p=game.state.players[0],table=F.level.tables[0];
  for(const item of game.state.items){
    p.x=item.x;p.y=item.y;game.serve(p);p.x=table.x;p.y=table.y;game.serve(p);
  }
  assert.equal(game.state.phase,"won");game.explore();
  const elapsed=game.state.elapsed;game.tick(1);assert.equal(game.state.elapsed,elapsed);
  assert.equal(game.disabled.size,0);
});

test("farm UI buttons claim for the correct player and update inventory without changing the dish checklist",()=>{
  const {F,context}=load();
  class Element {
    constructor(){
      this.children=[];this.dataset={};this.style={};this.textContent="";this.hidden=false;
      this.classList={toggle(){}};this.parentElement={classList:{toggle(){}}};
    }
    append(...nodes){this.children.push(...nodes);}
    replaceChildren(...nodes){this.children=[...nodes];}
    setAttribute(){}
    addEventListener(){}
    showModal(){this.open=true;}
    close(){this.open=false;}
    get firstElementChild(){return this.children[0]||{dataset:{},innerHTML:""};}
  }
  const elements=new Map([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new Element()]));
  const subtext=new Element();
  context.document={
    getElementById(id){assert.ok(elements.has(id),"element exists: "+id);return elements.get(id);},
    createElement(){return new Element();},createTextNode(text){return {textContent:text};},
    querySelectorAll(){return [];},querySelector(){return subtext;},
    addEventListener(){},hasFocus(){return true;}
  };
  context.addEventListener=()=>{};context.requestAnimationFrame=()=>{};
  context.performance={now:()=>0};
  F.art={Renderer:class{draw(){}},Minimap:class{constructor(canvas){this.canvas=canvas;}},icon(){},sky(){},drawVenue(){}};
  const BaseGame=F.Game;let uiGame;
  F.Game=class extends BaseGame{constructor(){super();uiGame=this;}};
  vm.runInContext(fs.readFileSync(path.join(root,"js/ui.js"),"utf8"),context);
  assert.equal(elements.get("time").textContent,"04:00");
  uiGame.setMode(2);uiGame.start();visitFarm(F,uiGame);
  assert.equal(elements.get("venue-dialog").open,true);
  assert.equal(elements.get("harvest-claim").hidden,false);
  const buttons=elements.get("harvest-buttons");
  assert.equal(buttons.children.length,2);assert.equal(buttons.children[0].disabled,false);
  buttons.children[0].onclick();
  assert.equal(uiGame.state.players[0].harvest,true);assert.equal(uiGame.state.players[1].harvest,false);
  assert.equal(buttons.children[0].disabled,true);assert.equal(buttons.children[1].disabled,false);
  assert.match(elements.get("harvest-message").textContent,/1P 已领取/);
  const p1Food=elements.get("players").children[0].children[2];
  assert.equal(p1Food.hidden,false);assert.match(p1Food.textContent,/耕耘收获/);
  buttons.children[1].onclick();assert.equal(uiGame.state.players[1].harvest,true);
  assert.equal(elements.get("item-list").children.length,3);
  elements.get("visit-back").onclick();assert.equal(uiGame.state.phase,"playing");
  const target=uiGame.state.items[2],p1=uiGame.state.players[0];
  step(uiGame,p1,target.x,target.y);uiGame.pause();
  assert.equal(p1Food.hidden,true);assert.equal(uiGame.state.players[1].harvest,true);
  uiGame.reset();uiGame.start();const p=uiGame.state.players[0],forum=F.venues.find(v=>v.id==="forum");
  p.x=forum.x;p.y=forum.y+12;uiGame.tick(.01);
  assert.equal(elements.get("harvest-claim").hidden,true);
});
