import"./assets/styles-HMgub8T-.js";import{a as c}from"./assets/vendor-CWxt7QI6.js";const i="https://pixabay.com/api/",e="52315817-6546dbd007993710b423406a2",n=document.querySelector(".list");c(i,{params:{key:e,q:"cat"}}).then(t=>{console.log(t),n.insertAdjacentHTML("beforeend",r(t.data.hits))}).catch(t=>console.log(t));function r(t){return t.map(({previewURL:a,tags:o})=>`
  <li>
  <img src="${a}" alt="${o}" width="300"/>
  </li>`).join("")}
//# sourceMappingURL=page-2.js.map
