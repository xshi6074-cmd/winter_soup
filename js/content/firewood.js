(() => {
  "use strict";
  const F=Feast;
  class CookingBooster {
    constructor(definition,spots=definition.spots,routeIndex=0){
      this.def=definition;
      this.spots=spots;
      this.labelId=definition.id+"-"+routeIndex;
      this.spot=null;
      this.previousSpot=null;
      this.wait=0;
    }
    spawn(game){
      const candidates=this.spots.filter(spot=>{
        const [x,y]=spot;
        return spot!==this.previousSpot && game.canStand(x,y)
          && !F.venues.some(venue=>venue.atDoor({x,y}))
          && game.state.players.every(p=>Math.hypot(p.x-x,p.y-y)>30)
          && game.state.boosters.every(other=>!other.spot || Math.hypot(other.spot[0]-x,other.spot[1]-y)>38);
      });
      if(candidates.length)this.spot=candidates[Math.floor(Math.random()*candidates.length)];
      else this.wait=1;
    }
    collect(game,player){
      const def=this.def;
      // Regional copies of one egg share its cooldown; each firewood route has its own definition.
      for(const booster of game.state.boosters){
        if(booster.def!==def)continue;
        if(booster.spot)booster.previousSpot=booster.spot;
        booster.spot=null;
        booster.wait=def.respawn;
      }
      if(!game.state.exploring)game.advanceCooking(def.lead);
      if(def.kind==="wood"){
        game.state.woodCount++;
        game.notify("拾柴添火 · 备餐提前 "+def.lead+" 秒");
        game.emit("wood:picked",{player});
      }else{
        if(!game.state.exploring)game.state.eggCount++;
        if(!game.state.eggFound.includes(def.id))game.state.eggFound.push(def.id);
        def.effect?.(game,player);
        game.emit("easter:found",{player,egg:def});
      }
    }
  }
  F.CookingBooster=CookingBooster;
  const woodRoutes=[
    [[208,278],[345,255],[290,334],[400,359]],
    [[687,266],[805,290],[716,376],[608,353]],
    [[456,440],[492,502],[580,478],[560,580]],
    // East street, southern fields, and the southeast corner.
    [[1050,160],[1180,260],[1350,330],[1190,420]],
    [[174,720],[378,780],[575,702],[678,820]],
    [[887,740],[1024,695],[1190,735],[1320,820]],
    // North street and the upper/lower stretches of west street.
    [[115,-44],[410,-60],[820,-45],[1250,-32]],
    [[-280,100],[-118,185],[-265,284],[-86,362]],
    [[-320,510],[-160,593],[-245,740],[-82,822]]
  ];
  woodRoutes.forEach((spots,i)=>F.boosters.push({id:"wood"+i,name:"柴火",kind:"wood",spots,
    radius:14,lead:F.level.woodLead,respawn:F.level.woodRespawn}));
  function refreshBoosters(game,{dt}){
    for(const booster of game.state.boosters){
      if(booster.spot)continue;
      booster.wait-=dt;
      if(booster.wait<=0)booster.spawn(game);
    }
  }
  F.mechanisms.push({id:"cookingBoosters",on:{
    "round:setup"(game){
      game.state.boosters=F.boosters.filter(d=>d.enabled!==false).flatMap(d=>
        (d.routes||[d.spots]).map((spots,index)=>new CookingBooster(d,spots,index)));
      for(const booster of game.state.boosters)booster.spawn(game);
    },
    "time:tick":refreshBoosters,
    "explore:tick":refreshBoosters,
    "player:step"(game,{player}){
      for(const booster of game.state.boosters){
        if(!booster.spot)continue;
        if(booster.def.kind==="wood" && !game.state.items.some(i=>i.status==="cooking"))continue;
        if(Math.hypot(player.x-booster.spot[0],player.y-booster.spot[1])<=booster.def.radius){
          booster.collect(game,player);
          return;
        }
      }
    }
  }});
})();
