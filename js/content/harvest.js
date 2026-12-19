(() => {
  "use strict";
  const F=Feast;
  const harvest=F.harvest={
    id:"farmHarvest",name:"耕耘收获",kind:"food",lead:20,enabled:true,
    canClaim(game,player){
      const s=game.state,farm=F.venues.find(v=>v.id==="farm");
      return this.enabled!==false&&!game.disabled.has(this)&&s.phase==="paused"
        &&s.venueDoor===farm&&s.players.includes(player)&&farm.atDoor(player)&&!player.harvestClaimed;
    },
    claim(game,player){
      if(!this.canClaim(game,player))return false;
      player.harvest=true;player.harvestClaimed=true;
      game.notify(player.slot+"P 领取了「"+this.name+"」 · 送到备餐中的摊位可省 "+this.lead+" 秒",4);
      game.emit("harvest:claimed",{player});
      return true;
    },
    on:{
      "round:setup"(game){
        for(const player of game.state.players){player.harvest=false;player.harvestClaimed=false;}
      },
      "player:step"(game,{player}){
        if(!player.harvest||game.state.exploring||game.state.phase!=="playing")return;
        const item=game.state.items.find(i=>i.status==="cooking"&&Math.hypot(player.x-i.x,player.y-i.y)<13);
        if(!item)return;
        player.harvest=false;
        game.advanceCooking(harvest.lead,item);
        game.notify(player.slot+"P 送达「"+harvest.name+"」 · "+item.name
          +(item.status==="available"?"已备好！":"备餐提前 "+harvest.lead+" 秒"),4);
        game.emit("harvest:delivered",{player,item});
      }
    }
  };
  F.mechanisms.push(harvest);
})();
