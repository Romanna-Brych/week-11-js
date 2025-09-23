import"./assets/styles-HMgub8T-.js";import{a as d}from"./assets/vendor-CWxt7QI6.js";const l="https://api.thecatapi.com/v1/breeds",u=document.querySelector("#search-form"),m=document.querySelector("#breed-input"),n=document.querySelector("#breeds-list"),c=document.querySelector("#loader"),s=document.querySelector("#cat-card");u.addEventListener("submit",f);h();function h(){d(l).then(e=>{n.insertAdjacentHTML("beforeend",p(e.data))}).catch(e=>{console.log(e)})}function p(e){return e.map(({name:a,id:o})=>`
  <option value="${a}" data-id="${o}"></option>
    `).join("")}function f(e){e.preventDefault();const a=m.value,o=[...n.options].find(t=>t.value.toLowerCase()===a.toLowerCase().trim());if(!o){alert("Немає такої породи");return}c.classList.remove("hidden");const r=o.dataset.id;console.log(r),d(`https://api.thecatapi.com/v1/images/search?limit=10&breed_ids=${r}`).then(t=>{if(console.log(t),t.data.length>0){const i=t.data[0].url;s.innerHTML=`
          <div class="card">
                        <img src="${i}" alt="${a}" class="card-img"/>
                        <div class="card-body">
                            <h3 class="card-title">${a}</h3>
                        </div>
                    </div>
          `}else s.innerHTML=`
                    <p class="error-text">Зображення не знайдено</p>
                `}).catch(t=>{console.log(t)}).finally(()=>{c.classList.add("hidden"),e.target.reset()})}
//# sourceMappingURL=page-3.js.map
