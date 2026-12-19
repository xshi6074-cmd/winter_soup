(() => {
  "use strict";
  class InteractiveVenue {
    constructor(id,name,x,y,description){
      Object.assign(this,{id,name,x,y,description});
      this.visitSeconds=45;
    }
    atDoor(player){
      return Math.hypot(player.x-this.x,player.y-(this.y+12))<=15;
    }
  }
  Feast.InteractiveVenue=InteractiveVenue;
  Feast.venues=[
    new InteractiveVenue("mind","心智探秘",282,-56,"你拍掉肩上的雪，沿着后排轻轻挤进去。讲台上刚画完两根线，旁边的同学就把笔记本转向你：「你也觉得左边那根长一点吗？」你拿手指一量，两个人都笑了。"),
    new InteractiveVenue("forum","冬至论道",1100,250,"门一开，冷风掀起了图纸的一角。同学用橘子把纸压好，接着画刚才没讲完的那条曲线。旁边的人把椅子往里挪了挪，给你也留了个看得清的位置。"),
    new InteractiveVenue("cinema","无用剧场",1280,450,"厚门帘把北风挡在外头。你摸黑坐下，旁边的同学把围巾从空椅上收起来，轻声说：「手冷吧？捂一会儿。」一杯温热的桂花茶递到了你手里。"),
    new InteractiveVenue("farm","孝昌农场",760,735,"田埂上的竹筐扣着一层棉布。收工的同伴揭开一角，烤红薯的甜香就冒了出来。大家搓着冻红的手分红薯，把最烫的那块挑给最后上岸的人。"),
    new InteractiveVenue("meixx","meixx办公室",1388,832,"你踏足了mcq的办公室！")
  ];
  // Stepping into the office delays every dish still cooking by 10 seconds (not during free explore).
  // Until a player has entered, the venue stays anonymous: only "a visitable place" is shown.
  Feast.mechanisms.push({id:"meixxOffice",enabled:true,on:{
    "venue:entered"(game,{venue}){
      game.state.visitedVenues??=[];
      if(!game.state.visitedVenues.includes(venue.id))game.state.visitedVenues.push(venue.id);
      if(venue.id!=="meixx"||game.state.exploring)return;
      let delayed=0;
      for(const item of game.state.items)if(item.status==="cooking"){item.wait+=10;delayed++;}
      if(delayed)game.notify("mcq 拉着你聊了起来 · 出餐时间 +10 秒",3);
    }
  }});
  Feast.level.scenicHouses=[
    {x:1300,y:190},{x:1120,y:645},{x:1270,y:788},{x:305,y:748},
    {x:-222,y:210},{x:-144,y:452},{x:-282,y:698},
    {x:-216,y:-60},{x:729,y:-62},{x:1173,y:-54}
  ];
  for(const building of [...Feast.venues,...Feast.level.scenicHouses]){
    const half=building.id?34:21;
    Feast.level.solids.push({x:building.x-half,y:building.y-24,w:2*half,h:25});
  }
})();
