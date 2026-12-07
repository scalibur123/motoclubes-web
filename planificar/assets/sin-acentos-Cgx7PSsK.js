function r(n){return String(n??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}function o(n,t){const e=r(t).trim();return!e||r(n).includes(e)}export{o as c,r as p};
