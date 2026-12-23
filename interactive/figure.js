'use strict';
// Two finite examples, both computed here from the definitions in the paper.
// Each Reader pane owns its choices.
function createPlateControls($,element){
  const bits=(v,n)=>Array.from({length:n},(_,i)=>(v>>i)&1).join('');
  const parity=a=>{let p=0;for(;a;a&=a-1)p^=1;return p;};

  // ---- the binary field, n = 3: functions h on x-perp and the relation D
  // Bits 0-2 and 3-5 of a vector are its two symplectic halves.
  const omega=(x,y)=>parity(x&(((y>>3)|(y<<3))&63));
  const quadratic=x=>parity(x&(x>>3)&7);
  let model;
  function binary(){
    if(model)return model;
    const fibres=[null];
    for(let x=1;x<64;x++){
      const perp=[];
      for(let u=0;u<64;u++)if(!omega(x,u))perp.push(u);
      const found=new Map();
      for(let l=0;l<64;l++)for(const c of [0,1]){
        if(parity(l&x)!==(c&(1^quadratic(x))))continue;
        const h=new Uint8Array(64);
        for(const u of perp)h[u]=parity(l&u)^(c&quadratic(u));
        found.set(perp.map(u=>h[u]).join(''),{x,h,key:perp.map(u=>h[u]).join('')});
      }
      fibres.push([...found.values()].sort((a,b)=>a.key<b.key?-1:1));
    }
    return model={fibres,all:fibres.slice(1).flat()};
  }
  const related=(a,b)=>!omega(a.x,b.x)&&a.h[b.x]===b.h[a.x];

  // ---- the Fano plane: nonzero vectors of F_2^3, written as three digits
  const value={'100':4,'010':2,'001':1,'110':6,'101':5,'011':3,'111':7};
  const name=v=>v.toString(2).padStart(3,'0');
  const points=[4,2,1,6,5,3,7];
  const at={4:[170,30],2:[55,229],1:[285,229],6:[112.5,129.5],5:[227.5,129.5],3:[170,229],7:[170,162.7]};
  const lines=[[4,6,2],[4,5,1],[2,3,1],[4,7,3],[2,7,5],[1,7,6],[6,5,3]].map(p=>{
    const normal=[1,2,3,4,5,6,7].find(n=>p.every(v=>!parity(n&v)));
    return {p,normal,carry:parity(normal&p[0]&p[1])};
  });
  // A height at v is a vector up to adding v: four classes, each shown by its smallest member.
  const classes={};
  for(const v of points)classes[v]=[0,1,2,3,4,5,6,7].filter(u=>u<=(u^v));
  const left=(line,h)=>parity(line.normal&line.p.reduce((s,v)=>s^classes[v][h[v]],0));
  const failing=(h,witt)=>lines.filter(line=>left(line,h)!==(witt?line.carry:0)).length;
  function best(witt){
    let found,least=8;
    for(let code=0;code<16384&&least;code++){
      const h={};
      points.forEach((v,i)=>{h[v]=(code>>(2*i))&3;});
      const n=failing(h,witt);
      if(n<least){least=n;found=h;}
    }
    return found;
  }

  const button=(text,label,click)=>{
    const b=element('button',text);
    b.type='button';
    if(label)b.setAttribute('aria-label',label);
    b.onclick=click;
    return b;
  };

  function matched(box){
    box.innerHTML='<div class="figure-controls sgr-bits"></div><div class="figure-controls sgr-others"></div>'
      +'<svg class="sgr-fibres" viewBox="0 0 340 160" role="img"></svg><p class="figure-result" role="status"></p>';
    const {fibres,all}=binary(),x=1,y=2,z=x^y;
    let bit=[0,0],pick=[0,0];
    const choices=()=>[fibres[x].filter(a=>a.h[y]===bit[0]),fibres[y].filter(a=>a.h[x]===bit[1])];
    const bitButtons=[0,1].map(i=>button('',null,()=>{bit[i]^=1;draw();}));
    bitButtons.forEach((b,i)=>{b.dataset.bit=i?'q':'p';});
    box.querySelector('.sgr-bits').append(...bitButtons);
    const others=[0,1].map(i=>button('Another '+'PQ'[i],null,()=>{pick[i]=(pick[i]+1)%16;draw();}));
    others.forEach((b,i)=>{b.dataset.other='PQ'[i];});
    box.querySelector('.sgr-others').append(...others);
    function draw(){
      const [ps,qs]=choices(),P=ps[pick[0]],Q=qs[pick[1]];
      const first=all.filter(w=>related(w,P)&&related(w,Q));
      const second=all.filter(w=>first.every(s=>related(w,s)));
      const counts=[x,y,z].map(r=>second.filter(w=>w.x===r).length);
      const isMatched=related(P,Q);
      bitButtons[0].innerHTML='<i>h<sub>x</sub></i>(<i>y</i>) = '+bit[0];
      bitButtons[1].innerHTML='<i>h<sub>y</sub></i>(<i>x</i>) = '+bit[1];
      const svg=box.querySelector('svg');
      svg.innerHTML=[x,y,z].map((r,i)=>{
        const left=6+i*113;
        const dots=fibres[r].map((w,j)=>{
          const cx=left+16+(j%4)*22,cy=18+Math.floor(j/4)*15;
          const kept=second.includes(w),end=w===P?'P':w===Q?'Q':'';
          // P and Q are members of the double perpendicular, named inside a larger disc.
          if(end)return '<circle class="sgr-end" cx="'+cx+'" cy="'+cy+'" r="7.5"/><text class="sgr-mark" x="'+cx+'" y="'+(cy+3.5)+'">'+end+'</text>';
          return '<circle class="'+(kept?'sgr-kept':'sgr-dot')+'" cx="'+cx+'" cy="'+cy+'" r="'+(kept?5:2.2)+'"/>';
        }).join('');
        return '<rect class="sgr-box" x="'+left+'" y="4" width="102" height="126" rx="6"/>'+dots
          +'<text class="sgr-label" x="'+(left+51)+'" y="150">'+['x','y','z = x + y'][i]+': '+counts[i]+'</text>';
      }).join('');
      svg.setAttribute('aria-label','Three fibres of 32 vertices. Members of the double perpendicular: '+counts.join(', ')+'.');
      const out=box.querySelector('.figure-result');
      out.className='figure-result '+(isMatched?'figure-cool':'figure-warm');
      out.textContent='P ('+(pick[0]+1)+' of '+ps.length+') and Q ('+(pick[1]+1)+' of '+qs.length+') are '+(isMatched?'matched: ':'not matched: ')
        +counts.join(' + ')+' = '+second.length+' double perpendiculars'+(second.length===6?' = q(q + 1).':', short of q(q + 1) = 6.');
    }
    draw();
    return {save:()=>({bit:[...bit],pick:[...pick]}),restore:s=>{bit=[...s.bit];pick=[...s.pick];draw();}};
  }

  function fano(box){
    box.innerHTML='<div class="figure-controls sgr-ring"></div>'
      +'<svg class="sgr-fano" viewBox="0 0 340 258" role="group" aria-label="Fano plane with a height at each point"></svg>'
      +'<div class="figure-controls sgr-heights"></div><div class="figure-controls sgr-presets"></div>'
      +'<table class="sgr-lines"><thead><tr><th>Line</th><th>Height side</th><th>Carry</th><th>Equation</th></tr></thead><tbody></tbody></table>'
      +'<p class="figure-result" role="status"></p>';
    let witt=true,h=Object.fromEntries(points.map(v=>[v,0]));
    const step=v=>{h[v]=(h[v]+1)%4;draw();};
    const rings=[button('Dual numbers',null,()=>{witt=false;draw();}),button('Witt ring ℤ/4ℤ',null,()=>{witt=true;draw();})];
    rings[0].dataset.ring='dual';rings[1].dataset.ring='witt';
    box.querySelector('.sgr-ring').append(...rings);
    const heights=points.map(v=>{
      const b=button('',null,()=>step(v));
      b.dataset.point=name(v);
      return b;
    });
    box.querySelector('.sgr-heights').append(...heights);
    const zero=button('All heights zero',null,()=>{h=Object.fromEntries(points.map(v=>[v,0]));draw();});
    const least=button('Fewest failures',null,()=>{h=best(witt);draw();});
    zero.dataset.preset='zero';least.dataset.preset='best';
    box.querySelector('.sgr-presets').append(zero,least);
    const svg=box.querySelector('svg');
    svg.onclick=e=>{const g=e.target.closest('[data-node]');if(g)step(value[g.dataset.node]);};
    function draw(){
      rings.forEach((b,i)=>b.setAttribute('aria-pressed',String(witt===!!i)));
      const holds=lines.map(line=>left(line,h)===(witt?line.carry:0));
      const shape=(line,i)=>{
        const cls='class="'+(holds[i]?'sgr-holds':'sgr-fails')+'"';
        if(line.p.join()==='6,5,3')return '<circle '+cls+' cx="170" cy="162.7" r="66.3"/>';
        const ends=[at[line.p[0]],at[line.p[2]]];
        return '<line '+cls+' x1="'+ends[0][0]+'" y1="'+ends[0][1]+'" x2="'+ends[1][0]+'" y2="'+ends[1][1]+'"/>';
      };
      svg.innerHTML=lines.map(shape).join('')+points.map(v=>{
        const [cx,cy]=at[v],low=cy>220,side=cx<150?-1:1;
        const tx=v===7?cx+34:low||v===4?cx:cx+side*27,ty=low?cy+22:v===4?cy-14:v===7?cy-4:cy-4;
        return '<g class="sgr-point" data-node="'+name(v)+'"><circle class="sgr-hit" cx="'+cx+'" cy="'+cy+'" r="14"/>'
          +'<circle class="sgr-spot" cx="'+cx+'" cy="'+cy+'" r="4.5"/><text x="'+tx+'" y="'+ty+'">'+name(v)+'</text></g>';
      }).join('');
      heights.forEach((b,i)=>{
        const v=points[i];
        b.innerHTML='<i>h</i>('+name(v)+') = '+name(classes[v][h[v]]);
        b.setAttribute('aria-label','Change the height at '+name(v)+', now '+name(classes[v][h[v]]));
      });
      box.querySelector('tbody').innerHTML=lines.map((line,i)=>
        '<tr><td>'+line.p.map(name).join(' ')+'</td><td>'+left(line,h)+'</td><td>'+(witt?line.carry:0)+'</td>'
        +'<td class="'+(holds[i]?'figure-cool':'figure-warm')+'">'+(holds[i]?'holds':'fails')+'</td></tr>').join('');
      const n=failing(h,witt);
      const out=box.querySelector('.figure-result');
      out.className='figure-result '+(n?'figure-warm':'figure-cool');
      out.textContent=n+' of 7 equations '+(n===1?'fails':'fail')+'. The seven height sides always add to 0 and the carries add to '
        +(witt?'1, so the number of failures is odd: it is never zero.':'0, so the number of failures is even. Zero heights satisfy them all.');
    }
    draw();
    return {save:()=>({witt,h:{...h}}),restore:s=>{witt=s.witt;h={...s.h};draw();}};
  }

  const scenes={
    'matched-test':{make:matched,caption:'Over F₂ with n = 3, take P over x and Q over y, with x ⊥ y. As in Section 2.6, the vertex P is a function hₓ on x⊥, and P and Q are matched when hₓ(y) = h_y(x). '
      +'Change these two values and watch the fibre over x + y. Large dots and the two named vertices form the double perpendicular of P and Q. '
      +'The counts are computed here from all 2016 vertices. This is one binary example at one pair of residues: it shows how the count differs between matched and unmatched pairs when q = 2, '
      +'and it does not prove the criterion or the count of types.'},
    'fano-parity':{make:fano,caption:'For n = 2 over F₂, an isomorphism would need heights solving one equation on each line of the Fano plane. '
      +'Click a point to change its height; a dashed line is an equation that fails. '
      +'On each line, the height side is the nonzero linear form vanishing on the line applied to the sum of its three heights, and the carry is the same form applied to the carry of two of its points. '
      +'Theorem 1.3 reduces isomorphism to a condition on heights, and the proof of Corollary 3.1 turns that condition into these line equations. '
      +'Only the case n = 2 over F₂ is checked here.'}
  };
  let current,shown;
  function show(scene){
    if(!scenes[scene]){current=null;return;}
    shown=scene;
    const box=element('div','','figure-body sgr');
    $('model').replaceChildren(box);
    if($('figtitle'))$('figtitle').textContent='Interactive figure';
    if($('kind'))$('kind').textContent='';
    current=scenes[scene].make(box);
    $('caption').textContent=scenes[scene].caption;
  }
  return {show,save:()=>current&&{scene:shown,state:current.save()},restore(scene,s){if(s&&s.scene===scene)current?.restore(s.state);}};
}
