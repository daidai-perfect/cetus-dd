import{r as t,j as g,B as x,o as m}from"./vendor-HggGGlt5.js";const R=m`
  0% { background-color: rgba(104, 255, 216, 0.32); }
  100% { background-color: transparent; }
`,h=m`
  0% { background-color: rgba(255, 80, 115, 0.32); }
  100% { background-color: transparent; }
`,k=(n,r,i,e)=>{if(!(n==null||n===""||n==="--"||n===i))return typeof e=="number"&&typeof r=="number"&&Number.isFinite(e)&&Number.isFinite(r)&&r!==e?r>e?"up":"down":String(n).includes("-")&&!String(n).includes("+")?"down":"up"};function F({resetKey:n,text:r,value:i,children:e,...b}){const a=t.useRef(null),c=t.useRef({}),l=t.useRef({text:r,value:i}),[o,d]=t.useState(null);return l.current={text:r,value:i},t.useEffect(()=>{const s=l.current;if(a.current!==n){a.current=n,c.current=s,d(null);return}const f=c.current,p=k(s.text,s.value,f.text,f.value);c.current=s,p&&d(u=>({dir:p,id:((u==null?void 0:u.id)||0)+1}))},[n,r]),g.jsx(x,{as:"span",display:"inline-flex",alignItems:"center",maxW:"100%",borderRadius:"4px",px:"2px",py:"2px",lineHeight:"1",whiteSpace:"nowrap",verticalAlign:"middle",animation:o?`${o.dir==="up"?R:h} 0.7s ease-out`:void 0,...b,children:e},(o==null?void 0:o.id)||0)}export{F as P};
