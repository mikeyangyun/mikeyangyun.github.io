const weekly=document.querySelector("#weekly"),answers=[...weekly.querySelectorAll("textarea")],download=weekly.querySelector("button"),feedback=weekly.querySelector('[role="status"]');function checkAnswers(){download.disabled=!answers.some(e=>e.value.trim()),feedback.textContent=""}weekly.addEventListener("input",checkAnswers);const translation=document.querySelector(".language");translation?.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;try{sessionStorage.setItem("weekly:"+translation.pathname,JSON.stringify(answers.map(e=>e.value)))}catch{}}),window.addEventListener("pageshow",()=>{const e="weekly:"+location.pathname;try{const t=sessionStorage.getItem(e);if(sessionStorage.removeItem(e),t){const e=JSON.parse(t);answers.forEach((t,n)=>{t.value=e[n]||""})}}catch{}checkAnswers()}),weekly.addEventListener("submit",e=>{e.preventDefault();const n=(new Date).toLocaleDateString("sv-SE"),s=answers.map(e=>"## "+e.labels[0].firstChild.textContent.trim()+`

`+e.value.trim()),o="# "+weekly.dataset.title+" · "+n+`

`+s.join(`

`)+`
`,t=document.createElement("a");t.href=URL.createObjectURL(new Blob([o],{type:"text/markdown;charset=utf-8"})),t.download="weekly-"+n+".md",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4),feedback.textContent=weekly.dataset.status.replace("{file}",t.download)})