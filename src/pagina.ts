// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Olive Oil Tasting Notebook · ara1973</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 92% -10%,#f472b633,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#f472b6}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#f472b6;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#f472b6;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#f472b6;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#f472b6;border:1.5px solid #f472b6;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#f472b614;border:1px solid #f472b655;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px;text-align:left}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:#f472b6;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(260px,5fr) minmax(300px,7fr);gap:22px}.hero{background:linear-gradient(200deg,#1d1626,#101826)}.form{grid-template-columns:1fr 1fr}.stat{border-radius:22px 4px 22px 4px}
@media(max-width:760px){.wrap{grid-template-columns:1fr!important}.form{grid-template-columns:1fr}}
</style></head><body>
<header><div><h1><span class="num">ara1973</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="olive branch with droplets"><path d="M28 168 C110 140 210 84 292 30" fill="none" stroke="#65a30d" stroke-width="6" stroke-linecap="round"/><g fill="#84cc16"><ellipse cx="86" cy="118" rx="26" ry="11" transform="rotate(-38 86 118)"/><ellipse cx="140" cy="92" rx="26" ry="11" transform="rotate(-38 140 92)"/><ellipse cx="194" cy="66" rx="26" ry="11" transform="rotate(-38 194 66)"/><ellipse cx="246" cy="42" rx="22" ry="10" transform="rotate(-38 246 42)"/></g><g fill="#3f6212"><circle cx="112" cy="136" r="14"/><circle cx="168" cy="108" r="14"/><circle cx="222" cy="80" r="14"/></g><g fill="#f472b6"><path d="M86 150 q12 17 0 28 q-12-11 0-28"/><path d="M196 118 q12 17 0 28 q-12-11 0-28"/><path d="M262 74 q10 14 0 23 q-10-9 0-23"/></g></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Olive Oil Tasting Notebook", "subtitle": "Olive oil grades, tasting and storage notebook", "hero": "An olive branch, droplets falling", "run": "Score the oil", "demo": "Load demo", "result": "Tasting notes", "note": "Dark, cool and sealed: light and heat age oil fast.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_grade": "Grade", "f_volume_ml": "Bottle (ml)", "f_months_since_harvest": "Months since harvest", "f_storage": "Storage", "f_use": "Use", "opt_extra_virgin": "Extra virgin", "opt_virgin": "Virgin", "opt_refined_blend": "Refined blend", "opt_pomace": "Pomace", "opt_dark_cool": "Dark & cool", "opt_pantry": "Pantry", "opt_near_stove": "Near stove", "opt_clear_bottle_sun": "Clear bottle in sun", "opt_finishing": "Finishing", "opt_salad": "Salad", "opt_saute": "Sauté", "opt_deep_fry": "Deep fry", "r_grade": "Grade", "r_volume_ml": "Bottle (ml)", "r_quality_score": "Quality score (/100)", "r_smoke_point_c": "Smoke point (°C)", "r_tablespoons": "Tablespoons", "r_kcal": "Energy (kcal)", "r_polyphenols_mg_kg": "Polyphenols est. (mg/kg)", "r_use_fit": "Use fit", "r_warnings": "Warnings", "w_old_oil": "Over 18 months: use soon, freshness fades.", "w_light_heat": "Light/heat storage ages oil quickly.", "w_wrong_use": "This grade is wasted or strained for that use.", "w_rancid_check": "Smell it: crayon/putty notes mean rancid."}, "pt": {"title": "Olive Oil Tasting Notebook", "subtitle": "Caderno de graus, degustação e armazenamento de azeite", "hero": "Um ramo de oliveira, gotas caindo", "run": "Pontuar o azeite", "demo": "Carregar demo", "result": "Notas de degustação", "note": "Escuro, fresco e fechado: luz e calor envelhecem o azeite rápido.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_grade": "Grau", "f_volume_ml": "Garrafa (ml)", "f_months_since_harvest": "Meses desde a colheita", "f_storage": "Armazenamento", "f_use": "Uso", "opt_extra_virgin": "Extra virgem", "opt_virgin": "Virgem", "opt_refined_blend": "Blend refinado", "opt_pomace": "Bagaço (pomace)", "opt_dark_cool": "Escuro e fresco", "opt_pantry": "Despensa", "opt_near_stove": "Perto do fogão", "opt_clear_bottle_sun": "Garrafa clara ao sol", "opt_finishing": "Finalização", "opt_salad": "Salada", "opt_saute": "Refogar", "opt_deep_fry": "Fritura por imersão", "r_grade": "Grau", "r_volume_ml": "Garrafa (ml)", "r_quality_score": "Nota de qualidade (/100)", "r_smoke_point_c": "Ponto de fumaça (°C)", "r_tablespoons": "Colheres de sopa", "r_kcal": "Energia (kcal)", "r_polyphenols_mg_kg": "Polifenóis est. (mg/kg)", "r_use_fit": "Combina com o uso", "r_warnings": "Alertas", "w_old_oil": "Mais de 18 meses: use logo, o frescor some.", "w_light_heat": "Luz/calor envelhecem o azeite rápido.", "w_wrong_use": "Este grau é desperdiçado ou forçado para esse uso.", "w_rancid_check": "Cheire: nota de giz de cera/massa é ranço."}, "es": {"title": "Olive Oil Tasting Notebook", "subtitle": "Cuaderno de grados, cata y almacenamiento de aceite de oliva", "hero": "Una rama de olivo, gotas cayendo", "run": "Puntuar el aceite", "demo": "Cargar demo", "result": "Notas de cata", "note": "Oscuro, fresco y cerrado: la luz y el calor envejecen el aceite rápido.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_grade": "Grado", "f_volume_ml": "Botella (ml)", "f_months_since_harvest": "Meses desde la cosecha", "f_storage": "Almacenamiento", "f_use": "Uso", "opt_extra_virgin": "Virgen extra", "opt_virgin": "Virgen", "opt_refined_blend": "Mezcla refinada", "opt_pomace": "Orujo", "opt_dark_cool": "Oscuro y fresco", "opt_pantry": "Despensa", "opt_near_stove": "Cerca de la estufa", "opt_clear_bottle_sun": "Botella clara al sol", "opt_finishing": "Acabado", "opt_salad": "Ensalada", "opt_saute": "Saltear", "opt_deep_fry": "Freír por inmersión", "r_grade": "Grado", "r_volume_ml": "Botella (ml)", "r_quality_score": "Nota de calidad (/100)", "r_smoke_point_c": "Punto de humo (°C)", "r_tablespoons": "Cucharadas", "r_kcal": "Energía (kcal)", "r_polyphenols_mg_kg": "Polifenoles est. (mg/kg)", "r_use_fit": "Encaje de uso", "r_warnings": "Avisos", "w_old_oil": "Más de 18 meses: úsalo pronto, la frescura se va.", "w_light_heat": "La luz/el calor envejecen el aceite rápido.", "w_wrong_use": "Este grado se desperdicia o se fuerza para ese uso.", "w_rancid_check": "Huélelo: notas de cera/masilla son rancidez."}};
var FIELDS=[{"id": "grade", "type": "select", "options": ["extra_virgin", "virgin", "refined_blend", "pomace"], "default": "extra_virgin"}, {"id": "volume_ml", "type": "number", "options": null, "default": 500}, {"id": "months_since_harvest", "type": "number", "options": null, "default": 4}, {"id": "storage", "type": "select", "options": ["dark_cool", "pantry", "near_stove", "clear_bottle_sun"], "default": "dark_cool"}, {"id": "use", "type": "select", "options": ["finishing", "salad", "saute", "deep_fry"], "default": "finishing"}];

var lang=localStorage.getItem("ara1973-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):x;}).join(" ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/olive",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1973-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
