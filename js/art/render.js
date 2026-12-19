(() => {
  "use strict";
  const A=Feast.art;
  function cacheObject(obj){
    const canvas=document.createElement("canvas");canvas.width=256;canvas.height=102;
    const c=canvas.getContext("2d");c.imageSmoothingEnabled=false;c.translate(77-obj.x,80-obj.y);obj.draw(new A.Pixels(c));
    return {y:obj.y,draw:g=>g.c.drawImage(canvas,Math.round(obj.x)-77,Math.round(obj.y)-80)};
  }
  function gust(g,x,y,time,id,radius,verticalScale){
    const slide=Math.sin(time*2+id)*2;
    g.at(x,y,()=>{
      const c=g.c;
      c.beginPath();c.ellipse(0,0,radius,radius/verticalScale,0,0,Math.PI*2);
      c.fillStyle="#b9e4f14d";c.fill();c.strokeStyle="#e8faffb3";c.lineWidth=1;c.stroke();
      c.globalAlpha=.9;
      const lines=[
        [[-20,-2],[-12,-2],[-9,-4],[4,-4],[6,-6],[6,-8],[4,-10],[0,-10],[-2,-8],[-1,-6],[2,-6]],
        [[-17,1],[-9,1],[-6,0],[8,0],[11,-2],[13,-2]],
        [[-11,4],[3,4],[7,6],[10,6],[12,4],[11,2],[9,2]]];
      for(let k=0;k<lines.length;k++){
        const line=lines[k],shift=Math.round(slide*(k-1));
        for(let i=1;i<line.length;i++){
          const [a,b]=line[i-1],[d,e]=line[i];
          g.l(a+shift,b+1,d+shift,e+1,"#73a3b9");g.l(a+shift,b,d+shift,e,"#f4fbfc");
        }
      }
      for(let i=0;i<5;i++){const t=(time*.9+i/5)%1;g.r(-23+t*41,Math.sin(i*5+t*7)*5-2,i%2+1,1,"#effdff");}
      c.globalAlpha=1;
    });
  }
  // Glowing marker for an interactive easter egg spot: the egg's own picture floats over a glow pool.
  function eggMarker(g,x,y,t,img,star=false){
    const c=g.c,bob=Math.round(Math.sin(t*2.4)*1.5);
    const glow=c.createRadialGradient(x,y,0,x,y,14);
    glow.addColorStop(0,"#ffdf8f70");glow.addColorStop(1,"#ffdf8f00");
    c.fillStyle=glow;c.fillRect(x-14,y-14,28,28);
    const beam=c.createLinearGradient(0,y-38,0,y);
    beam.addColorStop(0,"#ffe9ad00");beam.addColorStop(1,"#ffe9ad8c");
    c.fillStyle=beam;c.fillRect(x-3,y-38,7,38);
    c.globalAlpha=.65+.3*Math.sin(t*3);g.r(x-1,y-36,3,34,"#fff6d0");c.globalAlpha=1;
    g.e(x,y+1,6,2,"#c9b78d");g.e(x,y,5,2,"#e8d9ab");
    if(img&&img.complete&&img.naturalWidth){
      const w=8,h=Math.round(w*img.naturalHeight/img.naturalWidth);
      c.drawImage(img,Math.round(x-w/2),y-3+bob-h,w,h);
    }else if(star){
      g.p([[x,y-20+bob],[x+2,y-15+bob],[x+7,y-15+bob],[x+3,y-12+bob],[x+4,y-7+bob],[x,y-10+bob],[x-4,y-7+bob],[x-3,y-12+bob],[x-7,y-15+bob],[x-2,y-15+bob]],"#f5cc77");
      g.r(x-1,y-15+bob,2,3,"#fff7d5");
    }
    for(let i=0;i<5;i++){const a=t*1.7+i*1.26,px=x+Math.cos(a)*10,py=y-7+Math.sin(a)*4;g.r(px-1,py,3,1,"#fff3bb");g.r(px,py-1,1,3,"#fff3bb");}
  }
  class Renderer {
    constructor(canvas,labels){
      this.canvas=canvas;this.ctx=canvas.getContext("2d");this.g=new A.Pixels(this.ctx);
      this.ctx.imageSmoothingEnabled=false;this.labels=labels;
      const scene=A.makeScene();this.floor=scene.ground;this.objects=scene.objects.map(o=>o.raw?o:cacheObject(o));this.tables=new Map();
      this.drawTable=scene.table;
      const rand=A.rand(721);
      this.snow=Array.from({length:60},()=>({x:rand()*512,y:rand()*312,size:rand()>.85?2:1,speed:4+rand()*9}));
      this.shade=this.ctx.createRadialGradient(256,153,90,255,154,299);
      this.shade.addColorStop(0,"#39487100");this.shade.addColorStop(.73,"#3d4b7608");this.shade.addColorStop(1,"#25396047");
      this.labelNodes=new Map();
      this.cam={x:0,y:0};this.origin={x:0,y:0};this.lastT=null;this.lastState=null;
      this.eggImages=new Map();
      for(const egg of [...Feast.easterEggs,...Feast.boosters]){
        if(!egg.image)continue;
        const img=new Image();img.src=egg.image;this.eggImages.set(egg.id,img);
      }
    }
    label(id,text,x,y,kind){
      const vw=Feast.level.viewWidth,vh=Feast.level.viewHeight,sx=x-this.origin.x,sy=y-this.origin.y;
      if(sx<-20||sx>vw+20||sy<-14||sy>vh+14)return;
      let el=this.labelNodes.get(id);
      if(!el){el=document.createElement("span");this.labels.append(el);this.labelNodes.set(id,el);}
      if(el.textContent!==text)el.textContent=text;
      el.className="map-label "+kind;el.style.left=(sx/vw*100)+"%";el.style.top=(sy/vh*100)+"%";el.hidden=false;this.visible.add(id);
    }
    draw(game,t){
      const s=game.state,g=this.g,c=this.ctx,L=Feast.level;
      const vw=L.viewWidth,vh=L.viewHeight;
      const dt=this.lastT===null?0:Math.min(.1,Math.max(0,t-this.lastT));this.lastT=t;
      this.visible=new Set();
      // Camera follows the midpoint of the players, clamped to the world.
      const px=s.players.reduce((a,p)=>a+p.x,0)/s.players.length,py=s.players.reduce((a,p)=>a+p.y,0)/s.players.length;
      const tx=Math.max(L.left,Math.min(L.left+L.width-vw,px-vw/2));
      const ty=Math.max(L.top,Math.min(L.top+L.height-vh,py-vh/2));
      const ease=s===this.lastState?1-Math.pow(.001,dt):1;
      this.lastState=s;
      this.cam.x+=(tx-this.cam.x)*ease;this.cam.y+=(ty-this.cam.y)*ease;
      if(Math.abs(tx-this.cam.x)<.05)this.cam.x=tx;if(Math.abs(ty-this.cam.y)<.05)this.cam.y=ty;
      this.origin.x=Math.round(this.cam.x);this.origin.y=Math.round(this.cam.y);
      c.save();c.translate(-this.origin.x,-this.origin.y);
      c.drawImage(this.floor,L.left,L.top);
      const actors=[...this.objects];
      L.tables.forEach((loc,i)=>{
        const key=i+":"+s.served;
        if(!this.tables.has(key))this.tables.set(key,cacheObject({x:loc.x,y:loc.y+6,draw:g=>this.drawTable(g,loc.x,loc.y,s.served)}));
        actors.push(this.tables.get(key));
        this.label("table"+i,"餐桌",loc.x,loc.y-23,"table");
      });
      const cooking=s.items.some(i=>i.status==="cooking");
      for(const booster of s.boosters){
        if(!booster.spot)continue;
        const def=booster.def,[x,y]=booster.spot;
        if(def.kind==="wood"&&!cooking)continue;
        this.label(booster.labelId,def.name,x,y-18,"ready");
        actors.push({y,draw:g=>{
          if(def.kind==="wood"){g.e(x,y+1,10,3,"#c9b78d");A.log(g,x,y);g.r(x-1,y-11+Math.round(Math.sin(t*3)),2,2,"#fff4bc");}
          else eggMarker(g,x,y,t,this.eggImages.get(def.id),def.id==="stella");
        }});
      }
      for(const venue of Feast.venues){
        // The office keeps its identity secret until someone steps inside.
        const anonymous=venue.id==="meixx"&&!s.visitedVenues?.includes(venue.id);
        this.label(venue.id,anonymous?"神秘办公室":venue.name,venue.x,venue.y-51,"table");
      }
      for(const item of s.items){
        this.label("station-"+item.id,item.name,item.x,item.labelY,item.status==="available"?"ready":"");
        if(item.status==="available"){
          actors.push({y:item.y+1,draw:g=>{let y=item.y-3+Math.round(Math.sin(t*3)*1.5);
            g.e(item.x,item.y+1,5,2,"#baab92");g.p([[item.x,y],[item.x-4,y-5],[item.x-2,y-7],[item.x+2,y-7],[item.x+4,y-5]],"#8a6042");
            g.p([[item.x,y-1],[item.x-3,y-5],[item.x,y-7],[item.x+3,y-5]],"#ffe08e");}});
        }
      }
      for(const egg of Feast.easterEggs){
        if(egg.enabled===false)continue;
        if(egg.once!==false && s.eggFound?.includes(egg.id))continue;
        actors.push({y:egg.y,draw:g=>eggMarker(g,egg.x,egg.y,t,this.eggImages.get(egg.id))});
        if(s.players.some(p=>Math.hypot(p.x-egg.x,p.y-egg.y)<90))this.label("egg-"+egg.id,egg.name,egg.x,egg.y-24,"ready");
      }
      for(const p of s.players){
        // Snap the player in screen space so world and camera rounding cannot move it in opposite directions.
        const x=this.origin.x+Math.round(p.x-this.cam.x),y=this.origin.y+Math.round(p.y-this.cam.y);
        actors.push({y:p.y,draw:g=>{
          g.e(x+1,y+1,8,3,"#91a5b7");
          if(p.buffs.shield){g.c.globalAlpha=.45;g.e(x,y-12,12,17,"#ffe6a2");g.c.globalAlpha=1;g.l(x-9,y-21,x-6,y-25,"#ffeda6",2);g.r(x+10,y-17,1,10,"#fff3c2");}
          if(p.buffs.haste){for(let i=0;i<3;i++)g.r(x-p.face*(10+i*2),y-4-i*5,4+i,1,"#ffdc8e");}
          A.actor(g,x,y,p.character.art,p.face,p.moving?p.walk:0,p.character.palette);
          if(p.harvest)A.harvest(g,x+11,y-5);
          if(p.slow>0)for(let i=0;i<3;i++)g.r(x-6+i*5,y-29+Math.sin(t*10+i)*2,2,2,"#dcffff");
        }});
        let label=p.slot+"P";
        if(p.carry)label+=" · "+s.items.find(i=>i.id===p.carry).name;
        if(p.harvest)label+=" · 耕耘收获";
        this.label("p"+p.slot,label,x,y-29,"player "+(p.slot===2?"two":""));
      }
      if(!game.hasRule("calm"))for(const w of s.winds)actors.push({y:w.y+1,draw:g=>gust(g,w.x,w.y,t,w.id,w.radius,w.verticalScale)});
      actors.sort((a,b)=>a.y-b.y);for(const a of actors)a.draw(g);
      for(const f of s.flashes){c.strokeStyle="#ffe9aa";c.lineWidth=1;c.beginPath();c.ellipse(f.x,f.y-5,f.size*(1-f.ttl/.75),f.size*.55*(1-f.ttl/.75),0,0,7);c.stroke();}
      c.restore();
      // Snow, vignette and the lantern-lit overlay are screen-space.
      for(const flake of this.snow){
        const x=(flake.x+t*2+Math.sin(t*.3+flake.y)*2)%512,y=(flake.y+t*flake.speed)%312;
        c.globalAlpha=flake.size===2?.68:.82;g.r(x,y,flake.size,1,"#ffffff");if(flake.size===2)g.r(x+1,y-1,1,1,"#f9ffff");
      }
      c.globalAlpha=1;c.fillStyle=this.shade;c.fillRect(0,0,512,312);
      if(game.hasRule("calm")){
        c.fillStyle="#ffcb7027";c.fillRect(0,0,512,312);
        for(let i=0;i<19;i++){const x=(i*83+Math.sin(t+i)*3)%512,y=312-(i*37+t*7)%312;g.r(x-1,y,3,1,"#fff0b1");g.r(x,y-1,1,3,"#ffecb4");}
      }
      for(const [id,el] of this.labelNodes)if(!this.visible.has(id))el.hidden=true;
    }
  }
  A.Renderer=Renderer;
  A.eggMarker=eggMarker;
  A.sky=canvas=>{
    const w=window.innerWidth,h=window.innerHeight;canvas.width=Math.ceil(w/2);canvas.height=Math.ceil(h/2);
    const g=new A.Pixels(canvas.getContext("2d")),rand=A.rand(122);
    for(let i=0;i<w*h/4700;i++){
      const x=rand()*canvas.width,y=rand()*canvas.height;if(i%17===0){g.r(x-1,y,3,1,"#496077");g.r(x,y-1,1,3,"#496077");}else g.r(x,y,1,1,["#314459","#3e5368","#52677b"][i%3]);
    }
    for(let layer=0;layer<2;layer++){
      for(let i=0;i<canvas.width/14;i++){const x=i*16+rand()*12,height=10+rand()*22,y=canvas.height+(layer?9:3);
        for(let j=0;j<3;j++){const r=height*(.14+j*.07);g.p([[x,y-height+j*height/6],[x-r,y-height*.48+j*height/4],[x+r,y-height*.48+j*height/4]],layer?"#101a29":"#152234");}}
    }
  };
})();
