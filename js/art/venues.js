(() => {
  "use strict";
  const A=Feast.art;
  // Scene illustrations share a 320 × 176 logical pixel grid.
  function student(g,x,y,coat,pose="seated",face=1){
    g.at(x,y,()=>{
      g.e(0,1,9,2,"#40414c");
      if(pose==="seated"){
        g.r(-7,-6,13,2,"#a77352");g.r(-6,-4,2,6,"#674f47");g.r(4,-4,2,6,"#674f47");
        g.r(2,-7,8,3,"#34404f");g.r(7,-5,3,6,"#34404f");
      }else{g.r(-4,-7,3,8,"#414657");g.r(2,-6,3,7,"#394253");}
      const lean=pose==="planting"?4:0;
      g.p([[-5,-16],[3+lean,-17],[6+lean,-13],[5,-6],[-5,-6]],coat);
      g.r(3+lean,-13,3,5,coat);g.r(5+lean,-10,3,2,"#e9bb94");
      g.r(-4+lean,-23,9,7,"#503e45");g.r(-3+lean,-21,8,6,"#e3b38f");
      g.r(-4+lean,-24,8,4,"#463e43");g.r(3+lean,-20,1,1,"#503e45");
      g.r(-3+lean,-16,7,2,"#e4bd80");
      if(pose==="planting"){g.l(6,-9,10,-4,"#e8bf94",2);g.l(11,-2,13,-7,"#759651");}
    },face,1);
  }
  function poster(g,x,y,theme){
    g.r(x+2,y+2,43,47,"#816b60");g.r(x,y,43,46,"#f3dfb9");
    g.r(x+3,y+3,37,5,theme);g.r(x+5,y+11,16,2,"#837b73");
    g.r(x+5,y+16,19,14,"#d4c7ac");
    g.l(x+7,y+27,x+12,y+20,theme,2);g.l(x+12,y+20,x+18,y+23,theme,2);g.l(x+18,y+23,x+22,y+18,theme,2);
    for(let line=0;line<4;line++)g.r(x+27,y+16+line*4,10-line%2*3,1,"#8b837b");
    g.r(x+5,y+34,29,1,"#a09584");g.r(x+5,y+37,20,1,"#a09584");
    for(let i=0;i<3;i++)g.r(x+29+i*3,y+40-i%2,2,2,"#c95f48");
  }
  function forum(g){
    g.r(0,0,320,176,"#51657a");g.r(0,22,320,65,"#bea581");g.r(0,87,320,89,"#b89878");
    for(let y=89;y<176;y+=11){g.r(0,y,320,1,"#a1846f");for(let x=(y%2)*27;x<320;x+=54)g.r(x,y,1,11,"#aa8e75");}
    for(const x of [4,105,209,312]){g.r(x,13,5,75,"#744c44");g.r(x+1,13,1,74,"#ad7856");}
    for(let x=0;x<320;x+=20){g.l(x,9+(x%40?2:0),x+20,9+(x%40?0:2),"#403f4d");if(x%60===0)A.lantern(g,x+10,13,.55);}
    poster(g,31,33,"#a95446");poster(g,132,33,"#517e85");poster(g,238,33,"#837096");
    student(g,92,101,"#567981","standing",-1);student(g,224,95,"#a56655","standing");
    student(g,140,125,"#577d8a");student(g,175,124,"#a56757","seated",-1);
    g.e(159,132,31,8,"#7c5343");g.e(159,129,31,8,"#cea676");
    for(const x of [147,158,169]){g.r(x,126,7,4,"#f1dfb0");g.r(x+2,127,3,1,"#b87758");}
    student(g,119,147,"#806483");student(g,200,147,"#6d8465","seated",-1);
    g.r(16,125,61,6,"#9a684c");g.r(20,131,4,13,"#735141");g.r(69,131,4,13,"#735141");
    for(let i=0;i<4;i++){g.r(23+i*11,121,9,4,"#f4dec1");g.r(26+i*11,122,2,2,"#c36957");}
  }
  function pupil(g,x,y,coat,hair,scale=1,raised=false){
    g.at(x,y,()=>{
      g.r(-4,-5,3,6,"#394250");g.r(2,-5,3,6,"#394250");
      g.p([[-7,-9],[-5,-15],[-2,-17],[3,-17],[6,-14],[7,-8],[5,-5],[-5,-5]],coat);
      g.r(-5,-16,10,2,"#b99a7f");g.r(-5,-22,10,7,hair);
      g.r(-3,-24,6,2,hair);g.r(-6,-20,2,3,hair);g.r(4,-20,2,3,hair);
      g.r(-4,-22,6,1,"#796d68");g.r(4,-18,2,2,"#c09c82");
      if(raised){g.l(5,-12,10,-20,coat,3);g.r(10,-24,3,5,"#daba98");}
    },scale);
  }
  function desk(g,x,y,w,lit){
    g.r(x+2,y+3,2,9,"#48535b");g.r(x+w-4,y+3,2,9,"#48535b");
    g.r(x,y,w,4,lit?"#bb916b":"#736356");g.r(x,y,w,1,lit?"#e2be8d":"#a3977e");
    g.r(x+4,y-2,7,2,lit?"#f0dfb2":"#b2b9b2");g.r(x+7,y-2,1,2,"#808c8c");
  }
  function cinema(g){
    // A classroom after dark, viewed from the last row.
    g.r(0,0,320,176,"#626977");g.r(0,63,320,24,"#515e64");g.r(0,87,320,89,"#54555b");
    for(let y=92;y<176;y+=13)g.r(0,y,320,1,"#4b4e55");
    for(const x of [6,38,70]){
      g.r(x,14,30,54,"#313a48");g.r(x+2,16,26,49,"#253347");
      if(x===38)g.e(x+19,25,3,3,"#aab8be");
      const ridge=x===38?4:0;
      g.p([[x+2,54-ridge],[x+9,48+ridge],[x+19,51-ridge],[x+27,44+ridge],[x+27,63],[x+2,63]],"#778697");
      g.l(x+2,54-ridge,x+9,48+ridge,"#bbc9d1");g.l(x+9,48+ridge,x+19,51-ridge,"#b0c1ce");
      for(let i=0;i<7;i++)g.r(x+4+(i*11)%23,20+(i*13)%28,1,1,"#b7c7d1");
      g.r(x+14,16,2,50,"#414b55");g.r(x+2,39,26,2,"#49545f");g.r(x-1,66,32,3,"#a5a3a0");
    }
    // The digital panel sits inside a chalkboard with its chalk rail still visible.
    g.r(111,17,183,51,"#a49c8b");g.r(113,19,179,47,"#304e4e");
    g.r(158,19,89,46,"#202a34");g.r(161,22,83,39,"#708397");
    g.e(217,32,5,5,"#efdcaf");g.p([[161,53],[176,40],[194,51],[211,35],[232,48],[243,41],[243,61],[161,61]],"#a0b6c3");
    g.p([[161,57],[181,49],[203,57],[221,48],[243,53],[243,61],[161,61]],"#546b79");
    g.r(230,63,2,1,"#9bc1be");g.r(110,68,185,3,"#aaa495");g.r(125,66,6,2,"#d5d3bd");
    for(const x of [120,251]){g.r(x,30,17,1,"#91aba0");g.r(x,34,12,1,"#8b9f94");}
    g.r(260,79,43,11,"#695d54");g.r(257,77,49,3,"#9e856d");
    g.r(269,73,14,4,"#41454e");g.r(273,69,9,5,"#374451");
    for(let row=0;row<3;row++){
      const y=98+row*27,w=32+row*4;
      for(let i=0;i<6;i++){
        const x=25+i*47+(i>=3?12:0);
        desk(g,x-w/2,y,w,false);
        pupil(g,x,y+17,["#526578","#745e65","#647474"][(i+row)%3],i%2?"#49404a":"#403e44",.76+row*.09);
        g.r(x-6,y+11,13,4,"#786450");g.r(x-6,y+15,2,4,"#4b5157");g.r(x+5,y+15,2,4,"#4b5157");
      }
    }
  }
  function mind(g){
    // A broad, stepped lecture room with a central aisle and a demonstration at the board.
    g.r(0,0,320,176,"#d4c5ae");g.r(0,58,320,26,"#ae9b83");g.r(0,84,320,92,"#9e8976");
    for(const x of [28,124,222]){g.r(x,4,64,4,"#ada997");g.r(x+2,4,60,2,"#fbefd1");}
    g.r(24,18,226,39,"#786e60");g.r(26,20,222,34,"#42635e");g.r(23,56,228,2,"#eddbb9");
    // Equal-length strokes with opposite arrowheads give the lecture its visual focus.
    for(const [x,dir] of [[50,1],[128,-1]]){
      g.l(x,37,x+40,37,"#eee6c9",2);
      for(const dy of [-6,6]){
        g.l(x,37,x+dir*7,37+dy,"#e0d7b7",2);
        g.l(x+40,37,x+40-dir*7,37+dy,"#e0d7b7",2);
      }
    }
    g.r(265,17,37,39,"#9b9586");g.r(267,19,33,35,"#91a6ae");
    g.r(281,19,2,35,"#d2c8ae");g.r(267,36,33,2,"#d2c8ae");
    student(g,191,75,"#576978","standing",-1);g.l(185,61,175,53,"#637481",3);g.l(175,53,161,41,"#ceab7a");
    g.r(216,64,27,10,"#94725a");g.r(213,61,33,4,"#c49769");g.r(220,57,12,4,"#46545b");
    const coats=["#536f80","#896b75","#638274","#a77560","#697594"];
    for(let row=0;row<4;row++){
      const y=90+row*23,halfAisle=9+row*3;
      g.r(0,y+9,320,2,"#8c7c6e");
      for(let side=0;side<2;side++){
        const start=side===0?5:160+halfAisle;
        const width=155-halfAisle;
        desk(g,start,y,width,true);
        for(let i=0;i<5;i++){
          const x=start+(i+.5)*width/5;
          pupil(g,x,y+14,coats[(i*2+row+side)%5],i%2?"#493f3c":"#55464b",.68+row*.09,row===1&&i===3&&side===1);
          g.r(x-5,y+9,11,3,"#86634e");
        }
      }
    }
  }
  function farm(g){
    g.r(0,0,320,176,"#c1d8d9");g.e(261,22,12,12,"#f5dd9e");
    g.p([[0,61],[0,42],[36,26],[75,43],[128,19],[174,40],[225,23],[268,39],[305,27],[320,33],[320,67]],"#869f97");
    g.p([[0,71],[0,53],[54,39],[99,55],[158,38],[204,54],[266,44],[320,57],[320,80]],"#729484");
    g.r(0,67,320,109,"#aec29b");
    for(const [x,y] of [[23,66],[47,62],[68,68]]){g.r(x,y-11,18,12,"#d5c39c");g.p([[x-3,y-10],[x+7,y-18],[x+20,y-11]],"#697579");g.r(x+7,y-6,4,7,"#746b63");}
    for(let row=0;row<5;row++){
      const y=74+row*20;
      g.r(0,y,320,17,"#93b6ac");g.r(0,y+16,320,4,"#9b916b");
      for(let x=-9+row*4;x<320;x+=19){
        g.r(x+2,y+10,9,1,"#bbd2bc");g.l(x+5,y+11,x+1,y+6,"#658757");g.l(x+5,y+11,x+8,y+5,"#73935a");
      }
    }
    g.p([[221,67],[235,67],[112,176],[78,176]],"#c3aa79");
    g.l(221,68,79,175,"#8f895e",2);
    student(g,142,102,"#6b8495","planting");student(g,186,122,"#ac715b","planting",-1);
    student(g,64,144,"#738755","planting");student(g,247,141,"#927180","standing",-1);
    for(const [x,y] of [[152,117],[214,139],[88,158]]){
      g.e(x,y,8,3,"#796746");g.r(x-7,y-5,14,5,"#ad8a50");g.e(x,y-5,7,2,"#746848");
      for(let i=-4;i<6;i+=3)g.l(x+i,y-5,x+i-2,y-12,"#728748",2);
    }
  }
  // The office keeps its own photo: the red portrait is the room's centerpiece.
  const meixxImg=new Image();meixxImg.src="assets/meixx.jpg";
  const portraitBuf=document.createElement("canvas");
  function portrait(g,x,y,w,h){
    g.r(x-4,y-4,w+8,h+8,"#6e2a2a");g.r(x-2,y-2,w+4,h+4,"#e6cf9d");
    if(meixxImg.complete&&meixxImg.naturalWidth){
      const sw=72,sh=Math.max(1,Math.round(sw*meixxImg.naturalHeight/meixxImg.naturalWidth));
      portraitBuf.width=sw;portraitBuf.height=sh;
      portraitBuf.getContext("2d").drawImage(meixxImg,0,0,sw,sh);
      g.c.drawImage(portraitBuf,x,y,w,h);
    }else{
      g.r(x,y,w,h,"#b03333");g.e(x+w/2,y+h/2-4,11,12,"#f3e2c8");g.r(x+w/2-8,y+h/2+8,16,5,"#f3e2c8");
    }
  }
  function meixx(g){
    // Field office drawn in the farm visit's palette: bright sky, sun, layered hills, seedling rows.
    g.r(0,0,320,176,"#c1d8d9");g.e(263,22,12,12,"#f5dd9e");
    g.p([[0,61],[0,42],[36,26],[75,43],[128,19],[174,40],[225,23],[268,39],[305,27],[320,33],[320,67]],"#869f97");
    g.p([[0,71],[0,53],[54,39],[99,55],[158,38],[204,54],[266,44],[320,57],[320,80]],"#729484");
    g.r(0,67,320,109,"#aec29b");
    for(let row=0;row<3;row++){
      const y=126+row*16;
      for(let x=-9+row*4;x<320;x+=19){
        g.r(x+2,y+8,9,1,"#bbd2bc");g.l(x+5,y+9,x+1,y+4,"#658757");g.l(x+5,y+9,x+8,y+3,"#73935a");
      }
    }
    // dirt path leading to the office deck
    g.p([[140,176],[186,176],[232,108],[204,108]],"#c3aa79");
    g.l(141,175,205,109,"#8f895e",2);
    // wooden deck with a desk
    g.r(56,96,228,13,"#8a6647");g.r(56,96,228,2,"#a9835e");
    for(const x of [66,140,214,276])g.r(x,109,6,22,"#5f4630");
    g.r(96,74,128,8,"#8a6647");g.r(96,74,128,2,"#a9835e");
    g.r(102,82,5,16,"#5f4630");g.r(213,82,5,16,"#5f4630");
    // lit monitor, mug and notes
    g.r(112,46,54,34,"#232733");g.r(115,49,48,27,"#151a24");g.r(117,51,44,23,"#86b6cf");
    for(let i=0;i<5;i++)g.l(120,70-i*4,132+i*7,60-i*3,"#d9ecf5");
    g.r(134,78,10,4,"#232733");
    g.r(182,64,12,10,"#c95f48");g.r(194,66,3,5,"#c95f48");g.r(183,65,10,2,"#8a3f33");
    g.e(188,60,3,2,"#f3efe2");g.e(189,56,2,1,"#f3efe2");
    g.r(202,66,24,6,"#d9b96b");g.r(204,68,20,1,"#7a5c2e");
    for(let i=0;i<3;i++)g.r(146+i*8,66,6,6,i===1?"#f3dd8e":"#e9a08a");
    // bookshelf against the hills
    g.r(60,32,34,64,"#6f4f38");g.r(62,34,30,60,"#50392a");
    const books=["#a95543","#517e85","#c9a45e","#7a6a94","#8a9a6a"];
    for(let row=0;row<3;row++){g.r(63,38+row*20,26,2,"#6f4f38");
      for(let i=0;i<3;i++)g.r(64+i*8,40+row*20-7+(i%2)*2,6,9-(i%2)*2,books[(i+row)%5]);}
    // the red portrait stands on a signboard, watching the field
    g.r(230,40,5,58,"#6f4f38");g.r(266,40,5,58,"#6f4f38");
    portrait(g,228,34,46,54);
    // red rug on the grass
    g.e(160,152,48,10,"#93504a");g.e(160,152,36,7,"#7e3b3b");
  }
  A.drawVenue=(canvas,id)=>{
    const ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;
    ({forum,cinema,farm,mind,meixx})[id](new A.Pixels(ctx));
  };
})();
