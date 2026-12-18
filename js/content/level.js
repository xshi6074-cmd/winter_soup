// World coordinates stay fixed when adding streets beyond the original origin.
Feast.level = {
  left:-416, top:-144, width:1856, height:1044, viewWidth:512, viewHeight:312,
  roundSeconds:180, speed:34, carrySpeed:0.90,
  bounds:{left:-386, right:1410, top:-114, bottom:872},
  edgeHintDistance:12,
  ponds:[
    {x:-170,y:540,rx:45,ry:20},{x:1010,y:-87,rx:38,ry:13},
    {x:1280,y:340,rx:46,ry:23},{x:580,y:810,rx:54,ry:20}
  ],
  spawns:[{x:480,y:430},{x:545,y:430}],
  // Dishes can be served at any table in reach.
  tables:[
    {x:512,y:385,reachX:45,reachY:28},
    {x:270,y:465,reachX:45,reachY:28},
    {x:754,y:465,reachX:45,reachY:28}
  ],
  solids:[
    {x:456,y:262,w:112,h:38},
    {x:157,y:210,w:66,h:30}, {x:801,y:210,w:66,h:30},
    {x:479,y:530,w:66,h:30},
    {x:340,y:308,w:40,h:16}, {x:644,y:308,w:40,h:16},
    {x:92,y:186,w:40,h:16}, {x:892,y:186,w:40,h:16},
    {x:484,y:373,w:56,h:20}, {x:242,y:453,w:56,h:20}, {x:726,y:453,w:56,h:20},
    {x:108,y:532,w:64,h:20},
    {x:872,y:460,w:16,h:12}
  ],
  woodLead:3, woodRespawn:5
};
