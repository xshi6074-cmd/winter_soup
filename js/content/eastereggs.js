(() => {
  "use strict";
  const central=[[235,295],[325,419],[418,270],[555,332],[690,438],[780,300],[645,540],
    [401,570],[270,515],[914,405]];
  const east=[[1040,270],[1100,510],[1210,175],[1355,430]];
  const south=[[524,690],[172,805],[418,678],[785,810]];
  const southeast=[[982,820],[1162,692],[1230,580],[1370,720]];
  const north=[[212,-50],[455,-18],[866,-45],[1100,-28]];
  const west=[[-332,125],[-125,80],[-182,260],[-280,410]];
  const southwest=[[-90,498],[-240,605],[-330,762],[-195,825]];
  const defaults={kind:"egg",radius:18,lead:5,respawn:95};
  Feast.boosters.push(
    {...defaults,id:"yaji",name:"雅集",routes:[central,south,west],image:"assets/yaji.png",
      lines:["有人在便签上写了上句「窗外雪，碗里汤」，下句还空着。你捧着热碗想了一会儿，把笔递给笑得最开心的那位。"]},
    {...defaults,id:"qiaoqiao",name:"此处存疑",routes:[central,southeast,north],image:"assets/qiaoqiao.png",
      lines:["雪地里一串脚印绕着松树兜了半圈，尽头藏着一小坛桂花冬酿。坛盖上压着字条：「猜猜是谁埋的？」你循着笑声追了过去。"],
      effect(game,player){game.buff(player,"haste",3,1.5);}},
    {...defaults,id:"stella",name:"Stella Talk",routes:[central,east,southwest],
      lines:["你捡起一张星形卡片，上面写着：「冬至的影子，到底有多长？」灯下两位同学正拿筷子比画，谁也没顾上碗里的汤圆。",
        "桌边又挪出一张凳子。有人把热茶推过来：「你是怎么想的？」"]}
  );
})();
