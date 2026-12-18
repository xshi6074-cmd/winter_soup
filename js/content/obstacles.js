Feast.obstacles.push({
  id:"coldWind",enabled:true,
  radius:26,verticalScale:1.18,contactGrace:3.4,
  paths:[{x:400,y:300,rx:120,ry:36,period:15,offset:.2},
    {x:650,y:420,rx:110,ry:44,period:18,offset:2.3},
    {x:300,y:520,rx:90,ry:30,period:13,offset:4}],
  // Contact effect, easy to reskin:
  //   {type:"slow", seconds, factor}  slow to factor × speed for seconds
  //   {type:"push", distance}         knock the player away from the wind
  //   onContact(game, player, wind)   fully custom, overrides the above
  effect:{type:"slow",seconds:2.6,factor:0.25},
  hint:"移速降至 25%，持续 2.6 秒",
  update(game){
    const s=game.state;
    s.winds=this.paths.map((path,i)=>{
      const a=s.elapsed*Math.PI*2/path.period+path.offset;
      return {id:i,x:path.x+Math.sin(a)*path.rx,y:path.y+Math.sin(2*a)*path.ry,
        radius:this.radius,verticalScale:this.verticalScale};
    });
    if(game.hasRule("calm"))return;
    for(const player of s.players){
      if(player.grace>0)continue;
      const wind=s.winds.find(w=>Math.hypot(w.x-player.x,(w.y-player.y)*w.verticalScale)<w.radius);
      if(!wind)continue;
      player.grace=this.contactGrace;
      const blocked=Boolean(player.buffs.shield);
      if(!blocked)this.apply(game,player,wind);
      game.emit("obstacle:contact",{player,obstacle:this.id,blocked});
      game.notify(blocked?"暖灯挡住了寒风":player.slot+"P 遇到寒风 · "+this.hint,1.4);
    }
  },
  apply(game,player,wind){
    const fx=this.effect||{};
    if(typeof fx.onContact==="function"){fx.onContact(game,player,wind);return;}
    if(fx.type==="push"){
      const dx=player.x-wind.x,dy=player.y-wind.y,len=Math.hypot(dx,dy)||1,step=fx.distance||26;
      const nx=player.x+dx/len*step,ny=player.y+dy/len*step;
      if(game.canStand(nx,ny)){player.x=nx;player.y=ny;}
      return;
    }
    player.slow=fx.seconds||1.35;
    player.slowFactor=fx.factor||0.4;
  }
});
