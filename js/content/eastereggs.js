// Easter eggs: interactive spots scattered over the map. Walk into the glowing marker to trigger.
//   id, name     unique id and the map label
//   x, y         world coordinates; radius is the trigger distance
//   image        picture shown in the dialog (put files in assets/)
//   title, lines dialog heading and paragraphs
//   once         true = triggers only once per round; false = re-triggers when stepped on again
//   effect(game, player)  optional extra effect, e.g. game.buff(player, "haste", 3, 1.5)
Feast.easterEggs.push(
  {id:"yaji",name:"雅集",x:620,y:285,radius:24,image:"assets/yaji.png",
   title:"雅集",
   lines:["雪夜雅集，曲水流觞。","据说联络部的前辈们每年冬至都会在这座楼前聚一次，写字、温酒、分饺子。"],
   once:false,enabled:true},
  {id:"qiaoqiao",name:"此处有蹊跷",x:200,y:520,radius:24,image:"assets/qiaoqiao.png",
   title:"此处有蹊跷",
   lines:["钻进松林深处，雪地上有一串不属于任何人的脚印……","脚印尽头是一坛去年藏下的冬酿！浑身忽然充满了力气。"],
   once:true,enabled:true,
   effect(game,player){game.buff(player,"haste",3,1.5);game.notify(player.slot+"P 脚下生风 · 疾行 3 秒");}}
);
