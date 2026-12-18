// World is 1024 × 640; the canvas viewport stays 512 × 312 and the camera follows the players.
Feast.level = {
  width:1024, height:640, viewWidth:512, viewHeight:312,
  roundSeconds:240, speed:34, carrySpeed:0.90,
  bounds:{left:30, right:994, top:64, bottom:612},
  edgeHintDistance:12,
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
  woodSpots:[{x:350,y:250},{x:674,y:250},{x:180,y:420},{x:860,y:420},{x:400,y:540},{x:624,y:540}],
  woodLead:3, woodRespawn:5
};
