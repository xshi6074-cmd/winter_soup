(() => {
  "use strict";
  const A=Feast.art,W=Feast.level.width,H=Feast.level.height;
  const {left,top}=Feast.level,right=left+W,bottom=top+H;
  const snow=["#dce7eb","#d2e0e8","#cbdbe6","#bccfdf","#aec4d8"];
  function pine(g,x,y,size,seed){
    const rand=A.rand(seed);
    g.at(x,y,()=>{
      g.e(3,0,14,4,"#8da6bb");g.e(1,0,9,3,"#9bb2c5");
      g.r(-3,-12,6,13,"#4b5157");g.r(-1,-10,2,10,"#827765");g.r(-6,0,12,2,"#d6e2e9");
      const tiers=[[0,-40,7,16],[0,-34,11,19],[0,-26,14,20],[0,-17,17,18]].reverse();
      for(const [,top,rad,ht] of tiers){
        const mid=top+ht,tip=-1;
        const pts=[[tip,top],[-4,top+5],[-3,top+6],[-rad*.63,top+ht*.58],[-rad*.5,top+ht*.63],[-rad,mid-3],[-rad+1,mid],[-rad*.62,mid-1],[-rad*.56,mid+2],[-rad*.27,mid],[0,mid+4],[3,mid+2],[6,mid+3],[8,mid],[rad-1,mid+1],[rad,mid-2],[rad*.65,top+ht*.58],[rad*.72,top+ht*.57],[3,top+5]];
        g.p(pts,"#334f61");
        g.p([[tip,top+1],[-4,top+5],[-3,top+6],[-rad*.72,top+ht*.67],[-rad*.5,top+ht*.63],[-rad+1,mid-3],[-rad*.7,mid-3],[-rad*.5,mid],[-rad*.24,mid-3],[0,mid],[3,mid-2],[rad*.62,mid],[rad*.53,mid-4],[rad-1,mid-2],[4,top+6]],"#557488");
        g.p([[tip,top],[-4,top+4],[-3,top+5],[-rad*.75,top+ht*.61],[-rad*.53,top+ht*.58],[-rad+2,mid-5],[-rad*.58,mid-6],[-rad*.45,mid-4],[-rad*.22,mid-6],[-1,mid-3],[2,mid-6],[6,mid-4],[rad*.57,mid-6],[rad-2,mid-4],[rad*.55,top+ht*.55],[3,top+5]],"#9db7c9");
        g.p([[tip,top-1],[-4,top+4],[-3,top+5],[-rad*.75,top+ht*.61],[-rad*.48,top+ht*.58],[-rad+3,mid-6],[-rad*.52,mid-8],[-rad*.48,mid-6],[-1,mid-9],[1,mid-7],[4,mid-9],[rad*.6,mid-7],[4,top+6]],"#e5edf0");
        g.r(-2,top+1,3,1,"#f8f7e9");g.r(-rad*.6,mid-5,3,1,"#cddce5");
        for(let j=0;j<5;j++){const a=Math.floor((rand()-.5)*rad*1.1);g.r(a,mid-2+Math.floor(rand()*2),2,1,"#688797");}
      }
    },size);
  }
  function shrub(g,x,y,seed){
    const rand=A.rand(seed);
    g.e(x+1,y+1,8,2,"#99b1c5");
    for(let i=0;i<5;i++){const a=x-6+i*3,b=y-Math.floor(rand()*4);
      g.e(a,b,4,3,"#597488");g.e(a-1,b-2,3,1,"#d7e5e9");if(i%2===0){g.r(a,b,2,2,"#a94e50");g.r(a,b,1,1,"#e99d80");}}
  }
  function rocks(g,x,y,n=1){
    g.at(x,y,()=>{g.e(1,1,7,2,"#a2b8c9");g.p([[-7,0],[-5,-4],[-1,-6],[3,-6],[7,-2],[6,1],[-4,2]],"#8498aa");
      g.p([[-6,-2],[-3,-5],[1,-6],[4,-5],[6,-3],[2,-2],[-1,-3],[-3,-1]],"#e3ebef");},n);
  }
  function fence(g,x,y,n){
    for(let i=0;i<n;i++){const px=x+i*13;g.r(px,y-7,13,2,"#647687");g.r(px,y-8,13,1,"#d4e3e9");g.r(px,y-3,13,1,"#788897");}
    for(let i=0;i<=n;i++){const px=x+i*13;g.r(px-2,y-11,4,13,"#667382");g.r(px-2,y-10,1,11,"#8894a0");g.r(px-3,y-12,6,3,"#d6e2e8");}
  }
  function lamp(g,x,y,large=false){
    const h=large?33:23;
    A.shadow(g,x,y,5,2);g.r(x-2,y-h,3,h,"#5c5150");g.r(x-2,y-h,1,h-2,"#9b7a62");g.r(x-4,y-2,7,3,"#738094");g.r(x-4,y-3,7,1,"#d3dee5");
    g.r(x-3,y-h-2,13,3,"#574c4f");g.r(x-3,y-h-3,14,2,"#e2e6df");
    A.lantern(g,x+7,y-h+2,large?.85:.65);
  }
  // Small snow-roofed house; flip mirrors door and window.
  function hut(g,x,y,flip=1){
    g.at(x,y,()=>{
      g.e(2,1,26,5,"#9fb3c5");
      g.r(-21,-16,42,17,"#63504a");g.r(-19,-15,38,15,"#8a6b52");
      for(let a=-19;a<19;a+=6)g.r(a,-15,1,14,"#77604c");
      g.r(flip>0?-14:7,-12,7,13,"#4a3a35");g.r(flip>0?-13:8,-11,5,5,"#c98d54");g.r(flip>0?-14:7,-12,7,2,"#d5ac7e");
      g.r(flip>0?5:-12,-11,7,7,"#7a5a42");g.r(flip>0?6:-11,-10,5,5,"#f3be6d");g.r(flip>0?7:-10,-9,3,2,"#ffe4a0");
      g.r(-23,-18,46,3,"#755248");g.r(-21,-17,42,1,"#d9a86b");
      roof(g,0,-25,54,11);
      A.lantern(g,flip>0?17:-17,-12,.5);
      g.r(-17,1,34,2,"#c7d5df");
    });
  }
  // Lantern string sags between two anchor points (rooflines, posts).
  function lightString(g,x0,y0,x1,y1){
    const n=Math.round(Math.hypot(x1-x0,y1-y0));
    for(let i=0;i<=n;i++){
      const t=i/n,x=Math.round(x0+(x1-x0)*t),y=Math.round(y0+(y1-y0)*t+Math.sin(t*Math.PI)*Math.min(9,n*.09));
      g.r(x,y,1,1,"#697587");
      if(i%26===13)A.lantern(g,x,y+2,.45);
    }
  }
  function roof(g,x,y,width,depth){
    const w=width/2;
    g.at(x,y,()=>{
      const edge=[[-w-3,depth-6],[-w+3,depth-4],[-w+12,depth-4],[-w+20,0],[w-20,0],[w-13,depth-5],[w-4,depth-5],[w+3,depth-8],[w+2,depth-2],[w-6,depth+2],[w-17,depth+4],[-w+17,depth+4],[-w+4,depth+2],[-w-3,depth-1]];
      g.p(edge,"#394b60");
      g.p([[-w-1,depth-6],[-w+11,depth-5],[-w+20,0],[w-20,0],[w-11,depth-5],[w,depth-7],[w-1,depth-3],[w-13,depth],[-w+14,depth],[-w+2,depth-3]],"#738ca4");
      g.p([[-w+3,depth-7],[-w+12,depth-8],[-w+20,-1],[w-20,-1],[w-12,depth-8],[w-3,depth-8],[w-13,depth-4],[w-19,depth-3],[-w+17,depth-3],[-w+7,depth-5]],"#c5d6e3");
      for(let a=-w+18;a<=w-18;a+=6){
        const shift=Math.round((a/w)*5);
        g.l(a-shift,1,a,depth-4,"#98afc3",2);g.l(a-shift-1,1,a-2,depth-5,"#e3e9ed");
        g.r(a-1,depth,4,2,"#5f748c");g.r(a,depth,2,1,"#a6bdce");
      }
      g.p([[-w+15,-5],[-w+22,-2],[w-22,-2],[w-15,-6],[w-16,-1],[w-23,2],[-w+23,2],[-w+16,0]],"#566b81");
      g.r(-w+24,-3,width-48,2,"#e6eaeb");g.r(-w+17,-5,4,2,"#dce6ea");g.r(w-21,-5,4,2,"#dce6ea");
    });
  }
  function pavilion(g,x,y){
    g.at(x,y,()=>{
      g.e(3,1,59,6,"#a3b7c9");g.r(-50,-3,101,6,"#8191a4");g.r(-52,-4,105,3,"#d3dee4");g.r(-42,-25,84,21,"#725c55");
      g.r(-40,-25,80,18,"#443e43");
      for(let i=0;i<4;i++){
        const a=-37+i*20;
        g.r(a,-25,15,18,"#9d6546");g.r(a+2,-24,11,14,"#f3be6d");g.r(a+3,-23,8,5,"#ffe4a0");
        g.r(a+7,-24,1,15,"#936b4f");g.r(a+2,-18,11,2,"#986545");g.r(a+2,-12,11,1,"#bc844e");
        g.r(a,-8,15,3,"#815248");
      }
      for(const a of [-45,-24,20,42]){g.r(a,-29,5,25,"#743e3d");g.r(a+1,-28,2,23,"#b86250");g.r(a-1,-6,7,2,"#d5ac7e");}
      g.r(-9,-22,18,19,"#633f3b");
      for(const a of [-8,1]){g.r(a,-21,7,16,"#934e43");g.r(a+1,-20,5,8,"#e3aa63");g.r(a+3,-20,1,8,"#965948");g.r(a+1,-17,5,1,"#965948");g.r(a+1,-10,5,4,"#80433d");}
      g.r(-3,-11,2,2,"#edcc87");g.r(2,-11,2,2,"#edcc87");
      g.r(-48,-31,96,5,"#755248");g.r(-42,-29,82,1,"#d9a86b");
      roof(g,0,-51,110,18);
      g.r(-16,-33,32,12,"#65473f");g.r(-15,-32,30,10,"#d2a66c");g.r(-14,-31,28,8,"#384449");
      // The two tiny characters on the wooden plaque read 冬至.
      const glyphs=[["0011000","0111100","1010010","0111100","1000011","0011000","0001100"],["1111111","0010100","0100010","1111111","0001000","0111110","1111111"]];
      glyphs.forEach((ch,i)=>ch.forEach((row,j)=>[...row].forEach((v,k)=>{if(v==="1")g.r(-9+i*12+k,-31+j,1,1,"#f3d295");})));
      A.lantern(g,-48,-27,.81);A.lantern(g,48,-27,.81);
      for(const a of [-1,1]){g.r(a*49-2,-17,4,13,"#a94545");g.r(a*49-1,-15,1,9,"#edbb73");}
      g.r(-17,0,34,3,"#a4b5c3");g.r(-20,3,40,2,"#e1e8e9");
    });
  }
  function tinyBowl(g,x,y){g.e(x,y+1,6,3,"#505f68");g.e(x,y,6,2,"#bac5be");g.e(x,y-1,4,1,"#f3dfbb");}
  function jar(g,x,y,s=1){g.at(x,y,()=>{g.e(0,-4,4,5,"#8e634d");g.r(-2,-10,4,4,"#d49f6b");g.r(-3,-11,6,2,"#a44a46");g.r(-2,-5,4,4,"#d79963");g.r(-1,-4,2,2,"#ad4e47");},s);}
  function stall(g,x,y,style){
    const colors=[["#ab5050","#ce6d60","#7d4348","#e9ac86"],["#498380","#73a69a","#415e68","#bed3b6"],["#b5844b","#dab46d","#80634b","#f1d291"]][style];
    g.at(x,y,()=>{
      g.e(3,1,36,6,"#9aaec0");g.r(-29,-28,58,26,"#5b4b48");g.r(-27,-27,54,23,"#a37e61");g.r(-25,-27,50,17,"#5a4b47");
      g.r(-24,-24,46,3,"#704e41");g.r(-22,-22,40,13,"#8a634d");
      for(let i=-22;i<24;i+=8){g.r(i,-23,1,13,"#755a4b");g.r(i+1,-22,1,11,"#a77e5a");}
      g.r(-24,-11,48,9,colors[0]);for(let i=-21;i<24;i+=11)g.r(i,-10,1,7,colors[2]);
      for(const a of [-30,27]){g.r(a,-35,4,37,"#675045");g.r(a+1,-30,1,29,"#bb9371");g.r(a-1,0,6,2,"#bfcad0");}
      // The stall keeper stands behind the counter.
      g.r(-5,-24,8,7,"#504044");g.r(-4,-22,7,6,"#edbb91");g.r(-6,-25,10,3,style===1?"#e6cec0":"#4a4547");g.r(-3,-23,6,1,"#59474b");g.r(1,-21,1,1,"#50424c");g.r(-5,-16,10,7,colors[1]);g.r(-2,-16,4,6,"#e7d8b9");
      g.r(-33,-8,66,8,"#846348");g.r(-34,-10,68,4,"#d5b58a");g.r(-33,-10,66,1,"#f0d6a6");g.r(-28,-6,56,4,colors[0]);g.r(-28,-2,56,1,colors[2]);
      if(style===0){
        for(const a of [-15,12]){g.e(a,-12,8,3,"#a1734a");g.r(a-7,-13,15,2,"#bd8b58");g.e(a,-14,7,2,"#e7bf83");for(const k of [-3,1,4])g.e(a+k,-15,2,1,"#fff0c9");}
      }else if(style===1){tinyBowl(g,-16,-12);tinyBowl(g,12,-11);g.r(20,-18,5,7,"#d6b881");g.l(22,-19,23,-23,"#e8cc96");}
      else{jar(g,-18,-10,.85);jar(g,-9,-9,.72);jar(g,13,-10,.95);jar(g,22,-9,.68);}
      g.p([[-33,-27],[-28,-42],[25,-42],[34,-29],[34,-24],[-33,-24]],colors[2]);
      g.p([[-33,-29],[-27,-41],[25,-41],[34,-29]],colors[0]);
      for(let a=-25;a<25;a+=12){
        g.p([[a,-40],[a+5,-40],[a+6,-30],[a-2,-30]],colors[1]);g.l(a,-39,a-3,-30,colors[3]);
      }
      g.r(-34,-29,69,2,colors[3]);
      for(let i=0;i<8;i++){const a=-33+i*8;g.r(a,-27,8,4,i%2?colors[1]:colors[0]);g.r(a+1,-23,6,2,i%2?colors[0]:colors[2]);}
      g.p([[-30,-41],[-25,-44],[-15,-44],[-13,-43],[3,-44],[12,-43],[25,-44],[29,-40],[18,-40],[13,-38],[6,-39],[2,-38],[-5,-40],[-17,-39],[-21,-40]],"#dbe6e9");
      g.r(-31,-41,5,2,"#a9c0d0");g.r(23,-41,6,2,"#a9c0d0");
      A.lantern(g,-31,-20,.54);A.lantern(g,31,-20,.54);
      // Little shop banners and supplies give the three kitchens distinct silhouettes.
      const signX=style===1?38:-41;
      g.r(signX,-34,2,34,"#76604e");g.r(signX-1,-36,11,2,"#855e48");
      g.p([[signX+2,-34],[signX+9,-34],[signX+9,-19],[signX+6,-21],[signX+2,-18]],colors[0]);
      g.r(signX+3,-32,5,1,colors[3]);g.r(signX+4,-29,3,2,"#f1dcaf");g.r(signX+5,-26,2,4,"#edd0a3");
      if(style===0){g.r(36,-7,10,8,"#77675e");g.r(38,-4,6,4,"#8e5146");g.r(40,-3,3,3,"#ffc879");g.e(41,-8,7,3,"#4e5860");g.e(41,-9,6,2,"#b7b7a5");g.e(41,-10,4,1,"#e9d4ab");}
      if(style===1){for(const [a,b] of [[-45,-3],[-40,-2],[-43,-6]]){g.r(a,b-2,8,4,"#8e694b");g.r(a+1,b-2,6,1,"#b69770");g.r(a,b-1,2,2,"#d7b78a");}}
      if(style===2){jar(g,36,1,1.05);jar(g,42,0,.72);}
    });
  }
  function stool(g,x,y){g.r(x-3,y,2,5,"#755446");g.r(x+2,y,2,5,"#755446");g.e(x,y,5,2,"#794e3f");g.e(x,y-1,5,2,"#bb845c");g.r(x-2,y-3,5,1,"#d5ae7e");}
  function table(g,x,y,served){
    g.at(x,y,()=>{
      g.e(3,3,35,11,"#9aa9b6");
      stool(g,-24,-11);stool(g,20,-12);stool(g,-32,6);stool(g,30,6);
      g.r(-21,-2,5,13,"#624b42");g.r(16,-2,5,13,"#624b42");g.r(-21,1,2,9,"#9e6e51");g.r(16,0,2,10,"#a37451");
      g.e(0,-4,31,13,"#624b43");g.e(0,-6,31,13,"#b27855");g.e(0,-8,31,12,"#e0b080");g.e(0,-8,28,10,"#cc976d");g.e(0,-9,26,9,"#dab085");
      g.p([[-13,-18],[-1,-20],[13,1],[9,6],[1,7],[0,0]],"#a24c48");g.l(-10,-17,4,2,"#e1a56f");g.l(-3,-18,10,1,"#e1a56f");g.r(3,4,7,1,"#e5bd7b");
      for(const [a,b] of [[-20,-7],[19,-9],[-11,-15],[12,-1]]){
        g.e(a,b,4,2,"#7f8480");g.e(a,b-1,4,1,"#eee1c1");g.r(a+5,b-1,4,1,"#976948");
      }
      g.e(0,-9,8,3,"#755448");g.r(-7,-14,15,5,"#b78249");g.e(0,-14,8,3,"#f3cf8c");g.e(0,-14,6,2,"#a07e51");
      for(const a of [-3,0,4]){g.e(a,-15+(a===0?-1:0),2,1,"#f4e2b6");}g.r(-6,-11,12,1,"#e7b574");
      for(let i=0;i<served;i++){if(i===2)jar(g,10,-9,.6);else tinyBowl(g,-9+i*15,-7-i*6);}
      stool(g,-16,11);stool(g,16,12);
    });
  }
  function snowman(g,x,y){
    A.shadow(g,x,y,9,3);g.e(x,y-5,7,7,"#aac2d2");g.e(x-1,y-6,6,6,"#edf0ef");g.e(x,y-16,5,5,"#d4e0e6");g.e(x-1,y-17,4,4,"#f0f1e9");
    g.r(x-4,y-13,9,2,"#bc6359");g.r(x+2,y-12,2,5,"#ad514f");g.r(x-3,y-17,1,1,"#526174");g.r(x+2,y-17,1,1,"#526174");g.r(x,y-15,4,1,"#ce9165");g.r(x,y-6,1,2,"#6f7784");g.l(x-5,y-8,x-10,y-12,"#867063");g.l(x+5,y-9,x+9,y-14,"#867063");g.r(x-5,y-21,9,2,"#535b71");g.r(x-3,y-25,6,4,"#414f69");
  }
  function ground(){
    const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
    const g=new A.Pixels(canvas.getContext("2d")),rand=A.rand(1222);
    g.c.translate(-left,-top);
    g.r(left,top,W,H,"#c9dbe6");
    for(let i=0;i<W*H/2300;i++){
      const x=left+rand()*W,y=top+rand()*H,rx=4+rand()*18;
      g.e(x,y,rx,1+rand()*3,["#c5d6e3","#cfdee7","#c4d6e2","#d4e1e8"][i%4]);
    }
    // Paved paths: a north-south axis through the plaza, a stall street, and a branch to the side tables.
    const path=(x,y)=>Math.abs(x-512)<15+(y>360?(y-360)/90:0) ||
      (x>=-282&&x<=1314&&Math.abs(y-258)<9) ||
      (x>=-282&&x<=1290&&Math.abs(y-460)<9) ||
      (x>=-282&&x<=1280&&Math.abs(y-750)<9) ||
      (x>=-282&&x<=1200&&Math.abs(y+44)<10) ||
      (y>=-44&&y<=750&&Math.abs(x+282)<9) ||
      (y>=-44&&y<=258&&Math.abs(x-282)<9) ||
      (y>=258&&y<=750&&Math.abs(x-1100)<10) ||
      (y>=460&&y<=750&&Math.abs(x-760)<9) ||
      (Math.pow((x-512)/95,2)+Math.pow((y-360)/42,2)<1);
    const c=g.c;
    for(let y=top+30;y<bottom;y++){for(let x=left+30;x<right-30;x++){if(path(x,y)){g.r(x,y,1,1,"#a4b7c9");}else if(path(x,y-2)){g.r(x,y,1,1,"#b6c9d8");}}}
    c.save();c.beginPath();
    for(let y=top+31;y<bottom;y++){let start=null;for(let x=left+29;x<=right-29;x++){const yes=path(x,y);if(yes&&start===null)start=x;if(!yes&&start!==null){c.rect(start,y,x-start,1);start=null;}}}
    c.clip();
    for(let y=top+28,j=0;y<bottom;y+=5,j++){
      for(let x=left-16+(j%2)*8;x<right;x+=16){
        const tint=["#b7c7d3","#beccd7","#b0c1d0","#c4d1da","#b9c9d5"][Math.floor(rand()*5)];
        g.r(x+1,y,14,4,tint);g.r(x+2,y,11,1,"#c8d6de");if(rand()<.24)g.r(x+2,y+2,6,1,"#dbe5e8");
      }
    }c.restore();
    for(let i=0;i<W*H/350;i++){
      const x=left+Math.floor(rand()*W),y=top+Math.floor(rand()*H);if(path(x,y))continue;
      g.r(x,y,rand()>.8?3:1,1,["#e5eef1","#dde7eb","#b6cbd9","#b9cedc"][i%4]);
      if(i%21===0){g.r(x+1,y-1,2,1,"#a8bdcd");g.r(x-2,y,2,1,"#e5eef1");}
    }
    for(const [x,y,dx,dy,count] of [[480,300,2,2,9],[560,440,3,1,8],[300,430,2,-2,8],[700,270,3,-1,7],[160,360,2,2,6],[850,380,-2,2,6]]){
      for(let k=0;k<count;k++){let a=x+k*dx+(k%2?2:-1),b=y+k*dy;g.r(a,b,2,1,"#a5bdce");g.r(a,b+1,2,1,"#e4eced");}
    }
    // Shallow frozen pond in the south-west, bordered by powder and a few reeds.
    g.e(140,545,32,13,"#dce7e9");g.e(140,544,30,12,"#a5bdcf");g.e(141,545,28,10,"#87afc4");g.e(142,546,25,8,"#9bbfcf");
    for(let i=0;i<18;i++){const a=(rand()-.5)*40,b=(rand()-.5)*9;g.r(141+a,545+b,3+rand()*6,1,"#bad5df");}
    g.l(127,540,136,544,"#7ea8be");g.l(136,544,132,547,"#80adbf");g.l(136,544,146,545,"#82adbf");
    for(let i=0;i<7;i++){let x=116+i*2,y=548+rand()*4;g.l(x,y,x-1,y-5-rand()*3,"#9a916e");}
    for(const {x,y,rx,ry} of Feast.level.ponds){
      g.e(x,y,rx+3,ry+3,"#e4edf0");g.e(x,y,rx+1,ry+1,"#a0b8c8");
      g.e(x,y,rx,ry,"#86afbf");g.e(x+2,y+1,rx-4,ry-3,"#9bbfcb");
      for(let i=0;i<12;i++){
        const a=x+(rand()-.5)*rx*1.3,b=y+(rand()-.5)*ry;
        g.r(a,b,4+rand()*6,1,"#c5dde2");
      }
      for(let i=0;i<5;i++){
        const a=x-rx*.63+i*2,b=y+ry*.76;
        g.l(a,b,a-2,b-4-i%3,"#988467");
      }
    }
    // Laid-out runners at each shop entrance.
    for(const item of Feast.items){const {x,y}=item;g.p([[x-14,y-5],[x+14,y-5],[x+16,y+2],[x-16,y+2]],"#9baebc");g.r(x-13,y-4,27,5,"#b7a58f");g.r(x-11,y-3,23,1,"#d2c0a6");}
    // Reflected lantern light on the snow stays underneath the scenery.
    for(const [x,y] of [[470,330],[554,330],[190,292],[834,292],[270,432],[754,432],[490,540],[534,540],[350,180],[674,180]]){
      const glow=c.createRadialGradient(x+6,y-2,0,x+6,y-2,17);
      glow.addColorStop(0,"#ffe3a455");glow.addColorStop(1,"#ffe3a400");c.fillStyle=glow;c.fillRect(x-12,y-20,36,36);
    }
    return canvas;
  }
  A.makeScene=()=>{
    const objects=[];
    const add=(x,y,fn)=>objects.push({x,y,draw:g=>fn(g,x,y)});
    const rand=A.rand(321);
    // Evergreen border along the north edge, layered front-to-back with the actors.
    for(let i=0;i<Math.ceil(W/24)+1;i++){const x=left+i*24-9,y=top+20+rand()*16;add(x,y,(g,x,y)=>pine(g,x,y,.7+(i%4)*.1,72+i));}
    for(const [x,y] of [[-352,52],[-318,168],[-178,322],[-347,417],[-94,574],[-355,815],[36,-84],[597,-80],[955,-75],[1324,-62]]){
      add(x,y,(g,x,y)=>pine(g,x,y,.95,Math.abs(x*y)));add(x+20,y+6,(g,x,y)=>shrub(g,x,y,x));
    }
    for(const [x,y] of [[-262,248],[-264,469],[-260,734],[-90,-32],[490,-31],[972,-32]])add(x,y,(g,x,y)=>lamp(g,x,y,false));
    // Dense groves: the south-west grove hides an easter egg among the trees, the north-east grove fills the corner.
    for(const [x,y,n] of [[76,452,.95],[112,440,1.1],[62,496,1.2],[168,466,.85],[312,516,1.05],[250,548,.9],[196,584,1.15],[128,576,1],[82,556,.9],[262,580,.8],[52,536,1.05],[156,462,.75]]){
      add(x,y,(g,x,y)=>pine(g,x,y,n,Math.round(x*y)));
    }
    for(const [x,y,n] of [[856,118,.9],[900,104,1.15],[946,128,1],[872,158,.8],[922,168,1.2],[968,186,.95],[836,146,.7],[950,90,.85]]){
      add(x,y,(g,x,y)=>pine(g,x,y,n,Math.round(x*y)));
    }
    for(const [x,y,n] of [[64,108,.9],[104,92,1.1],[146,108,.8],[52,150,1.05],[170,84,.75]]){
      add(x,y,(g,x,y)=>pine(g,x,y,n,Math.round(x*y)));
    }
    // Scattered edge trees keep the field from feeling bare.
    for(const [x,y,n] of [[16,300,.93],[8,400,1.1],[1010,240,1.12],[1004,360,1.25],[1012,470,.95],[12,590,1.16],[60,624,1.05],[340,632,.78],[620,634,.94],[900,626,1.08],[700,630,.85],[380,150,.8],[640,150,.8]]){
      add(x,y,(g,x,y)=>pine(g,x,y,n,Math.round(x*y)));
    }
    for(const [x,y,n] of [[210,150,5],[660,150,8],[920,150,4],[40,420,3],[120,616,5],[760,614,6],[430,618,4]]){
      add(x,y,(g,x,y)=>fence(g,x,y,n));
    }
    for(const [x,y] of [[300,180],[420,150],[620,150],[760,190],[60,330],[950,300],[90,430],[960,450],[320,520],[830,540],[420,470],[610,470],[700,300],[330,300]])add(x,y,(g,x,y)=>shrub(g,x,y,x));
    for(const [x,y,n] of [[240,170,.7],[790,165,.55],[940,260,.7],[320,580,.65],[700,580,.65],[60,240,.55],[960,520,.65],[250,350,.5],[780,350,.5]])add(x,y,(g,x,y)=>rocks(g,x,y,n));
    for(const [x,y,big] of [[470,330,1],[554,330,1],[190,292,0],[834,292,0],[270,432,1],[754,432,1],[490,540,0],[534,540,0],[350,180,1],[674,180,1]])add(x,y,(g,x,y)=>lamp(g,x,y,big));
    add(512,300,pavilion);
    for(const house of Feast.level.scenicHouses)add(house.x,house.y,hut);
    for(const venue of Feast.venues){
      add(venue.x,venue.y,(g,x,y)=>{
        g.r(x-34,y-29,68,30,"#614c47");g.r(x-32,y-27,64,26,"#9b7760");
        const accent={forum:"#a55543",cinema:"#4c516e",farm:"#647b54",mind:"#4e7882",meixx:"#a63c3c"}[venue.id];
        g.r(x-30,y-24,60,20,accent);
        for(const dx of [-23,14]){
          g.r(x+dx,y-19,10,10,"#e9c385");g.r(x+dx+4,y-19,2,10,"#796654");
        }
        g.r(x-6,y-19,12,20,"#423d42");g.r(x-5,y+1,11,3,"#ddcfb1");
        roof(g,x,y-47,80,16);
        if(venue.id==="forum"){
          for(const dx of [-35,29]){g.r(x+dx,y-15,8,13,"#f3ddad");g.r(x+dx+1,y-13,6,2,"#bb6353");}
        }else if(venue.id==="cinema"){
          g.r(x-19,y-29,38,6,"#d6a56d");
          for(let i=-16;i<18;i+=5)g.r(x+i,y-27,2,2,"#fff1b6");
        }else if(venue.id==="mind"){
          g.r(x-12,y-32,24,9,"#e8d8ac");
          g.l(x-8,y-29,x,y-29,"#46767a");g.l(x-2,y-26,x+6,y-26,"#46767a");
        }else if(venue.id==="farm"){
          for(const dx of [29,36]){g.l(x+dx,y-10,x+dx-3,y+3,"#79664a");g.r(x+dx-5,y+2,5,2,"#617783");}
        }else{
          // meixx office: round red sign with a pale smiling face above the door.
          g.e(x+22,y-36,7,7,"#c0392b");g.e(x+22,y-37,4,4,"#f3e2c8");
          g.r(x+20,y-38,1,1,"#7a2e2e");g.r(x+24,y-38,1,1,"#7a2e2e");g.r(x+20,y-35,5,1,"#7a2e2e");
        }
        A.lantern(g,x-10,y-22,.55);
      });
      add(venue.x-48,venue.y+13,(g,x,y)=>lamp(g,x,y,false));
    }
    for(const [x,y] of [[1070,185],[1190,320],[1340,365],[1195,565],[1360,640],[655,830],[920,810],[405,805]]){
      add(x,y,(g,x,y)=>pine(g,x,y,1,x+y));add(x+17,y+7,(g,x,y)=>shrub(g,x,y,x));
    }
    // Side halls flank the plaza; small houses anchor the ends of the stall street.
    add(360,322,(g,x,y)=>hut(g,x,y,1));add(664,322,(g,x,y)=>hut(g,x,y,-1));
    add(112,200,(g,x,y)=>hut(g,x,y,1));add(912,200,(g,x,y)=>hut(g,x,y,-1));
    add(190,240,(g,x,y)=>stall(g,x,y,0));add(834,240,(g,x,y)=>stall(g,x,y,1));add(512,560,(g,x,y)=>stall(g,x,y,2));
    add(880,470,snowman);
    for(const pond of Feast.level.ponds){
      const {x,y,rx,ry}=pond;
      add(x-rx-14,y+4,(g,px,py)=>pine(g,px,py,.84,Math.abs(x)));
      add(x-rx-27,y-3,(g,px,py)=>pine(g,px,py,.68,Math.abs(y)));
      add(x+rx+10,y+ry+6,snowman);
    }
    // Lantern strings hang between rooflines: pavilion to side halls, houses to stalls.
    for(const [x0,y0,x1,y1] of [[133,184,163,199],[861,199,891,184],[381,297,464,274],[560,274,643,297]]){
      objects.push({x:x0,y:Math.max(y0,y1),raw:true,draw:g=>lightString(g,x0,y0,x1,y1)});
    }
    return {ground:ground(),objects,table};
  };
})();
