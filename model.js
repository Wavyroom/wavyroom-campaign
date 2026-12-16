/* Wavyroom. Parametric cutaway for the Studio and Sauna.
   Coordinates in meters, Y up, entry towards +Z. All details are illustrative. */
(() => {
  'use strict';
  const PI = Math.PI, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(v, b));
  const mix = (a,b,k) => a+(b-a)*k;
  const smooth = t => (t=clamp(t),t*t*(3-2*t));
  const shade = (c, f) => c.map(v => Math.round(v*f));
  const wood=[191,145,99], ash=[66,60,55], steel=[36,36,35], edge=[24,25,24], cream=[240,228,201];
  const wall=[225,178,124], shingle=[74,73,72], oak=[180,129,81], glass=[191,207,208];
  const origin=[0,0,0];
  function geometry(kind,purpose='office') {
    const sauna=kind==='sauna', long=kind==='studio';
    const a=long?1.2565:1.25,d=long?2.2015:1.65,porch=sauna?.80:.59,front=d-porch,back=-d;
    const g=[],windows=[],links=[],ridge=-.24, hi=2.751;
    const height=x=>hi+(x-ridge)*(x < ridge ? .70 : -.38);
    const top=x=>hi-(x-ridge)*.38;
    const bottom=.215, sill=.525, lintel=2.04, z0=back+.265,z1=front-(sauna?.50:.63);
    // The painted lining sits just inside the deepest posts. It travels with
    // each panel, so the timber skeleton is visible when the room opens up.
    const lining=.222, paint=[253,253,250], soffit=x=>height(x)-.153;
    const left=.125,right=.976;
    const floor=[0,-.54,0],cap=[0,1.44,0];
    const sides=[[-1.06,.08,0],[1.42,.08,0],[0,.08,-.98],[0,.08,1.40]];
    let group=origin;
    let seed=71729;
    const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const vary=(c,k=.12)=>shade(c,1+(rand()-.5)*k);
    function face(p,c,k=[1,1,1,1],alpha=1) {
      const list=alpha<1?windows:g;
      list.push({p,c,k,alpha,group});
    }
    // A prism, optionally with two different top elevations, e.g. a gable panel.
    function box(x0,y0,z0,x1,y1,z1,c,yt=y1,fade=1) {
      if(x1-x0<.0001||z1-z0<.0001||Math.min(y1,yt)<y0+.0001)return;
      const A=[x0,y0,z0],B=[x1,y0,z0],C=[x1,y0,z1],D=[x0,y0,z1],
            E=[x0,y1,z0],F=[x1,yt,z0],G=[x1,yt,z1],H=[x0,y1,z1];
      // Directional lighting and contact shade at board ends.
      const k=[.94,.94,fade,fade];
      face([D,C,G,H],c,k);
      face([B,A,E,F],shade(c,.79),k);
      face([C,B,F,G],shade(c,.8),k);
      face([A,D,H,E],shade(c,.93),k);
      face([H,G,F,E],shade(c,1.21));
      face([A,B,C,D],shade(c,.50));
    }
    function slope(x0,x1,y0,y1,z0,z1,t,c) {
      const a=[x0,y0,z0],b=[x1,y1,z0],d=[x0,y0,z1],e=[x1,y1,z1];
      const up=v=>[v[0],v[1]+t,v[2]],A=up(a),B=up(b),D=up(d),E=up(e);
      face([D,E,B,A],c);
      face([d,e,E,D],shade(c,.72));
      face([b,a,A,B],shade(c,.64));
      face([e,b,B,E],shade(c,.58));
      face([a,d,D,A],shade(c,.78));
      face([a,b,e,d],shade(c,.47));
    }
    // Finished floor cassette, perimeter trim, recessed footings and entry step.
    group=floor;
    for(let x of [-a+.14,a-.14])for(let z of [back+.12,(front+back)/2,d-.12])
      box(x-.063,.005,z-.063,x+.063,.092,z+.063,edge);
    box(-a,.078,back,a,.193,d,steel);
    box(-a+.09,.19,back+.09,a-.09,.21,front-.05,oak);
    for(let i=0;i<16;i++) {
      const x= -a+.09+i*(a-.09)/8;
      box(x,.209,back+.095,x+(a-.09)/8-.005,bottom,front-.095,vary(wall,.19));
    }
    for(let i=0;i<6;i++)box(-a,.192,front+porch*i/6,a,.214,front+porch*(i+1)/6-.006,vary(ash));
    for(let x of [-a+.17,a-.17])for(let z of [back+.17,front-.17]){
      links.push([[x,bottom,z],floor,[x,bottom,z],origin]);
      links.push([[x,height(x)-.02,z],origin,[x,height(x),z],cap]);
    }
    group=origin;
    // Timber posts, headers and rafters. Their spacing follows each footprint.
    for(let x of [-a+.16,a-.16]) {
      for(let z of [back+.16,front-.16])box(x-.056,bottom,z-.056,x+.056,height(x)-.05,z+.056,wood);
      for(let y of [bottom,height(x)-.14]) box(x-.054,y,back+.10,x+.054,y+.09,front-.1,vary(wood));
      if(x<0)for(let j=1;j<=4;j++){
        const z=mix(back+.16,front-.16,j/5);
        box(x-.036,.29,z-.033,x+.036,height(x)-.14,z+.033,vary(wall));
      }
      else{
        for(let z of [z0-.04,z1+.04])box(x-.05,.29,z-.04,x+.05,lintel+.1,z+.04,wood);
        for(let y of [sill-.08,lintel])box(x-.05,y,z0,x+.05,y+.08,z1,wood);
      }
    }
    for(let z of [back+.16,front-.16]) {
      for(let x of (z>0?[-.77,-.25,left-.06,right+.06]:[-.77,-.25,.25,.77]))
        box(x-.036,bottom,z-.05,x+.036,height(x)-.12,z+.05,vary(wood));
      box(-a+.21,2.015,z-.045,a-.21,2.095,z+.045,wood);
    }
    const n=long?6:4;
    for(let i=0;i<=n;i++) {
      const z=mix(back+.16,front-.16,i/n);
      for(let [l,r] of [[-a+.098,ridge],[ridge,a-.098]])
        slope(l,r,height(l)-.102,height(r)-.102,z-.038,z+.038,.10,vary(wood));
    }
    box(ridge-.05,hi-.13,back+.095,ridge+.05,hi,front-.095,wood);
    // Illustrative furniture follows the selected room plan.
    group=floor;
    if(sauna) {
      for(let i=0;i<2;i++){
        const y=1.07-.39*i,z=back+.24+i*.54;
        for(let k=0;k<6;k++) box(-a+.22,y-.045,z+.09*k,a-.22,y,z+.09*k+.08,vary(wall));
        for(let x of [-.91,0,.91]) box(x-.035,bottom,z+.4,x+.035,y-.045,z+.465,oak);
        box(-a+.22,y-.13,z+.45,a-.22,y-.045,z+.518,wood);
      }
      box(-.96,bottom,front-.72,-.57,1.02,front-.35,steel);
      for(let i=0;i<9;i++)box(-.95,1.02,front-.7+i*.037,-.58,1.04,front-.68+i*.037,ash);
    } else {
      // In plan.js the long axis starts at the front edge of the porch.
      // Convert the plan's offsets to meters in this coordinate system.
      const entrance=front-.15,rear=back+.15,mid=(entrance+rear)/2;
      const linen=[208,196,169], moss=[113,135,99],sage=[146,167,137],
            copper=[178,93,66],honey=[216,155,73],navy=[75,97,116];
      const pad=(x,z,w,l,y,h,c)=>box(x-w/2,y,z-l/2,x+w/2,y+h,z+l/2,c);
      // Lathed solids for a round table, vessels, delicately rolled textiles
      // and lamp shades. All rings are in the same depth buffer as the shell.
      function round(x,y,z,r0,r1,h,c,n=14,horizontal=false){
        const p=(an,r,dy)=>horizontal?
          [x+dy,y+r*Math.cos(an),z+r*Math.sin(an)]:
          [x+r*Math.cos(an),y+dy,z+r*Math.sin(an)];
        const C=p(0,0,h),D=p(0,0,0);
        for(let i=0;i<n;i++){
          const l=i*2*PI/n,r=(i+1)*2*PI/n,br=.85+.19*Math.sin((l+r)*.5-.32);
          const A=p(l,r0,0),B=p(r,r0,0),E=p(l,r1,h),F=p(r,r1,h);
          face([A,B,F,E],shade(c,br),[.92,.92,1,1]);
          face([C,E,F,C],shade(c,horizontal?.88:1.15));
          face([D,B,A,D],shade(c,.7));
        }
      }
      function plant(x,z,y=bottom,k=1){
        round(x,y,z,.107*k,.136*k,.25*k,linen);
        round(x,y+.25*k,z,.13*k,.128*k,.004,ash);
        for(let i=0;i<10;i++){
          const t=i*2.40,dx=Math.cos(t),dz=Math.sin(t);
          const r=(.105+.028*(i%4))*k,high=y+(.55+.10*(i%5))*k;
          const A=[x,y+.22*k,z],B=[x+.55*dx*r,high-.145*k,z+.55*dz*r],C=[x+dx*r,high,z+dz*r];
          const point=k0=>[B[0]+dz*k0*k,high-.085*k,B[2]-dx*k0*k];
          face([A,point(.05),C,B],i%2?[83,111,69]:[97,121,73],[.58,.87,1.09,.82]);
          face([A,B,C,point(-.047)],i%2?[75,97,60]:moss,[.6,.72,1,.94]);
        }
      }
      function rug(x,z,w,l){
        pad(x,z,w,l,bottom,.011,[169,150,126]);
        pad(x,z,w-.026,l-.026,bottom+.011,.004,linen);
        pad(x,z,w-.095,l-.095,bottom+.015,.002,[170,158,134]);
        pad(x,z,w-.118,l-.118,bottom+.017,.001,[197,185,159]);
      }
      function books(x,z,y){
        for(let i=0;i<3;i++)pad(x+i*.008,z,.22-i*.012,.165,y+.032*i,.031,[navy,cream,copper][i]);
      }
      function shelves(z,l){
        const x=-a+.352;
        pad(x,z,.303,l,bottom+.052,.54,wood);
        pad(x,z,.32,l+.015,bottom+.58,.039,wall);
        for(let j=0;j<4;j++){
          const zz=z-l*.5+(j+.5)*l/4;
          pad(x+.16,zz,.02,l/4-.02,bottom+.08,.484,[137,94,61]);
          for(let i=0;i<3;i++){
            const t=zz+(i-1)*l/16;
            if(j%2)pad(x+.18,t,.068,l/16-.01,bottom+.085,.19+.042*i,[moss,linen,navy][i]);
          }
          if(!(j%2))pad(x+.17,zz,.08,l/4-.055,bottom+.085,.237,j?sage:linen);
        }
      }
      if(purpose==='play'){
        const z=rear+.595,l=long?1.68:1.05,run=long?1.64:.88;
        shelves(entrance-.038-l*.5,l);
        plant(-a+.35,entrance-.2,bottom+.62,.75);
        rug(-a+1.322,entrance-.19-run/2,1.28,run);
        for(const i of [-1,1]){
          const x=i*.594;
          for(const sx of [-.15,.15])for(const sz of [-.15,.15])
            pad(x+sx,z+sz,.036,.036,bottom,.283,wood);
          pad(x,z,.39,.414,bottom+.279,.046,i<0?moss:copper);
          pad(x+.179*i,z,.049,.394,bottom+.32,.256,wall);
          for(const dz of [-.14,.14])pad(x+.153*i,z+dz,.018,.024,bottom+.328,.222,oak);
          for(const dz of [-.206,.206])pad(.206*i,z+dz,.044,.044,bottom,.482,wood);
        }
        round(0,bottom+.48,z,.425,.425,.043,wood,28);
        books(.045,z+.028,bottom+.523);
        round(-.103,bottom+.523,z-.179,.054,.065,.126,cream);
        for(let i=-1;i<=1;i++)pad(-.103+i*.026,z-.179,.013,.014,bottom+.625,.097+i*.02,[copper,moss,navy][i+1]);
        const toys=entrance-(long?.933:.59),Y=bottom+.019;
        pad(-.05,toys+.037,.184,.184,Y,.184,honey);
        pad(.147,toys-.155,.166,.166,Y,.166,navy);
        pad(.146,toys-.155,.127,.126,Y+.166,.119,copper);
        round(.168,Y,toys+.147,.096,.096,.086,sage);
        round(.168,Y+.086,toys+.147,.069,.069,.045,linen);
      } else if(purpose==='yoga'){
        const z=mid-(long?0:.05),x=.088;
        plant(-a+.40,entrance-.257,bottom,1.23);
        if(long)plant(a-.44,rear+.32,bottom,1.35);
        pad(x,z,.674,1.85,bottom,.017,moss);
        pad(x,z,.652,1.825,bottom+.017,.004,sage);
        for(const dz of [.834,.774])pad(x,z+dz,.656,.017,bottom+.021,.002,moss);
        round(x-.36,bottom+.102,z-.843,.081,.081,.72,moss,18,true);
        round(x+.36,bottom+.102,z-.843,.056,.056,.005,sage,18,true);
        round(x+.365,bottom+.102,z-.843,.025,.025,.002,moss,14,true);
        for(const dz of [.194,-.078])pad(x-.576,z+dz,.154,.228,bottom,.133,oak);
        const bx=-a+.436,bz=rear+.294;
        round(bx,bottom,bz,.136,.17,.32,[161,123,85]);
        for(let i=0;i<7;i++)round(bx,bottom+.04*i,bz,.146+i*.004,.146+i*.004,.009,wood);
        for(let i=0;i<3;i++){
          const an=i*2*PI/3;
          round(bx+.078*Math.sin(an),bottom+.32,bz+.078*Math.cos(an),.062,.063,.097+i*.026,i===2?sage:cream);
        }
      } else if(purpose==='prayer'){
        const z=rear+.365,y=bottom+.705,cz=z+(long?.926:.665);
        const len=entrance-rear-.768;
        rug(0,entrance-.244-len/2,1.43,len);
        plant(-a+.421,entrance-.267);
        for(const x of [-.57,.57])pad(x,z,.07,.375,bottom,.659,oak);
        pad(0,z,1.334,.412,y-.048,.048,wood);
        for(const x of [-.502,.502]){
          round(x,y,z,.059,.059,.049,oak);
          round(x,y+.049,z,.041,.041,.143,cream);
          round(x,y+.192,z,.004,.004,.017,ash,6);
        }
        pad(0,z,.433,.27,y,.021,ash);
        slope(-.207,0,y+.05,y+.023,z-.125,z+.125,.014,cream);
        slope(0,.207,y+.023,y+.05,z-.125,z+.125,.014,cream);
        for(let i=0;i<2;i++)for(let j=0;j<5;j++)
          pad(i?.102:-.102,z-.08+j*.033,.142,.006,y+.062,.001,[181,159,124]);
        pad(0,cz,.594,.36,bottom+.02,.13,wood);
        pad(0,cz,.57,.34,bottom+.15,.077,[166,148,125]);
        // Fixed to the inner face of the rear panel when the shell opens.
        group=sides[2];
        pad(0,back+lining+.022,.056,.045,1.268,.682,[116,71,37]);
        pad(0,back+lining+.023,.404,.047,1.702,.055,[116,71,37]);
      } else {
        const z=back+.615,y=.979;
        rug(0,entrance-(long?1.71:.945),1.575,long?2.22:1.52);
        plant(-a+.402,entrance-.257);
        if(long){
          shelves(entrance-1.115,1.13);
          books(-a+.352,entrance-.833,bottom+.62);
        }
        for(const x of [-.87,.87])pad(x,z,.036,.53,bottom,.714,steel);
        pad(0,z,1.902,.65,y-.05,.05,wood);
        pad(0,z-.062,.27,.17,y,.022,steel);
        pad(0,z-.062,.059,.044,y+.021,.153,steel);
        pad(0,z-.056,.702,.052,1.088,.386,edge);
        pad(0,z-.029,.665,.006,1.106,.35,[82,103,113]);
        pad(0,z+.15,.404,.143,y,.021,cream);
        pad(.338,z+.16,.142,.093,y,.024,linen);
        books(.647,z+.033,y);
        round(-.663,y,z-.062,.098,.098,.023,linen);
        round(-.663,y+.023,z-.062,.014,.014,.367,steel,8);
        pad(-.621,z+.04,.12,.215,y+.38,.018,steel);
        round(-.578,y+.282,z+.139,.099,.04,.126,cream);
        const seat=back+1.268;
        for(const x of [-.17,.17])for(const dz of [-.17,.17])pad(x,seat+dz,.033,.033,bottom,.421,oak);
        pad(0,seat,.412,.405,.63,.064,cream);
        pad(0,seat+.199,.436,.067,.694,.36,wood);
      }
    }
    // Dark thermally finished board cladding. A separate inner face is visible
    // as the wall panels move away from the post-and-beam structure.
    for(let j=0;j<4;j++){
      group=sides[j];
      const frontWall=j===3,end=j>1,plus=j%2===1;
      const start=end?-a:back+.095,finish=end?a:front-.095;
      const station=end?(plus?front:back):(plus?a:-a);
      const b=plus?-1:1;
      const pos=(u,y,s)=>end?[u,y,station+b*s]:[station+b*s,y,u];
      const h=u=>height(end?u:station);
      const windowed=frontWall||j===1;
      const L=frontWall?left:z0,R=frontWall?right:z1;
      const H=frontWall?2.078:lintel,B=frontWall?bottom:sill;
      function slab(u,v,y,Y,s,t,c,sloped=false,fade=1) {
        if(v-u<.0001)return;
        let p=pos(u,y,s),q=pos(v,Y,t);
        if(sloped){
          p[1]=y;
          q[1]=h(u);
        }
        box(Math.min(p[0],q[0]),p[1],Math.min(p[2],q[2]),Math.max(p[0],q[0]),q[1],Math.max(p[2],q[2]),c,sloped?h(v):Y,fade);
      }
      const ranges=windowed?[[start,L,.19],[R,finish,.19],[L,R,H]]:[[start,finish,.19]];
      if(j===1)ranges.push([L,R,.19,B]);
      for(let [lo,up,base,flat] of ranges){
        const cuts=(end&&lo<ridge&&ridge<up&&!flat)?[lo,ridge,up]:[lo,up];
        for(let i=0;i<cuts.length-1;i++){
          const l=cuts[i],r=cuts[i+1];
          slab(l,r,base,flat,.018,.097,wall,!flat,.96);
          slab(l,r,base,flat,.004,.017,[27,26,25],!flat);
          if(!sauna) {
            const u=Math.max(l,start+(end?lining:.002)),v=Math.min(r,finish-(end?lining:.002));
            if(v>u){
              // Smooth painted wall with soft falloff at the skirting and eaves.
              const finishY=t=>flat||soffit(end?t:station+b*lining)+.002;
              const y=Math.max(bottom,base),Y=finishY(u),V=finishY(v);
              const tone=[1.0,.985,.94,.93][j];
              const wash=(p,q,t)=>face([pos(u,p,lining),pos(v,p,lining),pos(v,q,lining),pos(u,q,lining)],
                paint,t.map(k=>k*tone));
              const mid=Math.min(Math.min(Y,V)-.02,y+.14);
              if(mid>y)wash(y,mid,[.83,.83,.97,.97]);
              face([pos(u,mid,lining),pos(v,mid,lining),pos(v,V,lining),pos(u,Y,lining)],
                paint,[.97,.97,1.02,1.02].map(k=>k*tone));
              slab(u,v,base,flat,.097,lining-.002,paint,!flat);
            }
          }
        }
        const count=Math.max(1,Math.round((up-lo)/.116));
        for(let i=0;i<count;i++){
          const l=mix(lo,up,i/count),r=mix(lo,up,(i+1)/count)-.007;
          const c=vary(ash,.33);
          const q=flat?1:base>1?.51:.79;
          const edge0=pos(l,base,0),edge1=pos(r,base,0);
          face([edge0,edge1,pos(r,flat||h(r),0),pos(l,flat||h(l),0)],shade(c,j===1?.86:1),[.88,.86,q,q]);
          // Fine, irregular vertical grain makes sunlight legible on the charred timber.
          for(let k=0;k<3;k++){
            const u=mix(l,r,.14+(k+rand())*.25);
            const y0=mix(base,flat||h(u),rand()*.4);
            const y1=mix(base,flat||h(u),.54+rand()*.45);
            face([pos(u,y0,-.0005),pos(u+.004,y0,-.0005),pos(u+.005,y1,-.0005),pos(u+.001,y1,-.0005)],
              shade(c,(k===1?1.29:.73)*(j===1?.86:1)),[.88,.87,q,q]);
          }
          // Each narrow bevel catches a fine highlight along the board.
          face([edge0,pos(l+.005,base,0),pos(l+.005,flat||h(l+.005),0),pos(l,flat||h(l),0)],shade(c,1.38));
        }
      }
      if(end){
        // Zinc-clad end caps on the front and rear wall cassettes.
        for(const x of [-a,a]){
          const sign=x<0?-1:1,X=x+sign*.002;
          face([[X,.19,station],[X,.19,station+b*.096],[X,h(x),station+b*.096],[X,h(x),station]],steel);
        }
      }
      if(windowed) {
        if(!sauna){
          // Painted window and door reveals return to the dark metal trim.
          for(const u of [L+.002,R-.002])
            face([pos(u,B,.107),pos(u,B,lining),pos(u,H,lining),pos(u,H,.107)],paint,[.82,.92,.99,.92]);
          for(const y of [B+.002,H-.002])
            face([pos(L,y,.107),pos(R,y,.107),pos(R,y,lining),pos(L,y,lining)],shade(paint,y>1?.86:1));
        }
        for(let u of [L,R-.052,...(frontWall||sauna?[]:[(L+R)/2-.026])])
          slab(u,u+.052,B,H,-.025,.107,edge);
        for(let y of [B,H-.048])slab(L,R,y,y+.048,-.033,.108,steel);
        const corners=[pos(L+.046,B+.046,.033),pos(R-.046,B+.046,.033),pos(R-.046,H-.046,.033),pos(L+.046,H-.046,.033)];
        face(corners,glass,[.33,.45,1.17,.96],.27);
        if(!frontWall) {
          // Reflected sky, tapering away towards the sill.
          for (const span of [[L+.07,mix(L,R,.47)],[mix(L,R,.53),R-.07]]) {
            const [s,t]=span;
            face([pos(s,mix(B,H,.72),.029),pos(t,mix(B,H,.40),.029),pos(t,H-.07,.029),pos(s,H-.07,.029)],
              [181,204,214],[.82,.72,1.08,.95],.085);
          }
        }
        face([pos(L+.056,mix(B,H,.4),.032),pos(mix(L,R,.42),H-.052,.032),pos(mix(L,R,.57),H-.052,.032),pos(L+.056,mix(B,H,.24),.032)],cream,[.8,1,1,.8],.087);
        if(frontWall){
          slab(left+.08,left+.121,.979,1.38,-.102,-.068,wall);
          for(let y of [.979,1.347])slab(left+.08,left+.121,y,y+.032,-.085,.033,wood);
          slab(-a+.04,left-.058,.51,.592,-.43,.002,ash);
          for(let x of [-a+.16,left-.19])slab(x,x+.049,.214,.512,-.34,.002,steel);
          for(let i=0;i<8;i++)box(a-.085,.2,front+i*porch/8,a,top(a),front+i*porch/8+.031,edge);
        }
      }
      // Registration lines extend from the corners as the model opens up.
      for(let u of [start+.015,finish-.015]){
        for(let y of [.224,h(u)-.09])links.push([pos(u,y,.09),group,pos(u,y,.09),origin]);
      }
    }
    // Asymmetric canopy with an exposed zinc fascia and staggered shingle tabs.
    group=cap;
    if(!sauna){
      for(const [l,r] of [[-a+lining,ridge],[ridge,a-lining]]) {
        const backEdge=back+lining-.003,frontEdge=front-lining+.003;
        slope(l,r,soffit(l),soffit(r),backEdge,frontEdge,.015,paint);
        face([[l,soffit(l)-.001,backEdge],[r,soffit(r)-.001,backEdge],
              [r,soffit(r)-.001,frontEdge],[l,soffit(l)-.001,frontEdge]],paint,[.84,.91,.97,.90]);
      }
    }
    for(let [l,r,Y,over] of [[-a-.055,ridge,height,.016],[ridge-.412,a+.06,top,d-front+.047]]) {
      const z=front+over,Z=back-.055;
      slope(l,r,Y(l),Y(r),Z,z,.082,steel);
      slope(l,r,Y(l)+.082,Y(r)+.082,Z-.014,z+.014,.012,edge);
      const rows=Math.round((r-l)/.153);
      for(let i=0;i<rows;i++){
        const u=mix(l,r,i/rows),v=mix(l,r,(i+1)/rows);
        for(let k=Z-(i%2)*.185;k<z;k+=.37){
          const A=Math.max(k,Z),B=Math.min(k+.366,z);
          if(B<=A)continue;
          const y=Y(u)+.096,t=Y(v)+.096;
          face([[u,y,A],[v,t,A],[v,t,B],[u,y,B]],vary(shingle,.27),l===ridge-.412?[1,.87,.87,1]:[1.19,1.24,1.24,1.19]);
        }
      }
    }
    return {g,windows,links,a,d,front};
  }

  // Orthographic software rasterizer. This keeps the same depth-correct view on
  // low power devices, including browsers where WebGL is unavailable.
  function paintFace(verts,material,px,depth,w,h) {
    let min=h,max=0;
    const color=material.c, alpha=material.alpha;
    for(let i=0;i<4;i++) {min=Math.min(min,verts[i][1]);max=Math.max(max,verts[i][1]);}
    max=Math.min(h,Math.ceil(max));
    for(let y=Math.max(0,Math.ceil(min));y<max;y++){
      let xL=Infinity,xR=-Infinity,zL=0,zR=0,kL=0,kR=0;
      for(let i=0;i<4;i++){
        const p=verts[i],q=verts[(i+1)%4];
        if((p[1]<=y)===(q[1]<=y))continue;
        const t=(y-p[1])/(q[1]-p[1]),x=mix(p[0],q[0],t);
        if(x<xL) { xL=x; zL=mix(p[2],q[2],t); kL=mix(p[3],q[3],t); }
        if(x>xR) { xR=x; zR=mix(p[2],q[2],t); kR=mix(p[3],q[3],t); }
      }
      const from=Math.max(0,Math.ceil(xL)),to=Math.min(w,Math.ceil(xR));
      if(from>=to)continue;
      const dz=(zR-zL)/(xR-xL),dk=(kR-kL)/(xR-xL);
      let z=zL+dz*(from-xL),k=kL+dk*(from-xL);
      for(let i=y*w+from,end=y*w+to; i<end;i++,z+=dz,k+=dk){
        if(z<depth[i])continue;
        const n=i*4;
        if(alpha===1||px[n+3]===0){
          px[n]=color[0]*k; px[n+1]=color[1]*k; px[n+2]=color[2]*k; px[n+3]=alpha*255;
          depth[i]=z;
        }else{
          px[n]=mix(px[n],color[0]*k,alpha);px[n+1]=mix(px[n+1],color[1]*k,alpha);
          px[n+2]=mix(px[n+2],color[2]*k,alpha);
        }
      }
    }
  }
  function finishSurface(px,z,w,h,scale){
    const near=Math.max(2,Math.round(scale*.034)),far=near*3;
    const samples=[near,near*w,far,far*w,near*w+near,near*w-near];
    let seed=4242;
    for(let i=0;i<z.length;i++){
      if(z[i]<-50)continue;
      let shadow=0;
      for(let j=0;j<samples.length;j++){
        const d=samples[j],A=z[i-d]-z[i],B=z[i+d]-z[i];
        if(A+B>.026&&Math.max(A,B)<.48)shadow+=.058;
      }
      const n=i*4;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const noise=seed/4294967295*9-4.5;
      for(let j=n;j<n+3;j++)px[j]=px[j]*(1-shadow)+noise;
    }
  }
  window.createRoomModel = function createRoomModel(canvas) {
    const ctx=canvas.getContext('2d'), layer=document.createElement('canvas'), renderCtx=layer.getContext('2d');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const initial=.77;
    let kind='studio',purpose='office',scene=geometry(kind,purpose),yaw=initial,pitch=.256,opened=false,open=0;
    let width=0,height=0,drag=null,animation=0,drawFrame=0,disposed=false;
    let image,zBuffer;
    function draw(moving=false){
      if(disposed||width<=0||height<=0)return;
      const size=width*height;
      const res=moving?Math.min(1.05,Math.sqrt(237000/size)):Math.min(2.6,Math.sqrt(1750000/size));
      const w=Math.max(1,Math.round(width*res)),h=Math.max(1,Math.round(height*res));
      if(layer.width!==w||layer.height!==h||!image){
        layer.width=w;layer.height=h;
        image=renderCtx.createImageData(w,h);zBuffer=new Float32Array(w*h);
      }
      image.data.fill(0);zBuffer.fill(-100);
      const s=Math.sin(yaw),c=Math.cos(yaw),v=pitch+.092*open,sv=Math.sin(v),cv=Math.cos(v);
      const project=([x,y,z],group=origin,k=1)=>{
        const q=group===origin?0:group[1]>1?smooth(open*1.37):group[1]<0?smooth(open*1.22):smooth((open-.135)/.865);
        x+=group[0]*q;y+=group[1]*q;z+=group[2]*q;
        const r=s*x+c*z;
        return [c*x-s*z,r*sv-y*cv,r*cv+y*sv,k];
      };
      const {g,windows,links,a,d}=scene;
      let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
      const faces=g.concat(windows);
      for(const f of faces){
        f.view=f.p.map((point,i)=>{
          const p=project(point,f.group,f.k[i]);
          left=Math.min(left,p[0]);right=Math.max(right,p[0]);top=Math.min(top,p[1]);bottom=Math.max(bottom,p[1]);
          return p;
        });
      }
      const scale=Math.min(.90*w/Math.max(right-left,4.36+open*1.8),.858*h/Math.max(bottom-top,3.72+open*1.75));
      const dx=w/2-(right+left)*scale*.5,dy=h*.486-(top+bottom)*scale*.5;
      const transform=p=>{p[0]=dx+p[0]*scale;p[1]=dy+p[1]*scale;return p;};
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.save();ctx.scale(canvas.width/w,canvas.height/h);
      // Soft contact shadows in the ground plane.
      const polygon=[[-a,-d],[a,-d],[a,d],[-a,d]].map(([x,z])=>transform(project([x,0,z],[0,-.54,0])));
      for(let r=0;r<15;r++){
        const expansion=1+Math.pow(r/14,1.62)*.32;
        const center=transform(project([0,0,0],[0,-.54,0]));
        ctx.beginPath();
        for(const p of polygon)ctx.lineTo(center[0]+(p[0]-center[0])*expansion+(.018+r*.005)*scale,center[1]+(p[1]-center[1])*expansion+scale*.01);
        ctx.closePath();ctx.fillStyle='rgba(42,34,21,'+(.047*(1-r/16))+')';ctx.fill();
      }
      if(open>.1){
        ctx.strokeStyle='rgba(67,65,57,'+(.48*open)+')';
        ctx.lineWidth=.82*res;ctx.setLineDash([3.8*res,4.5*res]);
        ctx.beginPath();
        for(const [a,ga,b,gb] of links){
          const p=transform(project(a,ga)),q=transform(project(b,gb));
          ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);
        }
        ctx.stroke();
      }
      ctx.restore();
      for(const f of faces){
        for(const p of f.view)transform(p);
        paintFace(f.view,f,image.data,zBuffer,w,h);
      }
      if(!moving)finishSurface(image.data,zBuffer,w,h,scale);
      renderCtx.putImageData(image,0,0);
      ctx.imageSmoothingEnabled=true;
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(layer,0,0,canvas.width,canvas.height);
    }
    function resize(){
      const r=canvas.getBoundingClientRect();
      width=Math.round(r.width);height=Math.round(r.height);
      const ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(2200000/Math.max(1,width*height)));
      const outW=Math.max(1,Math.round(width*ratio)),outH=Math.max(1,Math.round(height*ratio));
      if(canvas.width!==outW)canvas.width=outW;
      if(canvas.height!==outH)canvas.height=outH;
      draw();
    }
    function moveTo(newYaw,newPitch,newOpen,duration){
      cancelAnimationFrame(animation);cancelAnimationFrame(drawFrame);
      const a=yaw,b=pitch,e=open,start=performance.now();
      if(reduced.matches||Math.abs(a-newYaw)+Math.abs(b-newPitch)+Math.abs(e-newOpen)<.0001){
        yaw=newYaw; pitch=newPitch; open=newOpen; draw(); return;
      }
      const frame=time=>{
        const t=reduced.matches?1:clamp((time-start)/duration);
        const k=smooth(t);
        yaw=mix(a,newYaw,k);pitch=mix(b,newPitch,k);open=mix(e,newOpen,k);
        draw(t<1);
        animation=t<1?requestAnimationFrame(frame):0;
      };
      frame(start);
    }
    function down(e){
      if(drag||!e.isPrimary||e.button!==0)return;
      cancelAnimationFrame(animation);
      open=+opened;
      drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId};
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor='grabbing';
    }
    function move(e){
      if(!drag||e.pointerId!==drag.id)return;
      yaw=drag.yaw-(e.clientX-drag.x)*5/Math.max(width,240);
      if(e.pointerType!=='touch')pitch=clamp(drag.pitch+(e.clientY-drag.y)*2/Math.max(height,180),.085,.77);
      cancelAnimationFrame(drawFrame);
      drawFrame=requestAnimationFrame(()=>draw(true));
    }
    function up(e){
      if(!drag||e.pointerId!==drag.id)return;
      cancelAnimationFrame(drawFrame);
      drag=null;canvas.style.cursor='grab';draw(false);
    }
    const input={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up};
    canvas.style.touchAction='pan-y pinch-zoom';canvas.style.cursor='grab';
    for(const [name,fn] of Object.entries(input))canvas.addEventListener(name,fn);
    const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
    if(observer)observer.observe(canvas);else window.addEventListener('resize',resize);
    resize();
    return {
      assemble(){
        if(reduced.matches||opened||drag)return;
        open=.9; yaw=initial-.36; pitch=.34;
        moveTo(initial,.256,0,1480);
      },
      setExploded(value){ opened=!!value;moveTo(yaw,pitch,+opened,850); },
      setType(value){
        if(!['studio','compact','sauna'].includes(value)||kind===value)return;
        kind=value;scene=geometry(kind,purpose);draw();
      },
      setPurpose(value){
        if(!['office','play','yoga','prayer'].includes(value)||purpose===value)return;
        purpose=value;
        if(kind!=='sauna'){scene=geometry(kind,purpose);draw();}
      },
      reset(){moveTo(initial+2*PI*Math.round((yaw-initial)/(2*PI)),.256,+opened,420);},
      rotateBy(radians){if(Number.isFinite(radians))moveTo(yaw+radians,pitch,+opened,360);},
      destroy(){
        disposed=true;cancelAnimationFrame(animation);cancelAnimationFrame(drawFrame);
        if(observer)observer.disconnect();else window.removeEventListener('resize',resize);
        for(const [name,fn] of Object.entries(input))canvas.removeEventListener(name,fn);
      }
    };
  };
})();
