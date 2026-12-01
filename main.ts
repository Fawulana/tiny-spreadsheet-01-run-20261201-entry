import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs'
const[VE,NE,DE,AE,RE,CE,NQ]=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#CIRC!','#NAME?'].map(x=>({e:x})),
Z=v=>v&&v.e,
N=v=>{if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return+v;if(v.e)return v;const m=/^\s*([+-]?\d*\.?\d+([eE][+-]?\d+)?)(%?)\s*$/.exec(v);return m?+m[1]*(m[3]?.01:1):VE},
T=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='number'?+v.toPrecision(15)+'':v,
Y=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v==null)return false;if(v.e)return v;return{true:1,false:0}[v.toLowerCase()]??VE},
J=isFinite,tr=Math.trunc,ty=v=>typeof v=='number'?0:typeof v=='string'?1:2,
c4=(x,y)=>{x??=[0,'',false][ty(y)];y??=[0,'',false][ty(x)];const g=ty(x)-ty(y);return g||(typeof x=='number'?x<y?-1:x>y?1:0:typeof x=='string'?(x=x.toLowerCase(),y=y.toLowerCase(),x<y?-1:x>y?1:0):(x?1:0)-(y?1:0))},
Q=(o,x,y)=>{const g=c4(x,y);return{'=':!g,'<>':!!g,'<':g<0,'>':g>0,'<=':g<=0,'>=':g>=0}[o]},
AR=g=>(x,y)=>{x=N(x);if(Z(x))return x;y=N(y);if(Z(y))return y;const r=g(x,y);return Z(r)?r:J(r)?r:NE},
B={'+':AR((x,y)=>x+y),'-':AR((x,y)=>x-y),'*':AR((x,y)=>x*y),'/':AR((x,y)=>y?x/y:DE),'^':AR((x,y)=>!x&&!y?NE:!x&&y<0?DE:x**y),'&':(x,y)=>T(x)+T(y)},
TK=/(?:(\d*\.?\d+)|("(?:[^"]|"")*")|([A-Za-z]\$?\d+(?::\$?[A-Za-z]\$?\d+)?)|([A-Za-z]\w*)|([<>=]+|[-+*/^&%,()]))/g,
A=s=>[s.charCodeAt(0)&31,+s.slice(1)];
const P=s=>{const ts=[...s.matchAll(TK)];let i=0;const op=v=>ts[i]?.[5]===v;
const bin=(nx,os)=>()=>{let x=nx();while(os.includes(ts[i]?.[5])){const o=ts[i++][5];x=[6,o,x,nx()]}return x};
const prim=()=>{const t=ts[i++]||[];
if(t[1])return[0,+t[1]];
if(t[2])return[0,t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const q=t[3].replace(/\$/g,'').split(':').map(A),u=q[0],v=q[1]||u;return[1,Math.min(u[0],v[0]),Math.min(u[1],v[1]),Math.max(u[0],v[0]),Math.max(u[1],v[1]),!q[1]]}
if(t[4]){const w=t[4].toUpperCase();
if(op('(')){i++;const x=[];while(!op(')')){x.push(cmp());if(op(','))i++}i++;return[5,w,x]}
return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[5,w.toLowerCase(),[]]}
if(t[5]==='('){const x=cmp();i++;return x}
return VE};
const un=()=>op('-')?(i++,[6,'-',[0,0],un()]):op('+')?(i++,un()):pct();
const pct=()=>{let x=prim();while(op('%')){i++;x=[6,'/',x,[0,100]]}return x};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'<><=>=<>');
return cmp()};
const W=text=>{const C={},O=[],fk=[];
for(const line of text.split('\n')){if(!line)continue;
const[ref,s]=line.split('\t'),p=A(ref),x={},k=p[0]+p[1]*64;
if(s[0]==='='){x.ast=P(s.slice(1));O.push([ref,...p]);fk.push(k)}
else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
C[k]=x}
const G=(n,add)=>{if(n[0]===1){for(let r=n[2];r<=n[4];r++)for(let q=n[1];q<=n[3];q++)add(q,r)}else for(const q of n)if(q?.pop)G(q,add)};
const ed={};
for(const k of fk){const s=new Set();G(C[k].ast,(q,r)=>{const j=q+r*64;C[j]?.ast&&s.add(j)});ed[k]=s}
const S={};
for(const k of fk){const q=[...ed[k]],v={[k]:1};let f=0;while(q[0]){const x=q.pop();if(x===k){f=1;break}if(!v[x]){v[x]=1;q.push(...ed[x])}}if(f)S[k]=1}
const g=(q,r)=>{const k=q+r*64,x=C[k];if(!x)return null;if('v'in x)return x.v;if(S[k])return x.v=CE;return x.v=ev(x.ast)};
const wq=q=>q[0]===1?q.slice(1,5):0;
const R=n=>{if(n[0]!==1)return null;const o=[];for(let r=n[2];r<=n[4];r++)for(let q=n[1];q<=n[3];q++)o.push(g(q,r));return o};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||Z(x)||typeof x!==typeof v)continue;const h=c4(x,v);if(t?(t>0)===(h>0)&&h:!h){if(t)break;return k}if(t)f=k}return f};
const U=x=>{const o=[];for(const n of x){const cs=R(n);if(cs){for(const v of cs){if(Z(v))return v;typeof v=='number'&&o.push(v)}}else{const v=N(ev(n));if(Z(v))return v;o.push(v)}}return o};
const sm=x=>{const n=U(x);if(Z(n))return n;const s=n.reduce((a,v)=>a+v,0);return J(s)?[s,n.length]:NE};
const MM=(x,h)=>{const n=U(x);if(Z(n))return n;return n.length?n.reduce((m,v)=>h?v>m?v:m:v<m?v:m):0};
const LR=(x,l)=>{const v=ev(x[0]);if(Z(v))return v;const s=T(v),n=x[1]?N(ev(x[1])):1;if(Z(n))return n;const k=tr(n);return k<0?VE:l?s.slice(0,k):k?s.slice(-k):''};
const YMD=(x,k)=>{const v=N(ev(x[0]));if(Z(v))return v;const s=Math.floor(v);return s<61||s>2958465?NE:+new Date((s-25569)*864e5).toISOString().slice(0,10).split('-')[k]};
const F={SUM:[1,99,x=>{const r=sm(x);return r[0]??r}],AVERAGE:[1,99,x=>{const r=sm(x);return Z(r)?r:r[1]?r[0]/r[1]:DE}],MIN:[1,99,x=>MM(x,0)],MAX:[1,99,x=>MM(x,1)],
COUNT:[1,99,x=>{let n=0;for(const q of x){const cs=R(q);if(cs){for(const v of cs)typeof v=='number'&&n++}else{const v=ev(q);if(!Z(v)&&v!=null&&!(typeof v=='string'&&Z(N(v))))n++}}return n}],
IF:[2,3,x=>{const b=Y(ev(x[0]));if(Z(b))return b;return b?ev(x[1]):x[2]?ev(x[2]):false}],
VLOOKUP:[3,4,x=>{const v=ev(x[0]);if(Z(v))return v;if(v==null)return AE;const w=wq(x[1]);if(!w)return VE;const q=N(ev(x[2]));if(Z(q))return q;const col=tr(q);const ap=x[3]?Y(ev(x[3])):true;if(Z(ap))return ap;if(col<1)return VE;if(col>w[2]-w[0]+1)return RE;const k=L(v,R([1,w[0],w[1],w[0],w[3],0]),ap?1:0);return k<0?AE:g(w[0]+col-1,w[1]+k)}],
INDEX:[2,3,x=>{const w=wq(x[0]);if(!w)return VE;const h=w[3]-w[1]+1,wd=w[2]-w[0]+1;let r=1,q=1;const t=N(ev(x[1]));if(Z(t))return t;if(x.length===2){const n=tr(t);if(h===1&&wd>1)q=n;else r=n}else{r=tr(t);const u=N(ev(x[2]));if(Z(u))return u;q=tr(u)}if(r<1||q<1)return VE;if(r>h||q>wd)return RE;return g(w[0]+q-1,w[1]+r-1)}],
MATCH:[2,3,x=>{const v=ev(x[0]);if(Z(v))return v;if(v==null)return AE;const w=wq(x[1]);if(!w)return VE;const t=x[2]?N(ev(x[2])):1;if(Z(t))return t;const tp=Math.sign(tr(t));if(w[3]>w[1]&&w[2]>w[0])return AE;const k=L(v,R(x[1]),tp);return k<0?AE:k+1}],
CONCAT:[1,99,x=>{let s='';for(const q of x)for(const v of R(q)||[ev(q)]){if(Z(v))return v;s+=T(v)}return s}],
LEFT:[1,2,x=>LR(x,1)],RIGHT:[1,2,x=>LR(x,0)],
LEN:[1,1,x=>{const v=ev(x[0]);return Z(v)?v:T(v).length}],
DATE:[3,3,x=>{const y=N(ev(x[0])),m=N(ev(x[1])),z=N(ev(x[2]));if(Z(y))return y;if(Z(m))return m;if(Z(z))return z;const Y=tr(y),s=Date.UTC(Y,tr(m)-1,tr(z))/864e5+25569;return Y<1900||Y>9999||!J(s)||s<61||s>2958465?NE:s}],
YEAR:[1,1,x=>YMD(x,0)],MONTH:[1,1,x=>YMD(x,1)],DAY:[1,1,x=>YMD(x,2)]};
const ev=n=>{const k=n[0];
if(k===0)return n[1];
if(k===1)return n[5]?g(n[1],n[2]):VE;
if(k===5){const h=F[n[1]],a=n[2];return!h?NQ:a.length<h[0]|a.length>h[1]?VE:h[2](a)}
const l=ev(n[2]),r=ev(n[3]);return Z(l)?l:Z(r)?r:B[n[1]]?B[n[1]](l,r):Q(n[1],l,r)};
const fmt=v=>v==null?'0':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e||v+'';
return O.map(z=>z[0]+'\t'+fmt(g(z[1],z[2]))+'\n').join('')};
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
for(const id of b(I)){const f=I+'/'+id+'/workbook.txt',o=O+'/'+id;a(o,{recursive:true});let v,t;try{t=c(f,'utf8');v=W(t)}catch(e){v=t?(t.match(/^\w+\t=/gm)||[]).join('').replace(/=/g,'0\n'):''}d(o+'/values.txt',v)}
