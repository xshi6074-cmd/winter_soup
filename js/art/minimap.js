// Minimap: floating overview pinned to the top-right corner of the venue.
// The small view frames the camera viewport in gold; click to expand into a marker-only
// overview of the whole world (relative positions, no real map terrain).
//   diamond = dish (gold ready · white carried · gray cooking · green served)
//   square  = table    flame = firewood    sparkle = easter egg    house = visitable venue
//   dot     = cold wind    ringed dot = player (gold 1P · cyan 2P)
(() => {
  "use strict";
  const A=Feast.art;
  class Minimap {
    constructor(canvas){
      this.canvas=canvas;this.ctx=canvas.getContext("2d");
      this.ctx.imageSmoothingEnabled=false;
      this.expanded=false;this.size(false);
    }
    size(big){
      this.canvas.width=big?256:128;this.canvas.height=big?160:80;
      this.canvas.classList.toggle("expanded",big);
      this.canvas.setAttribute("aria-pressed",String(big));
    }
    toggle(){this.expanded=!this.expanded;this.size(this.expanded);}
    draw(game,cam,t){
      const c=this.ctx,L=Feast.level,s=game.state;
      const W=this.canvas.width,H=this.canvas.height,k=W/L.width;
      const X=x=>Math.round((x-(L.left||0))*k),Y=y=>Math.round((y-(L.top||0))*k);
      c.clearRect(0,0,W,H);
      c.fillStyle="#131f36e6";c.fillRect(0,0,W,H);
      c.strokeStyle="#5b6b80";c.strokeRect(.5,.5,W-1,H-1);
      c.strokeStyle="#3b4a5f";c.strokeRect(X(L.bounds.left)+.5,Y(L.bounds.top)+.5,X(L.bounds.right)-X(L.bounds.left),Y(L.bounds.bottom)-Y(L.bounds.top));
      if(!this.expanded){
        c.strokeStyle="#ffd58a";
        c.strokeRect(X(cam.x)+.5,Y(cam.y)+.5,Math.max(2,Math.round(L.viewWidth*k)),Math.max(2,Math.round(L.viewHeight*k)));
      }
      c.fillStyle="#caa96f";
      for(const tb of L.tables)c.fillRect(X(tb.x)-1,Y(tb.y)-1,3,3);
      // visitable venues: little house (roof + body)
      c.strokeStyle="#b9c8dd";
      for(const v of Feast.venues||[]){
        const x=X(v.x),y=Y(v.y);
        c.beginPath();c.moveTo(x-3,y);c.lineTo(x,y-3);c.lineTo(x+3,y);c.moveTo(x-2,y);c.lineTo(x-2,y+3);c.lineTo(x+2,y+3);c.lineTo(x+2,y);c.stroke();
        v.known=v.id!=="meixx"||s.visitedVenues?.includes(v.id);
      }
      const pulse=.55+.45*Math.sin(t*3);
      for(const item of s.items){
        const col=item.status==="served"?"#79b98d":item.status==="available"?"#ffd071":item.status==="carried"?"#fff6dc":"#8b97a8";
        const x=X(item.x),y=Y(item.y);
        c.globalAlpha=item.status==="cooking"?.7:1;c.fillStyle=col;
        c.beginPath();c.moveTo(x,y-2);c.lineTo(x+2,y);c.lineTo(x,y+2);c.lineTo(x-2,y);c.closePath();c.fill();
        if(item.status==="available"){c.globalAlpha=.25+.45*pulse;c.fillStyle="#ffe6ad";c.beginPath();c.arc(x,y,3.2,0,7);c.fill();}
        c.globalAlpha=1;
      }
      const cooking=s.items.some(i=>i.status==="cooking");
      const active=[];
      for(const b of s.boosters||[]){
        if(!b.spot)continue;
        const def=b.def,[x0,y0]=b.spot,x=X(x0),y=Y(y0);
        if(def.kind==="wood"){
          if(!cooking)continue;
          c.fillStyle="#ff9d5c";c.beginPath();c.moveTo(x,y-3);c.lineTo(x+2,y+1);c.lineTo(x-2,y+1);c.closePath();c.fill();
          c.fillStyle="#ffd9a8";c.fillRect(x,y-1,1,1);
        }else{
          const r=this.expanded?2:1.6;
          c.fillStyle="#ffe9ad";c.fillRect(x-r,y-1,r*2,2);c.fillRect(x-1,y-r,2,r*2);
        }
        active.push([x,y,def.name]);
      }
      for(const egg of Feast.easterEggs){
        if(egg.enabled===false)continue;
        if(egg.once!==false&&s.eggFound?.includes(egg.id))continue;
        const x=X(egg.x),y=Y(egg.y),r=this.expanded?2:1.6;
        c.fillStyle="#ffe9ad";c.fillRect(x-r,y-1,r*2,2);c.fillRect(x-1,y-r,2,r*2);
      }
      if(!game.hasRule("calm")){c.fillStyle="#9fd0e8";for(const w of s.winds){c.beginPath();c.arc(X(w.x),Y(w.y),1.4,0,7);c.fill();}}
      for(const p of s.players){
        const x=X(p.x),y=Y(p.y);
        c.fillStyle="#101b2c";c.beginPath();c.arc(x,y,3,0,7);c.fill();
        c.fillStyle=p.slot===2?"#a6e0e4":"#ffd07a";c.beginPath();c.arc(x,y,2.2,0,7);c.fill();
      }
      if(this.expanded){
        c.font="9px Consolas,monospace";c.textBaseline="middle";
        const tag=(x,y,text)=>{c.lineWidth=2;c.strokeStyle="#131f36";c.strokeText(text,x,y);c.fillStyle="#dfe7f2";c.fillText(text,x,y);c.lineWidth=1;};
        tag(4,8,"会场标识图 · 仅相对位置");
        for(const tb of L.tables)tag(X(tb.x)+4,Y(tb.y),"餐桌");
        for(const item of s.items)tag(X(item.x)+4,Y(item.y)-1,item.name);
        for(const v of Feast.venues||[])tag(X(v.x)+5,Y(v.y),v.known?v.name:"神秘办公室");
        for(const [x,y,name] of active)tag(x+4,y+1,name);
        for(const p of s.players)tag(X(p.x)+5,Y(p.y),p.slot+"P");
      }else{
        // Corner brackets hint that the map expands on click.
        c.strokeStyle="#8fa0b4";c.beginPath();
        c.moveTo(W-9.5,H-3.5);c.lineTo(W-3.5,H-3.5);c.lineTo(W-3.5,H-9.5);
        c.moveTo(W-12.5,H-6.5);c.lineTo(W-6.5,H-6.5);c.lineTo(W-6.5,H-12.5);c.stroke();
      }
    }
  }
  A.Minimap=Minimap;
})();
