import*as s from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[e1,e2,e3,e4,e5,e6,e7]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v&&typeof v=='object'&&v.e;
const f=x=>isFinite(x)?x:e6;
const t=v=>e(v)?v:Math.trunc(v);
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function K(s){const o=[];let a=0;while(a<s.length){if(!/\S/.test(s.slice(a)))break;R.lastIndex=a;const m=R.exec(s);if(!m)throw 0;a=R.lastIndex;let k=1;while(m[k]===undefined)k++;o.push([k<3?'n':k==3?'r':k==4?'w':'o',k==1?+m[1]:k==2?m[2].slice(1,-1).replace(/""/g,'"'):k==3?m[3].replace(/\$/g,''):k==4?m[4].toUpperCase():m[5]])}return o}
function J(s){const q=K(s);let i=0;const O=v=>q[i]?.[0]=='o'&&q[i][1]==v,X=v=>{if(!O(v))throw 0;i++};
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const A=()=>{const x=q[i++];if(!x)throw 0;if(x[0]=='n')return x;if(x[0]=='r'){const p=x[1].split(':'),A=p[0],B=p[1]||p[0],a=A.charCodeAt(0)-64,b=B.charCodeAt(0)-64,c=+A.slice(1),d=+B.slice(1);return p.length<2?['r',a,c]:['R',a<b?a:b,c<d?c:d,a<b?b:a,c<d?d:c]}
if(x[0]=='w'){if(O('(')){i++;const g=[];while(!O(')')){g.push(P(0));if(O(','))i++;else break}X(')');return['f',x[1],g]}return{TRUE:['n',true],FALSE:['n',false]}[x[1]]||['w',x[1]]}
if(x[1]=='('){const z=P(0);X(')');return z}throw 0};
const U=()=>{let a=O('-')||O('+')?['u',q[i++][1],U()]:A();while(O('%')){i++;a=['p',a]}return a};
const P=p=>{let a=U();while(q[i]?.[0]=='o'){const o=q[i][1];if(!(PR[o]>=p))break;i++;a=['b',o,a,P(PR[o]+1)]}return a};
const z=P(0);if(q[i]!==undefined)throw 0;return z}
function Z(x){
const g=[],A=[];
for(const l of x.split('\n')){if(!l)continue;const b=l.indexOf('\t'),r=l.slice(0,b),c=l.slice(b+1),o=r.charCodeAt(0)-64,n=+r.slice(1),d=c[0]=='=';
const w={ref:r,c:o,r:n};
if(d){try{w.ast=J(c.slice(1))}catch{w.ast=['w','?']}A.push(w)}else w.v=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
g[n*32+o]=w}
for(const w of A){const s=new Set(),k=[w];let b=false;
const Y=v=>{if(v===w)b=true;else if(!s.has(v)){s.add(v);k.push(v)}};
const W=n=>{if(n[0]=='r'){const v=g[n[2]*32+n[1]];if(v&&v.ast)Y(v)}else if(n[0]=='R'){for(const v of A)if(v.c>=n[1]&&v.c<=n[3]&&v.r>=n[2]&&v.r<=n[4])Y(v)}else if(n[0]=='b'){W(n[2]);W(n[3])}else if(n[0]=='u')W(n[2]);else if(n[0]=='p')W(n[1]);else if(n[0]=='f')for(const h of n[2])W(h)};
while(k.length&&!b)W(k.pop().ast);
if(b)w.v=e7}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):e1};
const X=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:e1;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const cc=(p,q)=>p<q?-1:p>q?1:0;
const O=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);if(k(a)!==k(b))return k(a)<k(b)?-1:1;return k(a)==1?cc(a.toLowerCase(),b.toLowerCase()):cc(a,b)};
const V=(c,r)=>{const x=g[r*32+c];return!x?null:!x.ast?x.v:x.v!==undefined?x.v:(x.v=j(x.ast))===null?x.v=0:x.v};
const Q=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const L=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const U=(v,l,w)=>{let h=-1;for(let z=0;z<l.length;z++){const x=l[z];if(x===null||e(x)||k(x)!==k(v))continue;const o=O(x,v);if(w===0){if(o===0)return z}else if(w===1?o<=0:o>=0)h=z;else break}return h};
const G=a=>{const o=[];for(const n of a){const q=Q(n);if(q!==null){for(const v of L(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(j(n));if(e(v))return v;o.push(v)}}return o};
const a=(n,l,h)=>n.length>=l&&n.length<=h;
const ag=(n,m)=>{const s=G(n);if(e(s))return s;let o=m<2?0:s.length?s[0]:0;for(const v of s){if(m<2)o+=v;else if(m==2?v<o:v>o)o=v}return m==0?f(o):m==1?s.length?f(o/s.length):e2:o};
const H=(n,l)=>a(n,1,2)?(s=>{if(e(s))return s;const p=n.length==2?t(N(j(n[1]))):1;if(e(p))return p;if(p<0)return e1;return l?s.slice(0,p):p===0?'':s.slice(-p)})(X(j(n[0]))):e1;
const Y2=(n,w)=>{if(!a(n,1,1))return e1;let s=N(j(n[0]));if(e(s))return s;s=Math.floor(s);if(s<61||s>2958465)return e6;const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][w]};
const S={SUM:n=>ag(n,0),AVERAGE:n=>ag(n,1),MIN:n=>ag(n,2),MAX:n=>ag(n,3),
COUNT(n){let o=0;for(const h of n){const q=Q(h);if(q!==null){for(const v of L(q))if(typeof v=='number')o++}else{const v=j(h);if(typeof v=='number'||typeof v=='boolean')o++;else if(typeof v=='string'&&NR.test(v))o++}}return o},
IF:n=>a(n,2,3)?(o=>e(o)?o:o?j(n[1]):n.length==3?j(n[2]):false)(B(j(n[0]))):e1,
VLOOKUP(n){if(!a(n,3,4))return e1;const v=j(n[0]);if(e(v))return v;if(v===null)return e5;const q=Q(n[1]);if(q===null)return e1;const o=t(N(j(n[2])));if(e(o))return o;const p=n.length==4?B(j(n[3])):true;if(e(p))return p;if(o<1)return e1;if(o>q[3]-q[1]+1)return e3;const z=U(v,L(['R',q[1],q[2],q[1],q[4]]),p?1:0);return z<0?e5:V(q[1]+o-1,q[2]+z)},
INDEX(n){if(!a(n,2,3))return e1;const q=Q(n[0]);if(q===null)return e1;let o=t(N(j(n[1])));if(e(o))return o;let p=1;if(n.length==3){p=t(N(j(n[2])));if(e(p))return p}else if(q[2]==q[4]&&q[3]>q[1]){p=o;o=1}if(o<1||p<1)return e1;if(o>q[4]-q[2]+1||p>q[3]-q[1]+1)return e3;return V(q[1]+p-1,q[2]+o-1)},
MATCH(n){if(!a(n,2,3))return e1;const v=j(n[0]);if(e(v))return v;if(v===null)return e5;const q=Q(n[1]);if(q===null)return e1;let w=n.length==3?t(N(j(n[2]))):1;if(e(w))return w;w=Math.sign(w);if(q[2]!=q[4]&&q[1]!=q[3])return e5;const z=U(v,L(q),w);return z<0?e5:z+1},
CONCAT(n){let s='';for(const h of n){const q=Q(h),p=q!==null?L(q):[j(h)];for(const v of p){const o=X(v);if(e(o))return o;s+=o}}return s},
LEFT:n=>H(n,true),RIGHT:n=>H(n,false),
LEN:n=>n.length==1?(s=>e(s)?s:s.length)(X(j(n[0]))):e1,
DATE(n){if(!a(n,3,3))return e1;const[y,m,d]=n.map(h=>t(N(j(h))));for(const v of[y,m,d])if(e(v))return v;if(y<1900||y>9999)return e6;const s=Date.UTC(y,m-1,1)/864e5+25569+d-1;return s!=s||s<61||s>2958465?e6:s},
YEAR:n=>Y2(n,0),MONTH:n=>Y2(n,1),DAY:n=>Y2(n,2)};
function j(n){const[k,a,b,c]=n;switch(k){case'n':return a;case'r':return V(a,b);case'R':return e1;case'w':return e4;case'u':{const v=j(b);if(a=='+')return v;const x=N(v);return e(x)?x:-x||0}case'p':{const x=N(j(a));return e(x)?x:x/100}case'f':{const s=S[a];return s===undefined?e4:s(b)}case'b':return bn(a,j(b),j(c))}}
const bn=(o,p,s)=>{if(o=='&'){const u=X(p);if(e(u))return u;const v=X(s);return e(v)?v:u+v}if('=<> <= >='.includes(o)){if(e(p))return p;if(e(s))return s;const v=O(p,s);return o=='='?v==0:o=='<>'?v!=0:o=='<'?v<0:o=='>'?v>0:o=='<='?v<=0:v>=0}const u=N(p);if(e(u))return u;const v=N(s);if(e(v))return v;if(o!='^')return o=='+'?f(u+v):o=='-'?f(u-v):o=='*'?f(u*v):v==0?e2:f(u/v);if(u==0&&v<=0)return v==0?e6:e2;const w=Math.pow(u,v);return w!=w?e6:f(w)};
const m=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
return A.map(w=>w.ref+'\t'+m(V(w.c,w.r))+'\n').join('')}
for(const d of s.readdirSync(I)){const o=O+'/'+d;s.mkdirSync(o,{recursive:true});s.writeFileSync(o+'/values.txt',Z(s.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
