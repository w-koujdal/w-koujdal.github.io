/* Logo anime Walid Koujdal. Usage : <a href="/"><wk-logo height="40"></wk-logo></a>
   La couleur du texte suit la propriete CSS "color" du parent. */
(()=>{
const N=5;
const lerp=(a,b,k)=>a+(b-a)*k;
const arc=(cx,cy,r,a0,a1)=>Array.from({length:N+1},(_,i)=>{const a=(a0+(a1-a0)*i/N)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];});
const stem=(x,w,y0,y1,rl=0,rr=0)=>[[x,y0],[x+w,y0],...arc(x+w-rr,y1-rr,rr,0,90),...arc(x+rl,y1-rl,rl,90,180)];
const bar=(x,w,h,tick=0,tw=0,r=0)=>[[x,100-h-tick],[x+tw,100-h-tick],[x+tw,100-h],[x+w,100-h],[x+w,100],...arc(x+r,100-r,r,90,180)];
const caret=(m,top,flat,x0,x1,sh,foot,inn,bot)=>[[m-flat,top],[m+flat,top],[x1,sh],[x1,bot],[x1-foot,bot],[m,inn],[x0+foot,bot],[x0,bot],[x0,sh]];
const less=(x,a,v,y0,y1)=>{const m=(y0+y1)/2;return [[x,m],[x+a,y0],[x+a+v,y0],[x+v,m],[x+a+v,y1],[x+a,y1]];};
const close=(x,w,t,r)=>[[x,0],...arc(x+w-r,r,r,-90,0),...arc(x+w-r,100-r,r,0,90),[x,100],[x,100-t],...arc(x+w-r,100-r,r-t,90,0),...arc(x+w-r,r,r-t,0,-90),[x,t]];
const closeThin=(x,w,t)=>{const n=2*N+4,o=[],i=[];for(let k=0;k<n;k++){const u=-1+2*k/(n-1);o.push([x+w*(1-u*u)+t,50+54*u]);i.push([x+w*(1-u*u),50+54*u]);}return [...o,...i.reverse()];};
const mirror=(p,x)=>p.map(([a,b])=>[2*x-a,b]).reverse();
const T=22,G=5,th=9;
/* typed glyphs, thin, centred on 0 */
const GLYPH={'|':stem(-th/2,th,-6,106),'_':bar(-26,52,th),'^':caret(0,0,0,-23,23,42,11,16,42),'<':less(-24,38,12,20,80),')':closeThin(-10,16,th),'(':mirror(closeThin(-10,16,th),0)};
/* letters built from the same keys: [key, final polygon] */
const W=[['|',stem(0,T,0,100)],['^',caret(T+G+33,36,0,T+G,T+G+66,69,0,67,100)],['|',stem(T+2*G+66,T,0,100)]];
const LET={
 W:[W,2*T+2*G+66],
 A:[[['^',caret(47.9,0,16.4,0,95.8,100,24.6,26,100)]],95.8],
 L:[[['|',stem(0,T,0,100)],['_',bar(T-.6,38,T)]],T+37.4],
 I:[[['|',stem(0,T,0,100)]],T],
 D:[[['|',stem(0,T,0,100)],[')',close(T-.6,54,T,30)]],T+53.4],
 K:[[['|',stem(0,T,0,100)],['<',less(T+G,44,29.3,0,100)]],T+G+73.3],
 O:[[['(',mirror(close(0,41.3,T,30),20.65)],[')',close(40.7,41.3,T,30)]],82],
 U:[[['|',stem(0,T,0,100,26,0)],['_',bar(T-.6,37.2,T)],['|',stem(T+36,T,0,100,0,26)]],2*T+36],
 J:[[['_',bar(0,40.6,T,16,T,24)],['|',stem(40,T,0,100,0,26)]],40+T]};
const LINES=['WALID','KOUJDAL'];
const CELL=78,GAPL=13;
function layout(){const out=[];LINES.forEach((w,l)=>{let x=0,c=0;[...w].forEach((ch,i)=>{const [ps,wd]=LET[ch];if(i&&(ch==='A'||w[i-1]==='A'))x-=3;ps.forEach(([k,p])=>{out.push({k,l,i,ch,c:c++,p,x});});x+=wd+GAPL;});out['w'+l]=x-GAPL;out['c'+l]=c;});return out;}
const P=layout();
/* mark: same pieces, bigger, one shared bar */
const MARK=[['ink',stem(0,24.67,0,100)],['acc',caret(79.67,14.45,0,29.67,129.67,64.45,0,49.33,100)],['ink',stem(134.67,24.67,0,100)],['acc',less(164.33,50,34.88,0,100)]];
const MARKW=249.2;
const ease=x=>{x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
const place=(pts,x,y,s)=>pts.map(([a,b])=>[x+a*s,y+b*s]);
const mix=(p,q,k)=>p.map((a,i)=>[lerp(a[0],q[i][0],k),lerp(a[1],q[i][1],k)]);
const O='#FF6A13',NX=MARKW+30,NS=.44,W0=MARKW,W1=NX+P.w1*NS;
const R=v=>Math.round(v*10)/10;
const D=p=>'M'+p.map(([x,y])=>R(x)+' '+R(y)).join('L')+'Z';
const cl=x=>x<0?0:x>1?1:x,out=x=>1-Math.pow(1-cl(x),3);
/* intro: | ^ | < typed, then WK */
const MK=MARK.map(([c,m],i)=>({a:c==='acc',t:[.2,.34,.5,.68][i],s:1.02+i*.05,g:place(GLYPH[['|','^','|','<'][i]],30+i*62,6,.88),f:m}));
/* name: every sign leaves the K, spreads out, then becomes a letter */
const NM=P.map(p=>({h:p.k==='^'||p.k==='<',t:p.c*.02+p.l*.03,s:.46+p.i*.035+p.l*.03,
 o:place(GLYPH[p.k],W0-34,50,.1),g:place(GLYPH[p.k],NX+(p.c+.5)*19.6,p.l*56+6,.32),f:place(p.p,NX+p.x*NS,p.l*56,NS)}));
const OPEN=1.12,INTRO=1.65;
function wk(svg,target,opt={}){
 const q=n=>svg.querySelector('[data-'+n+']'),mi=q('mi'),ma=q('ma'),ni=q('ni'),nh=q('nh');
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 let intro=still.matches||opt.intro===false?INTRO:0,p=0,dir=0,last=0,raf=0,touch=false;
 // site : ouverture de page, WK puis le nom entier, puis repli pendant que « wk-pose » (styles.css) le range
 let ouv=intro<INTRO,o=0;const NOM=.85,REPLI=2.05;
 function draw(){
  let a='',b='',c='',d='';
  MK.forEach(m=>{if(intro<m.t)return;const s=D(mix(m.g,m.f,out((intro-m.s)/.42)));m.a?b+=s:a+=s;});
  if(p>0)NM.forEach(n=>{if(p<n.t)return;const s=D(mix(mix(n.o,n.g,out((p-n.t)/.38)),n.f,ease((p-n.s)/.36)));n.h?d+=s:c+=s;});
  mi.setAttribute('d',a);ma.setAttribute('d',b);ni.setAttribute('d',c);nh.setAttribute('d',d);
  nh.style.fill='color-mix(in srgb, currentColor '+Math.round(cl((p-.92)/.2)*100)+'%, '+O+')';
  const w=lerp(W0,W1,out(p/.6)),h=svg.getAttribute('height');
  svg.setAttribute('viewBox','0 0 '+R(w)+' 100');svg.setAttribute('width',R(w*h/100));
 }
 function tick(now){
  if(!last)last=now;
  const dt=ouv?(now-last)/1000:Math.min(.05,(now-last)/1000);last=now;
  if(ouv){o+=dt;dir=o>NOM&&o<REPLI?1:0;}
  if(intro<INTRO)intro=Math.min(INTRO,intro+dt*1.35);
  p=dir>0?Math.min(OPEN,p+dt*(ouv?1.35:1)):Math.max(0,p-dt*(ouv?1.8:1.35));
  if(o>=REPLI&&p<=0)ouv=false;
  draw();
  raf=ouv||intro<INTRO||(dir>0?p<OPEN:p>0)?requestAnimationFrame(tick):0;
 }
 function run(){if(!raf){last=ouv?0:performance.now();raf=requestAnimationFrame(tick);}}
 function set(v){if(ouv)return;dir=v?1:0;target.classList.toggle('open',!!v);   // site : le menu mobile s'efface pendant l'ouverture
 if(still.matches){intro=INTRO;p=v?OPEN:0;draw();}else run();}
 const away=e=>{if(!target.contains(e.target))set(false);};
 const ev=[[target,'pointerenter',e=>{if(e.pointerType==='mouse')set(true);}],
  [target,'pointerleave',e=>{if(e.pointerType==='mouse')set(false);}],
  [target,'pointerdown',e=>{touch=e.pointerType!=='mouse';}],
  [target,'click',e=>{if(touch&&!dir){e.preventDefault();set(true);}touch=false;}],
  [target,'focus',()=>{if(target.matches(':focus-visible'))set(true);}],
  [target,'blur',()=>{if(!target.matches(':hover'))set(false);}],[document,'pointerdown',away]];
 if(target)ev.forEach(([el,n,f])=>el.addEventListener(n,f));
 draw();if(intro<INTRO)run();
 return {set,stop(){cancelAnimationFrame(raf);if(target)ev.forEach(([el,n,f])=>el.removeEventListener(n,f));}};
}

customElements.define('wk-logo',class extends HTMLElement{
 connectedCallback(){
  if(!this.shadowRoot)this.attachShadow({mode:'open'}).innerHTML='<style>:host{display:inline-block;line-height:0}svg{display:block;overflow:visible}</style><svg height="'+(parseFloat(this.getAttribute('height'))||40)+'" role="img" aria-label="Walid Koujdal">'+'<path data-mi="" fill="currentColor"/><path data-ma="" fill="#FF6A13"/><path data-ni="" fill="currentColor"/><path data-nh="" fill="#FF6A13"/>'+'</svg>';
  this.wk=wk(this.shadowRoot.querySelector('svg'),this.closest('a,button')||this);
 }
 disconnectedCallback(){this.wk&&this.wk.stop();}
});
})();
