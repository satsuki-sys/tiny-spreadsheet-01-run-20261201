import*as f from'node:fs';
const[D,V,R,N,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const isE=v=>v?.e;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tok(s){const o=[];let a=0,m;while(s.slice(a).trim()){TR.lastIndex=a;m=TR.exec(s);a=TR.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1)]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4]]:[4,m[5]]);}return o;}
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){const ts=tok(src);let i=0,q;const op=v=>ts[i]?.[0]==4&&ts[i][1]==v;
const pr=o=>'<=>'.includes(o[0])?1:o=='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o=='^'?5:0;
const A=()=>{const t=ts[i++];if(t[0]<2)return[1,t[1]];if(t[0]==2){const p=t[1].split(':');if(p.length==1)return[2,...cc(p[0])];const a=cc(p[0]),b=cc(p[1]);for(const j of[0,1])if(a[j]>b[j])[a[j],b[j]]=[b[j],a[j]];return[3,...a,...b];}if(t[0]==3){if(op('(')){i++;const a=[];while(!op(')')){a.push(E(1));op(',')&&i++;}i++;return[4,t[1],a];}return t[1]=='TRUE'||t[1]=='FALSE'?[1,t[1]=='TRUE']:[5,t[1]];}if(t[1]=='('){const e=E(1);i++;return e;}};
const U=()=>{let a;if(ts[i]?.[0]==4&&'+-'.includes(ts[i][1]))a=[6,ts[i++][1],U()];else a=A();while(op('%'))a=[6,'%',a],i++;return a;};
const E=p=>{let a=U();while(ts[i]?.[0]==4&&(q=pr(ts[i][1]))>=p){a=[0,ts[i++][1],a,E(q+1)];}return a;};
return E(1);}
const constOf=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:c==String(+c)?+c:c;
const EP=-22091616e5;
function makeSheet(cells){
const at={};
for(const cl of cells){const g=cl[3][0]=='=';at[cl[2]*32+cl[1]]=[cl[0],cl[1],cl[2],g,g?parse(cl[3].slice(1)):null,g?undefined:constOf(cl[3])];}
const fs=Object.values(at).filter(x=>x[3]);
const dp=(n,o)=>{if(n[0]==2){const g=at[n[2]*32+n[1]];g&&g[3]&&o.add(g);}else if(n[0]==3){for(const g of fs)if(!(g[1]<n[1]||g[1]>n[3]||g[2]<n[2]||g[2]>n[4]))o.add(g);}else for(const x of n)if(Array.isArray(x))dp(x,o);};
for(const x of fs){const o=new Set();dp(x[4],o);x[6]=[...o];}
const circ=new Set();
for(const x of fs){const s=new Set(),t=[x];while(t.length){const v=t.pop();for(const w of v[6]){if(w===x)circ.add(x);if(!s.has(w))s.add(w),t.push(w);}}}
const fin=x=>Number.isFinite(x)?x:U;
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x[3])return x[5];if(circ.has(x))return C;return x[5]===undefined?x[5]=ev(x[4])??0:x[5];};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/;let m,u,v,s,t,x,y,p,r,n,d;
const toN=v=>typeof v=='number'||typeof v=='boolean'?+v:v===null?0:isE(v)?v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='string'?(u=v.toUpperCase())=='TRUE'||u=='FALSE'?u=='TRUE':V:v!==0;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const rct=n=>n[0]==3?n:n[0]==2?[3,n[1],n[2],n[1],n[2]]:null;
const cof=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=rct(n);for(const v of q?cof(q):[toN(ev(n))]){if(isE(v))return v;if(typeof v=='number')o.push(v);}}return o;};
const lk=(v,l,t)=>{let g=-1,k=-1;for(const x of l){k++;if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(!o&&!t)return k;if(t){if(o*t<1)g=k;else break;}}return g;};
const w=(a,i)=>((v=toN(ev(a[i]))),isE(v)?v:Math.trunc(v));
const sm=(a,d)=>{const x=nums(a);if(isE(x))return x;let s=0;for(v of x)s+=v;return d?x.length?fin(s/x.length):D:fin(s);};
const mm=(a,fn)=>{const x=nums(a);return isE(x)?x:x.length?x.reduce((y,v)=>fn(v,y)?v:y):0;};
const F={__proto__:null,
SUM:sm,AVERAGE:a=>sm(a,1),
MIN:a=>mm(a,(v,y)=>v<y),MAX:a=>mm(a,(v,y)=>v>y),
COUNT:a=>{let n=0;for(const x of a){const q=rct(x);for(const v of q?cof(q):[ev(x)]){if(typeof v=='number')n++;else if(!q&&(typeof v=='boolean'||typeof v=='string'&&NR.test(v)))n++;}}return n;},
IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rct(a[1]);if(!q)return V;let c=w(a,2),k;if(isE(c))return c;const p=a.length==4?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;return(k=lk(v,cof([3,q[1],q[2],q[1],q[4]]),p?1:0))<0?A:cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=rct(a[0]);if(!q)return V;let r=w(a,1);if(isE(r))return r;let c=1;if(a.length==3){c=w(a,2);if(isE(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}return r<1||c<1?V:r>q[4]-q[2]+1||c>q[3]-q[1]+1?R:cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rct(a[1]);if(!q)return V;const t=a.length==3?w(a,2):1;if(isE(t))return t;if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,cof(q),Math.sign(t));return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const n of a){const q=rct(n);for(const v of q?cof(q):[ev(n)]){if(isE(t=toT(v)))return t;s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{const p=[w(a,0),w(a,1),w(a,2)];for(const x of p)if(isE(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(new Date(0).setUTCFullYear(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:U;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){const t=toT(ev(a[0]));if(isE(t))return t;n=a.length==2?w(a,1):1;if(isE(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):'';}
function part(a,k){return(n=toN(ev(a[0])),isE(n))?n:(n=Math.floor(n),n<61||n>2958465)?U:(d=new Date(EP+n*864e5),[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]);}
function ev(n){const k=n[0];if(k==1)return n[1];if(k==2)return cv(n[1],n[2]);if(k==3)return V;if(k==5)return N;if(k==6){const v=ev(n[2]);if(n[1]=='+')return v;const x=toN(v);return isE(x)?x:n[1]=='%'?x/100:-x||0;}if(k==4){const g=F[n[1]];return g?g(n[2]):N;}return bi(n[1],ev(n[2]),ev(n[3]));}
function bi(o,a,b){if(o=='&')return(s=toT(a),isE(s)?s:(t=toT(b),isE(t)?t:s+t));if('<=>'.includes(o[0]))return isE(a)?a:isE(b)?b:(r=ord(a,b),o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0);return(x=toN(a),isE(x))?x:(y=toN(b),isE(y))?y:o=='/'?y?fin(x/y):D:o!='^'?fin(o=='+'?x+y:o=='-'?x-y:x*y):x==0?y==0?U:y<0?D:0:(p=x**y,p!==p)?U:fin(p);}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v;
return fs.map(x=>x[0]+'\t'+fmt(cv(x[1],x[2]))+'\n').join('');}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of f.readdirSync(I).sort()){const cells=[];for(const l of f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(l){const t=l.split('\t'),r=t[0];cells.push([r,r.charCodeAt(0)-64,+r.slice(1),t[1]]);}}f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',makeSheet(cells));}
