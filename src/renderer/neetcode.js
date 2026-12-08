import problems from "../data/neetcode-index.json";
import evidence from "../data/accuracy-results.json";

let category = "";
let query = "";
let statusFilter = "All";
let level="All";
const categories = [...new Set(problems.map(p=>p.category))];
function address(p){return "https://leetcode.com/problems/"+p.slug+"/";}

export function neetcodeView(state,button,escape){
  const solved=problems.filter(p=>state.reviewed[address(p)]).length;
  const options=categories.map(c=>'<option '+(c===category?'selected':'')+'>'+escape(c)+'</option>').join('');
  const groups=categories.filter(c=>!category||category===c).map(c=>{
    const items=problems.filter(p=>p.category===c);
    const rows=items.map(p=>{
      const url=address(p);
      return '<div class="nc-row" data-title="'+escape(p.title.toLowerCase())+'"><label><input type="checkbox" data-act="nc-done" data-arg="'+url+'" '+(state.reviewed[url]?'checked':'')+'><span>'+escape(p.title)+'</span></label><span class="nc-level">'+escape(p.difficulty)+'</span><small>'+p.approaches+' approaches</small>'+button('Practice','open-problem',JSON.stringify([url,p.title]))+'</div>';
    }).join('');
    return '<section class="panel nc-group"><h2>'+escape(c)+'</h2>'+rows+'</section>';
  }).join('');
  return '<section class="panel"><p><strong>'+solved+' / 150 solved</strong> · Java and C++</p><progress aria-label="Problems solved" max="150" value="'+solved+'"></progress><div class="nc-filters"><label>Category<select id="nc-category"><option value="">All categories</option>'+options+'</select></label><label>Progress<select id="nc-status">'+["All","Solved","Unsolved"].map(s=>'<option '+(s===statusFilter?"selected":"")+'>'+s+'</option>').join("")+'</select></label><label>Difficulty<select id="nc-level">'+["All","Easy","Medium","Hard"].map(s=>'<option '+(s===level?"selected":"")+'>'+s+'</option>').join("")+'</select></label><label>Find a problem<input type="search" id="nc-query" value="'+escape(query)+'"></label></div></section>'+groups+'<p id="nc-empty" hidden>No matching problems.</p>';
}
export function filterProblems(value=query){
  query=value;
  let total=0;
  for(const group of document.querySelectorAll('.nc-group')){
    let visible=0;
    for(const row of group.querySelectorAll('.nc-row')){
      const solved=row.querySelector("input").checked;
      row.hidden=(level!=="All" && row.querySelector(".nc-level").textContent!==level)||(statusFilter==="Solved" && !solved)||(statusFilter==="Unsolved" && solved)||!row.dataset.title.includes(value.trim().toLowerCase());
      if(!row.hidden) visible++;
    }
    group.hidden=!visible;
    total+=visible;
  }
  document.querySelector('#nc-empty').hidden=total>0;
}
export function selectStatus(value){statusFilter=value;filterProblems();}
export function selectCategory(value){category=value;}
export function accuracyView(escape){
  const sections=Object.entries(evidence).map(([slug,methods])=>{
    const runs=Object.values(methods).flatMap(Object.values);
    const passed=runs.reduce((n,r)=>n+r.passed,0),total=runs.reduce((n,r)=>n+r.total,0);
    const details=Object.entries(methods).map(([name,langs])=>{
      const results=Object.entries(langs).map(([lang,r])=>{
        const c=r.failure||r.sample;
        return '<section><h4>'+ (lang==='cpp'?'C++':'Java')+'</h4><strong>'+r.passed+' / '+r.total+' checks passed</strong><p>'+ (r.failure?'Failing example':'Example tested')+'</p><dl><dt>Sorted input</dt><dd>['+escape(c.nums.join(', '))+']</dd><dt>Find</dt><dd>'+escape(String(c.target))+'</dd><dt>Expected index</dt><dd>'+escape(String(c.expected))+'</dd><dt>Returned index</dt><dd>'+escape(String(c.actual))+'</dd></dl></section>';
      }).join('');
      return '<details class="lab-method"><summary>'+escape(name)+'</summary><div class="lab-results">'+results+'</div></details>';
    }).join('');
    return '<section class="panel"><h2>'+escape(slug.replaceAll('-',' ').replace(/^./,s=>s.toUpperCase()))+'</h2><p><strong>'+passed+' of '+total+' checks passed</strong> across '+Object.keys(methods).length+' approaches in Java and C++.</p>'+details+'</section>';
  }).join('');
  return '<section class="panel"><h2>What was tested?</h2><p>This page shows tests run when the release was built. For Binary Search, a linear scan independently found the expected index for each input. Each Java and C++ implementation received the same inputs, including missing targets and negative numbers.</p><p>Coverage is currently 1 of 150 NeetCode problems. Generated drafts have separate verification status.</p></section>'+sections;
}

export function selectLevel(value){level=value;filterProblems();}

export function catalogPosition(){return {category,query,statusFilter,level};}
export function restoreCatalog(position){({category,query,statusFilter,level}=position);}
