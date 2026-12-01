import fs from'node:fs';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const ie=v=>typeof v=='object'&&v;
const th=v=>{throw v;};
const fn=x=>isFinite(x)?x:U;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function tk(s){s=s.trim();const o=[];let a=0;TR.lastIndex=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;let k=1;while(m[k]===undefined)k++;o.push(k<3?[0,k===1?+m[1]:m[2].slice(1,-1).replaceAll('""','"')]:k===3?[1,m[3].replaceAll('$','')]:k===4?[2,m[4].toUpperCase()]:[3,m[5]]);}return o;}
function ps(src,out){const t=tk(src);let i=0;const io=v=>t[i]&&t[i][0]===3&&t[i][1]===v;const bn=(nx,op)=>()=>{let a=nx();while(t[i]&&t[i][0]===3&&op.includes(t[i][1])){const o=t[i++][1];a=[2,o,a,nx()];}return a;};const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];const pr=()=>{const x=t[i++];if(!x)throw 0;if(x[0]===0)return[0,x[1]];if(x[0]===1){const a=cr(x[1]);if(io(':')){i++;const b=cr(t[i++][1]);const n=[3,a[0],a[1],b[0],b[1]];out.push(n);return n;}const n=[1,a[0],a[1]];out.push(n);return n;}if(x[0]===2){if(io('(')){i++;const g=[];if(!io(')')){g.push(cm());while(io(',')){i++;g.push(cm());}}i++;return[5,x[1],g];}if(x[1]==='TRUE'||x[1]==='FALSE')return[0,x[1]==='TRUE'];return[6,x[1]];}if(x[1]==='('){const e=cm();i++;return e;}throw 0;};const un=()=>io('-')?(i++, [4,un()]):io('+')?(i++,un()):pr();const pc=()=>{let a=un();while(io('%')){i++;a=[7,a];}return a;};const pw=bn(pc,['^']),pd=bn(pw,['*','/']),sm=bn(pd,['+','-']),ct=bn(sm,['&']),cm=bn(ct,['=','<>','<','>','<=','>=']);return cm();}
function ew(text){
 const at={};
 for(const line of text.split('\n')){if(!line)continue;const b=line.indexOf('\t'),p=line.slice(0,b),c=p.charCodeAt(0)-64,r=+p.slice(1),k=line.slice(b+1),f=k[0]==='=',R=[];at[r*32+c]={c,r,w:p,f,a:f?ps(k.slice(1),R):null,d:R,v:f?undefined:k[0]==="'"?k.slice(1):k==='TRUE'?true:k==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(k)?+k:k};}
 const L=Object.values(at),F=L.filter(x=>x.f);
 for(const x of F){const o=new Set();for(const t of x.d){if(t[0]===1){const g=at[t[2]*32+t[1]];if(g&&g.f)o.add(g);}else for(const g of F)if(g.c>=t[1]&&g.c<=t[3]&&g.r>=t[2]&&g.r<=t[4])o.add(g);}x.d=[...o];}
 const ci=new Set();
 for(const x of F){const sn=new Set([x]),st=[...x.d];while(st.length){const w=st.pop();if(w===x){ci.add(x);break;}if(!sn.has(w)){sn.add(w);st.push(...w.d);}}}
 const vl=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f||ci.has(x))return x.f?C:x.v;if(x.v===undefined){try{x.v=ev(x.a)??0;}catch(e){x.v=ie(e)?e:th(e);}}return x.v;};
 const tn=v=>{if(typeof v!='string')return ie(v)?th(v):+v;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:th(V);};
 const tt=v=>typeof v=='string'?v:v===null?'':ie(v)?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)));
 const tb=v=>typeof v=='boolean'?v:ie(v)?th(v):v===null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:th(V))(v.toUpperCase());
 const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const zb=v=>typeof v=='number'?0:typeof v=='string'?'':false;
 const or=(a,b)=>{if(ie(a)||ie(b))th(ie(a)?a:b);a=a??zb(b);b=b??zb(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
 const rc=n=>n[0]===3?n:n[0]===1?[3,n[1],n[2],n[1],n[2]]:null;
 const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o;};
 const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q)){if(ie(v))th(v);if(typeof v=='number')o.push(v);}}else o.push(tn(ev(x)));}return o;};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=or(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
 const ag=f=>a=>f(ns(a));
 const su=x=>x.reduce((a,b)=>a+b,0);
 const ni=(a,i)=>Math.trunc(tn(ev(a[i])));
 function sd(a,l){const t=tt(ev(a[0]));const n=a.length===2?Math.trunc(tn(ev(a[1]))):1;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);}
 function pt(a,k){let n=Math.floor(tn(ev(a[0])));if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
 const G={
  SUM:ag(x=>fn(su(x))),
  AVERAGE:ag(x=>x.length?fn(su(x)/x.length):D),
  MIN:ag(x=>x.length?Math.min(...x):0),
  MAX:ag(x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++;}else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&NR.test(v))n++;}}return n;},
  IF:a=>{const c=tb(ev(a[0]));if(c)return ev(a[1]);return a.length===3?ev(a[2]):false;},
  VLOOKUP:a=>{const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=ni(a,2);const p=a.length===4?tb(ev(a[3])):true;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cs([3,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return vl(q[1]+c-1,q[2]+k);},
  INDEX:a=>{const q=rc(a[0]);if(!q)return V;let r=ni(a,1);let c=1;if(a.length===3)c=ni(a,2);if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return vl(q[1]+c-1,q[2]+r-1);},
  MATCH:a=>{const v=ev(a[0]);if(ie(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3)t=Math.sign(ni(a,2));if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,cs(q),t);return k<0?A:k+1;},
  CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=tt(v);}return s;},
  LEFT:a=>sd(a,true),
  RIGHT:a=>sd(a,false),
  LEN:a=>tt(ev(a[0])).length,
  DATE:a=>{const p=a.map(x=>Math.trunc(tn(ev(x))));if(p[0]<1900||p[0]>9999)return U;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(!(s>=61&&s<=2958465))return U;return s;},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 function ev(n){if(!n)return V;switch(n[0]){case 0:return n[1];case 1:return vl(n[1],n[2]);case 3:return V;case 6:return N;case 4:{const x=tn(ev(n[1]));return -x;}case 7:return tn(ev(n[1]))/100;case 5:{const f=G[n[1]];return f===undefined?N:f(n[2]);}case 2:{const a=ev(n[2]);let b;try{b=ev(n[3])}catch(e){b=e}return bn(n[1],a,b);}}}
 function bn(op,a,b){if(op==='&')return tt(a)+tt(b);if('+-*/^'.includes(op)){const x=tn(a),y=tn(b);if(op==='^'){if(x===0)return y===0?U:y<0?D:0;const p=x**y;return p!=p?U:fn(p);}return({'+':fn(x+y),'-':fn(x-y),'*':fn(x*y),'/':y===0?D:fn(x/y)})[op];}const o=or(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;}
 let o='';
 for(const x of L)if(x.f){const v=vl(x.c,x.r);o+=x.w+'\t'+(ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':''+v)+'\n';}
 return o;
}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',ew(''+fs.readFileSync(I+'/'+id+'/workbook.txt')));}
