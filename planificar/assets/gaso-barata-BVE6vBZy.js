function o(r){const t=r.filter(n=>n!=null).sort((n,e)=>n-e);if(t.length===0)return-1/0;const a=t[Math.max(0,Math.ceil(t.length*.2)-1)];return t[Math.floor(t.length/2)]-a<.02?-1/0:a}export{o as u};
