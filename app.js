
{
const Q = {
 valuesList:"Хариуцлага,Амжилт,Дасан зохицох чадвар,Адал явдал,Хүсэл тэмүүлэл,Жинхэнэ байдал,Тэнцвэр,Харьяалагдал,Хамтын ажиллагаа,Амлалт,Энэрэл,Нийгэм,Хувь нэмэр,Зориг,Бүтээлч сэтгэлгээ,Сониуч зан,Зорилго,Олон талт байдал,Төгс байдал,Судалгаа,Шударга байдал,Эрх чөлөө,Найрамдал,Сэтгэл ханамж,Өгөөмөр сэтгэл,Талархал,Өсөлт хөгжил,Эв найрамдал,Эрүүл мэнд,Итгэл найдвар,Хошин байдал,Бие даасан,Санаачилгатай,Үнэнч,Энэрэнгүй,Мэдлэг,Манлайлал,Суралцах,Хайрлах,Итгэл даахуйц,Өөрчлөлт хийх,Нээлттэй,Өөдрөг,Тайван,Шаргуу,Эерэг,Хүчтэй,Хүндэтгэл,Эрсдэл хүлээх,Уян хатан,Найдвартай,Сахилга баттай,Өөрийгөө илэрхийлэх,Туслах,Энгийн,Сүнслэг байдал,Дэмжлэг,Багийн ажиллагаа,Итгэлцэл,Үнэн,Ойлголт,Алсын хараа,Эмзэг,Баялаг бүтээх,Сэтгэлзүйн эрүүл мэнд,Ухаарал".split(","),
 valueQ:["Яагаад энэ үнэт зүйл надад чухал вэ?","Өнөөдрийн миний амьдралд энэ үнэт зүйл хэрхэн анзаарагдаж байна вэ?","Хамгийн сүүлд хэзээ энэ үнэт зүйл миний шийдвэр, сонголтыг чиглүүлсэн бэ?"],
 lookback:["Маргааш би … хийсэн байгаасай гэж хүсэх болно.","Энэ сарын төгсгөлд би … хийсэн байгаасай гэж хүсэх болно.","Жилийн төгсгөлд би … хийсэн байгаасай гэж хүсэх болно.","Амьдралынхаа төгсгөлд би … хийсэн байгаасай гэж хүсэх болно."],
 wheel:["Эрүүл мэнд","Карьер","Санхүү","Найз нөхөд","Хосын харилцаа","Өсөлт дэвшил","Амралт","Оюун санаа"],
 circle:[["Эрч хүч өгөгч","Надад хамгийн их эрч хүч, урам зориг өгдөг хүн хэн бэ?"],["Сонсогч","Хэн намайг чин сэтгэлээсээ сонсож чаддаг вэ?"],["Урам өгөгч","Намайг үргэлж итгэж дэмждэг хүн хэн бэ?"],["Алсын хараа тэлэгч","Хэн надад шинэ санаа, бүтээх сэдэл өгдөг вэ?"],["Тайвшруулагч","Хэн намайг тайвшруулж, хөнгөн болгодог вэ?"],["Сорьж хөгжүүлэгч","Хэн намайг хайрцгаасаа гарахад түлхдэг вэ?"],["Үнэнийг хэлэгч","Хэн надад бодит байдлыг шулуухан хэлж чаддаг вэ?"],["Чиглүүлэгч","Хэн туршлага, мэргэн ухаанаа харамгүй хуваалцдаг вэ?"]],
 circleQ:["Өөрийн хүрээллийг хараад юуг анзаарч байна вэ?","Ойрын хугацаанд дахин холбогдох, илүү цаг зарцуулахыг хүсэж буй хүн байна уу?","Эдгээр харилцааг бэхжүүлэхийн тулд ямар үйлдэл хийж чадах вэ?","Яг одоо аль харилцаа танд хамгийн их тус болж байна вэ? Яагаад?","Таныг дэмждэг хүмүүст талархлаа хэрхэн илэрхийлэх вэ?","Хүрээллээсээ ямар мэдрэмжийг илүү авахыг хүсэж байна вэ? Юу дутуу санагдаж байна вэ?"],
 travelWants:["Байгальд өнгөрүүлэх цаг","Амралт ба эргэцүүлэл","Шинэ соёлтой танилцах","Хайртай хүмүүстэйгээ цаг өнгөрүүлэх","Өөртөө зориулсан бүтээлч цаг","Гүнзгий, утга учиртай яриа","Дотоод амар амгалан","Шинэ зүйл сурах","Холбогдсон мэдрэмж","Баяр баясгалантай мөчүүд"],
 travelBox:[["places","Очиж үзэх газрууд","Утга учиртай, урам зориг төрүүлдэг газрууд"],["fun","Хөгжилтэй зүйлс","Таныг сэргээж, эрч хүч өгдөг зүйлс"],["try","Туршиж үзэх зүйлс","Нутгийн хоол, уламжлал, урлаг"],["people","Уулзах хүмүүс","Гэр бүл, найз нөхөд, багш, чиглүүлэгч"]],
 lifeQ:["Таны амьдралд хамгийн их нөлөө үзүүлсэн үйл явдал юу байсан бэ? Яагаад?","Хэрэв амьдралаа дахин эхлүүлэх боломжтой бол юуг өөрөөр хийх байсан бэ?","Өнгөрсөн итгэл үнэмшил, туршлагаас таныг одоо ч хойш татдаг зүйл бий юу? Хэрхэн нөлөөлж байна?","Амьдралдаа давтагддаг ямар хэв маяг, хандлагыг анзаарч байна вэ?","Голлох үйл явдал бүр танд өөрийн, бусдын, ертөнцийн тухай юуг ойлгуулсан бэ?","Ямар шийдвэр, үйл явдал таныг хамгийн аз жаргалтай болгож байсан бэ? Яагаад?"],
 plan:["Эдгээр зорилгодоо ойртоход ямар дадал зуршил, үйлдэл туслах вэ?","Цаг зав, эрч хүч, төвлөрлөө хамгаалахад ямар хил хязгаар тогтоох вэ?","Энэ сард хэн эсвэл юунд илүү анхаарал, халамж хандуулахыг хүсэж байна вэ?","Энэ сар амжилттай өнгөрвөл сарын төгсгөлд юугаараа хамгийн их бахархах бол?"],
 habitQ:["Энэ сард сэтгэл санаанд минь хамгийн их эерэг нөлөө үзүүлэх дадал аль нь вэ?","Өдөр тутмын аль дадлууд миний хүсэж буй хүнийг бүтээхэд туслах вэ?","Өөртөө хамгийн итгэлтэй өдрүүддээ ямар дадлаа хамгийн тууштай баримталж байсан бэ?"],
 review:["Энэ сард би ямар гурван чухал сургамж авсан бэ?","Цаг зав, анхаарлаа хэрхэн зарцуулсандаа сэтгэл хангалуун байна уу? Үгүй бол ирэх сард юуг өөрчлөх вэ?","Юу намайг ядрааж, эрч хүчийг минь алдагдуулсан бэ?","Ирэх сард сайжруулах гурван зүйл, тэдгээрийг хэрэгжүүлэх тодорхой үйлдлүүд юу вэ?","Өмнөх сартай харьцуулахад би ямар байдлаар өөрчлөгдсөн бэ?"],
 coach:["Энэ жил биелүүлж чадвал надад хамгийн утга учиртай санагдах зүйл юу вэ? Яагаад яг одоо чухал байна вэ?","Би юунд «тийм» гэж хэлснээрээ өөрийнхөө чухал зүйлд «үгүй» гэж хэлж байна вэ?","Хэрэв би бүтэлгүйтэхээс айхгүй байсан бол энэ сард юуг өөрөөр хийх байсан бэ?","Миний эрч хүчийг хамгийн их нэмдэг гурван зүйл юу вэ, түүнд хангалттай цаг гаргаж байна уу?","Ямар нэг жижиг дадал нэг жилийн дараа миний амьдралыг хамгийн их өөрчлөх вэ?","Би өөртөө ямар түүх ярьж байна вэ, тэр түүх үнэн үү?","Хагас жилийн дараа өөртөө ямар зөвлөгөө өгөх байсан бэ?","Миний хийж буй ажил үнэт зүйлстэйгээ хэр нийцэж байна вэ? Хаана зөрж байна вэ?","Би хэнээс тусламж, санал хүсэхээс зайлсхийж байна вэ? Яагаад?","Хэрэв энэ сар миний амьдралын тусдаа нэг бүлэг бол түүнийг юу гэж нэрлэх вэ?","Би юуг дуусгалгүй орхисон бэ, түүнийг дуусгах уу, тавьж явуулах уу?","Энэ жилийн хамгийн том ухаарал юу байв, ирэх жилд түүнийг хэрхэн авч явах вэ?"],
 mid1:["Юу өөрчлөгдсөн бэ, юу хэвээр үлдсэн бэ, одоо таны дотор хамгийн амьтай санагдаж буй зүйл юу вэ?","Жилийн эхний хагаст хийж бүтээснээсээ юугаараа хамгийн их бахархаж байна вэ?","Ямар мөчүүд хамгийн утга учиртай, сэтгэл дүүрэн байсан бэ?","Ямар сорилтууд таныг өсөж, өөрийгөө илүү сайн ойлгоход хүргэсэн бэ?","Ямар дадал, сонголтууд сэтгэлзүйн эрүүл мэнд, төвлөрлийг тань сайжруулсан бэ?","Ямар зүйлс эрч хүчийг тань сорж, чөлөөлж явуулах шаардлагатай болсон бэ?"],
 mid2:["Жил эхэлснээс хойш нэн чухал зүйлсийн жагсаалт эсвэл хандлага тань хэрхэн өөрчлөгдсөн бэ?","Ирээдүйд хэрэгжүүлэх ямар сургамж ойлгож авсан бэ?","Үлдсэн хагас жилийг илүү ухамсартай төлөвлөе гэвэл ямар дүр зураг төсөөлөгдөж байна вэ?","Юуг өөрчилснөөр илүү бодит үр дүн гарах вэ?"],
 yr1:["Энэ жил юу хийж бүтээснээсээ хамгийн их бахархаж байна вэ?","Танд гүн утга учир мэдрүүлсэн ямар туршлага, мөчүүд байсан бэ?","Өөртөө болон сэтгэлзүйн эрүүл мэнддээ хэрхэн анхаарсан бэ?","Ямар харилцаа, холбоонууд таны амьдралыг баяжуулсан бэ?","Ямар сорилтууд таныг тэсвэр хатуужилтай болгосон бэ?","Энэ жил танд өөрт хамгийн хэрэгтэй зүйлээ ойлгоход хэрхэн тусалсан бэ?"],
 yr2:["Аль зорилго, сонголтууд үнэт зүйлстэй тань хамгийн их нийцэж байсан бэ?","Шинэ он руу юуг авч явахыг хүсэж байна вэ?","Юунаас салах, ардаа үлдээхэд бэлэн байна вэ?","Ирэх жилийг улам утга учиртай, өөрт тань үнэнч болгох зүйл юу байх вэ?","Шинэ жил эхлэхэд өөртөө юуг сануулахыг хүсэж байна вэ?"]
};
const MN=["Нэгдүгээр","Хоёрдугаар","Гуравдугаар","Дөрөвдүгээр","Тавдугаар","Зургаадугаар","Долоодугаар","Наймдугаар","Есдүгээр","Аравдугаар","Арван нэгдүгээр","Арван хоёрдугаар"];
const WD=["Да","Мя","Лх","Пү","Ба","Бя","Ня"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=new Date();

let Y = today.getMonth()>=10 ? today.getFullYear()+1 : today.getFullYear();
let S = {}, T = {};       // docKey -> object, docKey -> last-edit time
let KEY=null, META=null;  // AES key (non-extractable) and vault header
let saveT=null, saving=false, again=false;

const dk=k=>"y"+Y+"-"+k;
const g=(d,k,def="")=>{const o=S[d];return o&&o[k]!==undefined?o[k]:def};
function put(d,k,v){(S[d]||(S[d]={}))[k]=v; T[d]=Date.now(); scheduleSave()}
function scheduleSave(){setSave("Хадгалж байна…"); clearTimeout(saveT); saveT=setTimeout(flush,600)}
function setSave(t){document.getElementById("saveState").textContent=t}
async function flush(){
  if(!KEY)return;
  if(saving){again=true;return}
  saving=true;
  try{const box=await seal(KEY,{S,T,Y}); META={...META,iv:box.iv,ct:box.ct,saved:Date.now()}; await idbPut(META); setSave("Шифрлэж хадгалсан ✓")}
  catch(e){setSave("Хадгалж чадсангүй!")}
  saving=false; if(again){again=false;flush()}
}

/* ---------- field helpers ---------- */
const ta=(d,k,label,rows=3,ph="")=>`<div>${label?`<label class="q" for="${d}__${k}">${esc(label)}</label>`:""}<textarea id="${d}__${k}" rows="${rows}" data-d="${d}" data-k="${k}" placeholder="${esc(ph)}" ${label?"":`aria-label="${esc(ph||"Тэмдэглэл")}"`}>${esc(g(d,k))}</textarea></div>`;
const tx=(d,k,label,ph="")=>`${label?`<label class="q" for="${d}__${k}">${esc(label)}</label>`:""}<input type="text" id="${d}__${k}" data-d="${d}" data-k="${k}" value="${esc(g(d,k))}" placeholder="${esc(ph)}" ${label?"":`aria-label="${esc(ph)}"`}>`;
const cb=(d,k,lab)=>`<input type="checkbox" data-d="${d}" data-k="${k}" ${g(d,k)?"checked":""} aria-label="${esc(lab||"Биелсэн")}">`;
function table(d,list,cols,min=3){
  const n=Math.max(min,+g(d,list+".n",0));
  let h=`<div class="scroll"><table class="stack"><thead><tr>${cols.map(c=>`<th>${esc(c[1])}</th>`).join("")}</tr></thead><tbody>`;
  for(let i=0;i<n;i++){h+="<tr>"+cols.map(([k,l,t])=>{const key=`${list}.${i}.${k}`;const v=g(d,key);
    if(t==="ta")return `<td data-l="${esc(l)}"><textarea rows="1" data-d="${d}" data-k="${key}" aria-label="${esc(l)}">${esc(v)}</textarea></td>`;
    if(t==="date")return `<td data-l="${esc(l)}"><input type="date" data-d="${d}" data-k="${key}" value="${esc(v)}" aria-label="${esc(l)}"></td>`;
    if(Array.isArray(t))return `<td data-l="${esc(l)}"><select data-d="${d}" data-k="${key}" aria-label="${esc(l)}"><option value=""></option>${t.map(o=>`<option ${o===v?"selected":""}>${esc(o)}</option>`).join("")}</select></td>`;
    return `<td data-l="${esc(l)}"><input type="text" data-d="${d}" data-k="${key}" value="${esc(v)}" aria-label="${esc(l)}"></td>`}).join("")+"</tr>"}
  return h+`</tbody></table></div><button class="btn" data-act="addrow" data-d="${d}" data-k="${list}.n" data-n="${n}">+ Мөр нэмэх</button>`;
}
const card=(title,body,cls="")=>`<div class="card ${cls}">${title?`<div class="bandh">${esc(title)}</div>`:""}${body}</div>`;
function monthStats(m){
  const d=dk("m"+pad(m)), days=new Date(Y,m,0).getDate();
  let goals=0,done=0;for(let i=1;i<=3;i++){if(g(d,"goal"+i))goals++;if(g(d,"goal"+i+"d"))done++}
  let hab=0,hn=0;for(let h=0;h<8;h++){if(!g(d,"hab"+h))continue;hn++;for(let x=1;x<=days;x++)if(g(d,`h${h}.${x}`))hab++}
  let ms=0,mc=0;for(let x=1;x<=days;x++){const v=+g(d,"mood."+x,0);if(v){ms+=v;mc++}}
  return{goals,done,hp:hn?Math.round(hab*100/(hn*days)):null,mood:mc?ms/mc:null};
}

/* ---------- views ---------- */
function vHome(){
  const y=dk("year"), curM=today.getFullYear()===Y?today.getMonth()+1:0;
  const top=[1,2,3].map(i=>g(dk("start"),"top"+i)).filter(Boolean);
  let h=`<section class="sec"><h2>${Y} оны тойм</h2><p class="lead">Жилийн зорилгоо энд бичээд сар бүрийн ахицаа доороос харна. Сар дээр дарж тухайн сарын төлөвлөлт, долоо хоног, дүгнэлт рүү орно.</p>
  <div class="hero">${card("Жилийн гол зорилгууд",[1,2,3,4,5].map(i=>`<div class="chk">${cb(y,"yg"+i+"d","Зорилго "+i+" биелсэн")}${tx(y,"yg"+i,"", "Зорилго "+i)}</div>`).join("<div style='height:8px'></div>"))}
  ${card("Миний гурван үнэт зүйл",top.length?`<div class="vals">${top.map(t=>`<span class="vchip" data-v="3">${esc(t)}</span>`).join("")}</div>`:`<p class="small">«Зорилго ба үнэт зүйлс» хэсэгт үнэт зүйлсээ сонгоход энд харагдана.</p>`)+ta(y,"word","Энэ жилийн нэг үг / уриа",1,"Жишээ нь: Төвлөрөл")}</div>
  <div class="legend" style="margin-top:18px"><span style="--c:var(--acc)">Сарын 3 зорилтын биелэлт</span><span style="--c:light-dark(#6f9bbb,#7fb0d3)">Дадлын гүйцэтгэл</span></div>
  <div class="months">`;
  for(let m=1;m<=12;m++){const s=monthStats(m),d=dk("m"+pad(m));
    const gl=[1,2,3].map(i=>g(d,"goal"+i)).filter(Boolean).join(" · ");
    h+=`<a class="mc ${m===curM?"now":""}" href="#m${m}"><b>${MN[m-1]} сар</b><div class="g">${esc(gl)||"Зорилт хараахан бичээгүй"}</div>
    <div class="kv"><span>Зорилт</span><span>${s.done}/3</span></div><div class="bar"><i style="width:${s.done*33.4}%"></i></div>
    <div class="kv"><span>Дадал</span><span>${s.hp===null?"—":s.hp+"%"}</span></div><div class="bar b"><i style="width:${s.hp||0}%"></i></div>
    <div class="kv"><span>Сэтгэл санааны дундаж</span><span>${s.mood===null?"—":s.mood.toFixed(1)+" / 5"}</span></div>${(()=>{const f=finStats(m);return f.n?`<div class="kv"><span>Санхүүгийн үлдэгдэл</span><span style="color:${f.bal<0?"var(--acc)":"inherit"}">${fmt(f.bal)}</span></div>`:""})()}</a>`}
  return h+`</div></section>`;
}
function vStart(){
  const d=dk("start");
  let vals=Q.valuesList.concat(String(g(d,"custom")).split(",").map(s=>s.trim()).filter(Boolean));
  vals=[...new Set(vals)];
  return `<section class="sec"><h2>Жилийн зорилго ба үнэт зүйлс</h2><p class="lead">Эхлэхээсээ өмнө түр азнаарай. Дарамт, харьцуулалтаас биш, өөрийгөө чагнаж, үнэт зүйлийнхээ дагуу бичээрэй.</p>
  ${card(Y+" — жилийн зорилго",`<div class="g2"><div>${ta(d,"goalPersonal","Хувийн амьдралдаа юунд хүрэхийг хүсэж байна вэ?",5)}</div><div>${ta(d,"goalCareer","Ажил мэргэжлийн хүрээнд юунд хүрэхийг хүсэж байна вэ?",5)}</div></div>${ta(d,"goalMeaning","Энэ жилийг юу утга учиртай болгох вэ?",3)}`)}
  ${card("Мөрөөдлийн самбар",`<p class="small">Энэ жил ямар амьдралыг бүтээхийг хүсэж байна вэ? Юу мэдэрмээр байна вэ? Үг, ишлэл, дүрслэлээр чөлөөтэй бичээрэй.</p>${ta(d,"dream","",8,"Хийхийг хүсэж буй ажил, эрч хүч өгдөг зүйлс, хэвшүүлэх дадал, урам зориг…")}`)}
  ${card("Миний үнэт зүйлс",`<p class="small">Үнэт зүйл бүр дээр дарж ангилна: нэг дарвал «Чухал биш», хоёр — «Ер нь чухал», гурав — «Маш чухал», дөрөв — арилгана.</p>
   <div class="legend"><span style="--c:var(--grid)">Чухал биш</span><span style="--c:var(--band)">Ер нь чухал</span><span style="--c:var(--acc)">Маш чухал</span></div>
   <div class="vals">${vals.map(v=>`<button class="vchip" data-act="val" data-val="${esc(v)}" data-v="${+g(d,"v:"+v,0)}">${esc(v)}</button>`).join("")}</div>
   ${tx(d,"custom","Жагсаалтад байхгүй үнэт зүйлс (таслалаар тусгаарлана)","Жишээ нь: Гэр бүл, Чөлөөт байдал")}
   <div class="g3" style="margin-top:6px">${[1,2,3].map(i=>`<div>${tx(d,"top"+i,"Үнэт зүйл "+i)}${Q.valueQ.map((q,j)=>ta(d,`top${i}q${j}`,q,2)).join("")}</div>`).join("")}</div>`)}
  ${card("Алсын хараа",`<div class="g3">${ta(d,"visionLong","Урт хугацааны зорилго (5–10 жил)",6,"Ажил, эрүүл мэнд, харилцаа, хувь хүний хөгжлийн хувьд сэтгэл хангалуун хувилбар")}${ta(d,"vision3","Гурван сарын зорилго",6,"Ямар зорилт, дадал, өөрчлөлт таныг ойртуулах вэ? Өөртөө ямар амлалт өгөх вэ?")}${ta(d,"visionWhy","Яагаад чухал вэ?",6,"Ямар үнэт зүйл, итгэл найдвар эдгээрийг утга учиртай болгож байна вэ?")}</div>`)}
  ${card("Эргээд харахад",`<p class="small">Өөрийгөө ирээдүйгээс эргэж харж байна гэж төсөөлөөрэй.</p>`+Q.lookback.map((q,i)=>ta(d,"lb"+i,q,2)).join(""))}
  </section>`;
}
function vSelf(){
  const d=dk("self");
  const sl=Q.wheel.map((w,i)=>`<div class="slider"><label for="wh${i}">${esc(w)}</label><input id="wh${i}" type="range" min="0" max="10" step="1" data-d="${d}" data-k="wh${i}" value="${+g(d,"wh"+i,0)}"><output>${+g(d,"wh"+i,0)||"–"}</output></div>`).join("");
  return `<section class="sec"><h2>Өөрийгөө таних</h2><p class="lead">Цааш төлөвлөхөөсөө өмнө одоо хаана байгаагаа бодитоор дүгнээрэй.</p>
  ${card("Амьдралын хүрд",`<p class="small">Чиглэл бүрийг 1 (хамгийн бага) – 10 (хамгийн их) хооронд үнэлнэ үү. Жилийн эхэнд нэг, хагас жил дээр дахин үнэлж харьцуулж болно.</p>
   <div class="wheel"><div>${sl}</div><svg id="radar" viewBox="0 0 420 400" role="img" aria-label="Амьдралын хүрдний график"></svg></div>
   <div class="g3">${Q.wheel.map((w,i)=>ta(d,"whn"+i,w+" — илүү сэтгэл ханамж авчрах зүйлс",2)).join("")}</div>`)}
  ${card("Миний тухтай бүс",`<p class="small">Тав тухаас илүү өсөлтийг сонгосон мөчүүдээ тэмдэглээрэй.</p>`+table(d,"cz",[["ch","Сорилт","ta"],["doubt","Анхны эргэлзээ","ta"],["act","Хийсэн үйлдэл","ta"],["res","Үр дүн ба мэдрэмж","ta"]],3))}
  ${card("Миний хүрээлэл",`<div class="g2">${Q.circle.map((c,i)=>`<div>${tx(d,"ci"+i,c[0]+" — "+c[1],"Нэр")}</div>`).join("")}</div>`+Q.circleQ.map((q,i)=>ta(d,"cq"+i,q,2)).join(""))}
  ${card("Утга учиртай аялал",`<p class="small">Энэ аялал танд юу авчрахыг хүсэж байна вэ? Тохирохыг сонгоно уу.</p><div class="g3">${Q.travelWants.map((w,i)=>`<label class="chk" style="align-items:center">${cb(d,"tw"+i,w)}<span>${esc(w)}</span></label>`).join("")}</div>
   <div class="g2">${Q.travelBox.map(([k,t,s])=>ta(d,"tr_"+k,t+" — "+s,4)).join("")}</div>`)}
  ${card("Миний амьдрал",`<p class="small">Төрсөн мөчөөс өнөөдрийг хүртэл: баяр баясал авчирсан мөчүүд, чухал амжилтууд, таныг хүчтэй болгосон хэцүү үеүд.</p>`+table(d,"life",[["when","Хэзээ / нас"],["happy","Жаргалтай мөч","ta"],["hard","Сорилт","ta"]],4)+Q.lifeQ.map((q,i)=>ta(d,"lq"+i,q,2)).join(""))}
  </section>`;
}
function weeksOf(m){
  const first=new Date(Y,m-1,1), last=new Date(Y,m,0);
  const mon=new Date(first); mon.setDate(first.getDate()-((first.getDay()+6)%7));
  const out=[]; while(mon<=last){out.push(new Date(mon)); mon.setDate(mon.getDate()+7)} return out;
}
function vMonth(m){
  const d=dk("m"+pad(m)), days=new Date(Y,m,0).getDate();
  const tabs=`<nav class="mtabs" aria-label="Сарууд">${MN.map((n,i)=>`<a href="#m${i+1}" class="${i+1===m?"on":""}">${i+1}-р сар</a>`).join("")}</nav>`;
  let hg=`<div class="scroll"><table class="hgrid"><thead><tr><th class="hn"></th>${Array.from({length:days},(_,i)=>`<th>${i+1}</th>`).join("")}</tr></thead><tbody>`;
  for(let h=0;h<8;h++){hg+=`<tr><td class="hn"><input type="text" data-d="${d}" data-k="hab${h}" value="${esc(g(d,"hab"+h))}" placeholder="Дадал ${h+1}" aria-label="Дадал ${h+1}"></td>`;
    for(let x=1;x<=days;x++)hg+=`<td><button class="hc ${g(d,`h${h}.${x}`)?"on":""}" data-act="hab" data-d="${d}" data-k="h${h}.${x}" aria-label="Дадал ${h+1}, ${x}-ний өдөр"></button></td>`; hg+="</tr>"}
  hg+=`<tr><td class="hn small" style="padding-top:8px">Сэтгэл санаа (1–5)</td>`;
  for(let x=1;x<=days;x++){const v=+g(d,"mood."+x,0);hg+=`<td><button class="hc ${v?"m"+v:""}" data-act="mood" data-d="${d}" data-k="mood.${x}" aria-label="${x}-ний өдрийн сэтгэл санаа">${v||""}</button></td>`}
  hg+="</tr></tbody></table></div><p class='small'>Сэтгэл санааны нүдийг дарах бүрт 1 → 5 → хоосон гэж солигдоно (1 — маш муу, 5 — маш сайн).</p>";
  const weeks=weeksOf(m).map(mon=>{
    const w="w"+ymd(mon), end=new Date(mon); end.setDate(mon.getDate()+6);
    const isNow=today>=mon&&today<=new Date(end.getFullYear(),end.getMonth(),end.getDate(),23,59);
    const daysH=Array.from({length:7},(_,i)=>{const dd=new Date(mon);dd.setDate(mon.getDate()+i);
      return `<div class="day ${dd.getMonth()+1!==m?"out":""}"><b>${WD[i]} · ${dd.getMonth()+1}/${dd.getDate()}</b><textarea data-d="${w}" data-k="day${i}" aria-label="${WD[i]} ${dd.getDate()}" placeholder="Цагийн хуваарь, тэмдэглэл">${esc(g(w,"day"+i))}</textarea></div>`}).join("");
    return `<details class="wk" ${isNow?"open":""}><summary><span>${mon.getMonth()+1}/${mon.getDate()} – ${end.getMonth()+1}/${end.getDate()}</span><span class="small" style="font-family:Inter;font-weight:400">${[1,2,3].filter(i=>g(w,"b"+i+"d")).length}/3 гол ажил</span></summary><div class="wkb">
     <div class="g3"><div><div class="bandh">Гол гурван ажил</div>${[1,2,3].map(i=>`<div class="chk">${cb(w,"b"+i+"d")}${tx(w,"b"+i,"","Гол ажил "+i)}</div>`).join("<div style='height:6px'></div>")}</div>
     <div><div class="bandh">Сэтгэлзүйн эрүүл мэнд</div>${[1,2,3,4,5,6].map(i=>`<div class="chk">${cb(w,"wb"+i+"d")}${tx(w,"wb"+i,"","Өөртөө анхаарах зүйл")}</div>`).join("")}</div>
     <div><div class="bandh">Бусад ажил</div>${ta(w,"other","",9,"Нэг мөрөнд нэг ажил")}</div></div>
     <div class="days">${daysH}</div></div></details>`}).join("");
  return `<section class="sec">${tabs}<h2>${MN[m-1]} сарын төлөвлөлт</h2>
  ${card("Энэ сарын гол гурван зорилт",[1,2,3].map(i=>`<div class="chk">${cb(d,"goal"+i+"d","Зорилт "+i+" биелсэн")}${tx(d,"goal"+i,"","Зорилт "+i)}</div>`).join("<div style='height:8px'></div>")+Q.plan.map((q,i)=>ta(d,"p"+i,q,2)).join(""))}
  ${card("Дадал ба сэтгэл санааны байдлаа хянах",hg+Q.habitQ.map((q,i)=>ta(d,"hq"+i,q,2)).join(""))}
  <h3 style="font-size:24px;margin:26px 0 4px">Долоо хоногийн төлөвлөлт</h3><p class="small" style="margin:0">Сар дамнасан долоо хоног хоёр сард хоёуланд нь харагдана — нэг л бичлэг.</p>${weeks}
  ${card("Сараа дүгнэх асуултууд",Q.review.map((q,i)=>ta(d,"r"+i,q,3)).join(""))}
  ${card("Талархал ба тэмдэглэл",ta(d,"thanks","Энэ сард би хэн, юунд талархаж байна вэ?",3)+ta(d,"notes","Чөлөөт тэмдэглэл",3))}
  ${card("Көүчинг асуулт",ta(d,"coach",Q.coach[m-1],4)+(m>1?`<p class="small">2–12-р сарын көүчинг асуултууд энэ драфтад шинээр нэмэгдсэн тул хүсвэл өөрчилж болно.</p>`:""),"coach")}
  </section>`;
}
function vLogs(){
  const d=dk("logs"), cat=["Адал явдалт","Бүтээлч","Эрүүл мэнд","Харилцаа холбоо"];
  return `<section class="sec"><h2>Тэмдэглэлүүд</h2><p class="lead">Жилийн турш нэмж бичих жагсаалтууд.</p>
  ${card("Ахиц дэвшлийн тэмдэглэл",`<p class="small">Том жижиг гэлтгүй хүрсэн үр дүн, сайжруулсан зүйл, даван туулсан сорилтоо бичээрэй.</p>`+table(d,"prog",[["date","Огноо","date"],["what","Юу болсон","ta"]],4))}
  ${card("Талархлын сав",table(d,"grat",[["date","Огноо","date"],["what","Талархаж буй зүйл","ta"]],4))}
  ${card("Суралцах ур чадварууд",table(d,"skill",[["s","Ур чадвар"],["why","Яагаад суралцахыг хүсэж байна вэ?","ta"]],3))}
  ${card("Туршиж үзэх хөгжилтэй зүйлс",table(d,"fun",[["what","Юу"],["cat","Төрөл",cat],["done","Хийсэн огноо","date"]],4))}
  ${card("Номын тэмдэглэл",table(d,"book",[["date","Огноо","date"],["name","Нэр"],["auth","Зохиолч"],["rate","Үнэлгээ",["★","★★","★★★","★★★★","★★★★★"]],["note","Ухаарал","ta"]],4))}
  ${card("Киноны жагсаалт",table(d,"film",[["name","Киноны нэр"],["note","Сэтгэгдэл / тэмдэглэл","ta"]],4))}
  ${card("Чөлөөт тэмдэглэл",ta(d,"free","",10))}
  </section>`;
}
function vMid(){const d=dk("mid");return `<section class="sec"><h2>Хагас жилийн дүгнэлт</h2><p class="lead">Тайван орчинд өнгөрсөн зургаан сараа эргэн хараарай. Амьдралын хүрдээ дахин үнэлэхэд бас тохиромжтой үе.</p>
 ${card("Дүгнэлт",Q.mid1.map((q,i)=>ta(d,"a"+i,q,3)).join(""))}
 ${card("Зорилго",Q.mid2.map((q,i)=>ta(d,"b"+i,q,3)).join("")+`<label class="q">Жилийн үлдсэн хугацаанд анхаарлаа төвлөрүүлэх гурван зүйл</label>`+[1,2,3].map(i=>tx(d,"f"+i,"","Төвлөрөх зүйл "+i)).join("<div style='height:8px'></div>"))}</section>`}
function vReview(){const d=dk("review");return `<section class="sec"><h2>Жилийн дүгнэлт</h2><p class="lead">Оноо үдэхдээ тайван агшинд зогсож эргэн хараарай: жижиг амжилтууд, гэнэтийн эргэлтүүд, таныг өнөөдрийнх болгосон мөчүүд.</p>
 ${card("Жил эцсийн дүгнэлт",Q.yr1.map((q,i)=>ta(d,"a"+i,q,3)).join(""))}
 ${card("Ирээдүйн зорилго",Q.yr2.map((q,i)=>ta(d,"b"+i,q,3)).join("")+`<p class="quote">“The future belongs to those who believe in the beauty of their dreams.” — Eleanor Roosevelt</p>`)}</section>`}
/* ---------- finance ---------- */
const INC=["Цалин","Нэмэлт ажил / гэрээт","Бизнес","Урамшуулал","Бусад орлого"];
const SAV="Хадгаламж / хөрөнгө оруулалт";
const EXP=["Хоол хүнс","Орон сууц / түрээс","Ашиглалтын төлбөр","Тээвэр / шатахуун","Утас, интернэт","Эрүүл мэнд","Боловсрол, ном","Хувцас","Гадуур хоол, зугаа","Гэр бүл, бэлэг","Зээлийн төлбөр","Аялал",SAV,"Бусад зарлага"];
const custom=k=>String(g(dk("finset"),k)).split(",").map(s=>s.trim()).filter(Boolean);
const incCats=()=>[...new Set(INC.concat(custom("cInc")))];
const expCats=()=>[...new Set(EXP.slice(0,-1).concat(custom("cExp"),["Бусад зарлага"]))];
const num=v=>{const n=parseFloat(String(v??"").replace(/[^\d.\-]/g,""));return isFinite(n)?n:0};
const fmt=n=>(n<0?"−":"")+Math.round(Math.abs(n)).toLocaleString("en-US")+"₮";
function finStats(m){
  const f=dk("f"+pad(m)), tx=g(f,"tx",[])||[], days=new Date(Y,m,0).getDate();
  const by={}, daily=Array(days+1).fill(0); let inc=0,exp=0,sav=0;
  for(const t of tx){const a=num(t.a); by[t.c]=(by[t.c]||0)+(t.t==="in"?a:a);
    if(t.t==="in")inc+=a; else if(t.c===SAV)sav+=a; else {exp+=a; const dd=+String(t.d).slice(8,10); if(dd>=1&&dd<=days)daily[dd]+=a}}
  let pInc=0,pExp=0,pSav=0; incCats().forEach(c=>pInc+=num(g(f,"p:"+c))); expCats().forEach(c=>{const v=num(g(f,"p:"+c)); if(c===SAV)pSav+=v; else pExp+=v});
  return{f,tx,by,daily,inc,exp,sav,pInc,pExp,pSav,bal:inc-exp-sav,rate:inc?(inc-exp)/inc:null,n:tx.length};
}
function finTabs(m){return `<nav class="mtabs" aria-label="Сарууд"><a href="#fin-year" class="${m?"":"on"}">Жилийн тойм</a>${MN.map((_,i)=>`<a href="#f${i+1}" class="${i+1===m?"on":""}">${i+1}-р сар</a>`).join("")}</nav>`}
function kpis(s){
  return `<div class="kpis">
  <div class="kpi"><span>Орлого</span><b class="tin">${fmt(s.inc)}</b><small>Төлөвлөсөн ${fmt(s.pInc)}</small></div>
  <div class="kpi"><span>Зарлага (хадгаламжгүй)</span><b>${fmt(s.exp)}</b><small>Төсөв ${fmt(s.pExp)}${s.pExp?` · ${Math.round(s.exp*100/s.pExp)}%`:""}</small></div>
  <div class="kpi"><span>Хадгалсан / хөрөнгө оруулсан</span><b>${fmt(s.sav)}</b><small>Зорилт ${fmt(s.pSav)}</small></div>
  <div class="kpi ${s.bal>=0?"pos":"neg"}"><span>Үлдэгдэл (орлого − бүх зарлага)</span><b>${fmt(s.bal)}</b><small>${s.bal>=0?"Илүүдэлтэй":"Алдагдалтай"}</small></div>
  <div class="kpi"><span>Хуримтлалын хувь</span><b>${s.rate===null?"—":Math.round(s.rate*100)+"%"}</b><small>(Орлого − зарлага) / орлого</small></div></div>`;
}
function budgetRows(s,cats,isInc){
  return cats.map(c=>{const p=num(g(s.f,"p:"+c)),a=s.by[c]||0,diff=isInc?a-p:p-a,pc=p?Math.min(100,a*100/p):(a?100:0),over=!isInc&&p&&a>p;
    return `<tr><td data-l="Ангилал" style="padding-top:12px">${esc(c)}</td><td data-l="Төлөвлөсөн"><input type="text" inputmode="numeric" class="amt" data-d="${s.f}" data-k="p:${esc(c)}" data-re="1" value="${p?Math.round(p).toLocaleString("en-US"):""}" placeholder="0" aria-label="${esc(c)} төлөвлөсөн"></td>
    <td class="num" data-l="Бодит">${a?fmt(a):"—"}</td><td class="num" data-l="Зөрүү" style="color:${diff<0?"var(--acc)":"inherit"}">${p||a?fmt(diff):"—"}</td><td data-l="Гүйцэтгэл"><div class="pbar"><i class="${over?"over":""}" style="width:${pc}%"></i></div></td></tr>`}).join("");
}
function vFin(m){
  const s=finStats(m), days=s.daily.length-1;
  const td=today.getFullYear()===Y&&today.getMonth()+1===m?ymd(today):`${Y}-${pad(m)}-01`;
  const typ=window.__fqType||"out", cats=typ==="in"?incCats():expCats();
  const shares=Object.entries(s.by).filter(([c])=>expCats().includes(c)&&c!==SAV).sort((a,b)=>b[1]-a[1]);
  const maxD=Math.max(1,...s.daily);
  const txs=[...s.tx].sort((a,b)=>String(b.d).localeCompare(String(a.d)));
  const th=`<thead><tr><th>Ангилал</th><th class="num">Төлөвлөсөн</th><th class="num">Бодит</th><th class="num">Зөрүү</th><th>Гүйцэтгэл</th></tr></thead>`;
  return `<section class="sec">${finTabs(m)}<h2>${MN[m-1]} сарын санхүү</h2>${kpis(s)}
  ${card("Гүйлгээ нэмэх",`<form class="qadd" id="fq"><div><label for="fq-d">Огноо</label><input type="date" id="fq-d" value="${td}"></div>
   <div><label for="fq-t">Төрөл</label><select id="fq-t"><option value="out" ${typ==="out"?"selected":""}>Зарлага</option><option value="in" ${typ==="in"?"selected":""}>Орлого</option></select></div>
   <div><label for="fq-c">Ангилал</label><select id="fq-c">${cats.map(c=>`<option>${esc(c)}</option>`).join("")}</select></div>
   <div><label for="fq-a">Дүн (₮)</label><input type="text" inputmode="numeric" id="fq-a" placeholder="0" required></div>
   <div class="w2"><label for="fq-n">Тайлбар</label><input type="text" id="fq-n" placeholder="Юунд, хаана"></div>
   <div class="w2"><button class="btn pri" type="submit" style="width:100%">Нэмэх</button></div></form><p class="small" id="fq-msg" style="margin:8px 0 0"></p>`)}
  ${card("Сарын төсөв: төлөвлөсөн ба бодит",`<p class="small">Сарын эхэнд төлөвлөсөн дүнгээ бичнэ. «Бодит» багана гүйлгээнээс автоматаар бодогдоно. <button class="btn" data-act="copybudget" data-m="${m}" ${m===1?"disabled":""}>Өмнөх сарын төсвийг хуулах</button></p>
   <h3 style="font-size:17px;margin:14px 0 4px">Орлого</h3><div class="scroll"><table class="stack">${th}<tbody>${budgetRows(s,incCats(),true)}</tbody></table></div>
   <h3 style="font-size:17px;margin:18px 0 4px">Зарлага</h3><div class="scroll"><table class="stack">${th}<tbody>${budgetRows(s,expCats(),false)}</tbody></table></div>`)}
  <div class="g2">${card("Зарлагын бүтэц",shares.length?`<div class="share">${shares.map(([c,a])=>`<span>${esc(c)}</span><div class="bar"><i style="width:${a*100/shares[0][1]}%"></i></div><span class="num">${fmt(a)} · ${Math.round(a*100/s.exp)}%</span>`).join("")}</div>`:`<p class="small">Зарлага бүртгэгдээгүй байна.</p>`)}
  ${card("Өдөр тутмын зарлага",`<div class="cols">${s.daily.slice(1).map((v,i)=>`<div title="${i+1}: ${fmt(v)}"><i style="height:${v*100/maxD}%"></i></div>`).join("")}</div><div class="clab">${s.daily.slice(1).map((_,i)=>`<span>${(i+1)%5===1?i+1:""}</span>`).join("")}</div>
   <p class="small">Өдрийн дундаж ${fmt(s.exp/days)} · Хамгийн их ${fmt(maxD===1&&!s.exp?0:maxD)}</p>`)}</div>
  ${card(`Гүйлгээний бүртгэл (${s.n})`,txs.length?`<div class="scroll"><table class="stack"><thead><tr><th>Огноо</th><th>Ангилал</th><th>Тайлбар</th><th class="num">Дүн</th><th></th></tr></thead><tbody>${txs.map(t=>`<tr><td data-l="Огноо" style="white-space:nowrap">${esc(t.d)}</td><td data-l="Ангилал">${esc(t.c)}</td><td data-l="Тайлбар">${esc(t.n)}</td><td class="num ${t.t==="in"?"tin":""}" data-l="Дүн">${t.t==="in"?"+":"−"}${fmt(num(t.a))}</td><td><button class="del" data-act="deltx" data-m="${m}" data-id="${esc(t.id)}" aria-label="Устгах">×</button></td></tr>`).join("")}</tbody></table></div>`:`<p class="small">Дээрх маягтаар орлого, зарлагаа нэмэхэд энд жагсана.</p>`)}
  ${card("Санхүүгийн эргэцүүлэл",[["fq0","Энэ сарын санхүүгийн гол зорилго юу вэ? (хадгаламж, зээл хаах, худалдан авалт…)"],["fq1","Аль зарлага үнэт зүйлстэй минь нийцсэн, аль нь нийцээгүй вэ?"],["fq2","Төсвөөсөө хэтэрсэн ангилал юу байв, шалтгаан нь юу вэ?"],["fq3","Ирэх сард санхүүгийн ямар нэг дадлыг өөрчлөх вэ?"]].map(([k,q])=>ta(s.f,k,q,2)).join(""))}
  ${card("Ангилал тохируулах",tx(dk("finset"),"cInc","Нэмэлт орлогын ангилал (таслалаар)","Жишээ: Түрээсийн орлого")+tx(dk("finset"),"cExp","Нэмэлт зарлагын ангилал (таслалаар)","Жишээ: Хүүхдийн сургууль, Машин засвар")+`<p class="small">Ангилал нь бүх сард үйлчилнэ. Өөрчилсний дараа хуудсыг шинэчлэхэд гарч ирнэ.</p>`)}
  </section>`;
}
function vFinYear(){
  const ms=Array.from({length:12},(_,i)=>finStats(i+1));
  const T=ms.reduce((a,s)=>({inc:a.inc+s.inc,exp:a.exp+s.exp,sav:a.sav+s.sav,pInc:a.pInc+s.pInc,pExp:a.pExp+s.pExp,pSav:a.pSav+s.pSav,n:a.n+s.n}),{inc:0,exp:0,sav:0,pInc:0,pExp:0,pSav:0,n:0});
  T.bal=T.inc-T.exp-T.sav; T.rate=T.inc?(T.inc-T.exp)/T.inc:null;
  const active=ms.filter(s=>s.n).length||1, mx=Math.max(1,...ms.map(s=>Math.max(s.inc,s.exp+s.sav)));
  const cat={}; ms.forEach(s=>Object.entries(s.by).forEach(([c,a])=>{if(expCats().includes(c)&&c!==SAV)cat[c]=(cat[c]||0)+a}));
  const top=Object.entries(cat).sort((a,b)=>b[1]-a[1]);
  return `<section class="sec">${finTabs(0)}<h2>${Y} оны санхүүгийн тойм</h2>${kpis(T)}
  <div class="g2">${card("Сар бүрийн орлого ба зарлага",`<div class="legend"><span style="--c:light-dark(#3f9a6c,#6fcf9b)">Орлого</span><span style="--c:var(--acc)">Зарлага + хадгаламж</span></div>
   <div class="cols pair">${ms.map((s,i)=>`<div title="${MN[i]}: +${fmt(s.inc)} / −${fmt(s.exp+s.sav)}"><i class="in" style="height:${s.inc*100/mx}%"></i><i style="height:${(s.exp+s.sav)*100/mx}%"></i></div>`).join("")}</div>
   <div class="clab">${ms.map((_,i)=>`<span>${i+1}</span>`).join("")}</div>
   <p class="small">Бүртгэлтэй сарын дундаж: орлого ${fmt(T.inc/active)}, зарлага ${fmt(T.exp/active)}</p>`)}
  ${card("Жилийн зарлагын бүтэц",top.length?`<div class="share">${top.slice(0,10).map(([c,a])=>`<span>${esc(c)}</span><div class="bar"><i style="width:${a*100/top[0][1]}%"></i></div><span class="num">${fmt(a)} · ${Math.round(a*100/T.exp)}%</span>`).join("")}</div>`:`<p class="small">Зарлага бүртгэгдээгүй байна.</p>`)}</div>
  ${card("Сар бүрийн хүснэгт",`<div class="scroll"><table class="stack"><thead><tr><th>Сар</th><th class="num">Орлого</th><th class="num">Зарлага</th><th class="num">Хадгаламж</th><th class="num">Үлдэгдэл</th><th class="num">Хуримтлал</th><th class="num">Төсвийн гүйцэтгэл</th></tr></thead><tbody>
   ${ms.map((s,i)=>`<tr><td data-l="Сар"><a href="#f${i+1}">${MN[i]}</a></td><td class="num" data-l="Орлого">${fmt(s.inc)}</td><td class="num" data-l="Зарлага">${fmt(s.exp)}</td><td class="num" data-l="Хадгаламж">${fmt(s.sav)}</td><td class="num" data-l="Үлдэгдэл" style="color:${s.bal<0?"var(--acc)":"inherit"}">${fmt(s.bal)}</td><td class="num" data-l="Хуримтлал">${s.rate===null?"—":Math.round(s.rate*100)+"%"}</td><td class="num" data-l="Төсвийн гүйцэтгэл">${s.pExp?Math.round(s.exp*100/s.pExp)+"%":"—"}</td></tr>`).join("")}
   <tr style="font-weight:600"><td data-l="Сар">Нийт</td><td class="num" data-l="Орлого">${fmt(T.inc)}</td><td class="num" data-l="Зарлага">${fmt(T.exp)}</td><td class="num" data-l="Хадгаламж">${fmt(T.sav)}</td><td class="num" data-l="Үлдэгдэл">${fmt(T.bal)}</td><td class="num" data-l="Хуримтлал">${T.rate===null?"—":Math.round(T.rate*100)+"%"}</td><td class="num" data-l="Төсвийн гүйцэтгэл">${T.pExp?Math.round(T.exp*100/T.pExp)+"%":"—"}</td></tr></tbody></table></div>`)}
  ${card("Жилийн санхүүгийн зорилго",ta(dk("finset"),"yGoal","Энэ жилийн санхүүгийн гол зорилго (хадгаламж, зээл, хөрөнгө оруулалт)",3)+ta(dk("finset"),"yWhy","Энэ зорилго яагаад надад чухал вэ, ямар үнэт зүйлтэй холбоотой вэ?",2))}
  </section>`;
}

/* ---------- render / routing ---------- */
const app=document.getElementById("app");
function route(){return (location.hash||"#home").slice(1)}
function render(){
  document.body.classList.toggle("locked",!KEY);
  if(!KEY){renderLock();return}
  const r=route(); let html;
  const mm=/^m(\d{1,2})$/.exec(r);
  if(r==="month"){const m=today.getFullYear()===Y?today.getMonth()+1:1;html=vMonth(m)}
  else if(mm&&+mm[1]>=1&&+mm[1]<=12)html=vMonth(+mm[1]);
  else if(r==="fin"){const m=today.getFullYear()===Y?today.getMonth()+1:1;html=vFin(m)}
  else if(r==="fin-year")html=vFinYear();
  else if(/^f(\d{1,2})$/.test(r)&&+r.slice(1)>=1&&+r.slice(1)<=12)html=vFin(+r.slice(1));
  else html=({start:vStart,self:vSelf,logs:vLogs,mid:vMid,review:vReview,data:vSecurity}[r]||vHome)();
  app.innerHTML=html;
  const navKey=mm||r==="month"?"month":/^(fin|fin-year|f\d+)$/.test(r)?"fin":r;
  document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+(["start","self","logs","mid","review","data","month","fin"].includes(navKey)?navKey:"home")));
  drawRadar(); autosize();
}
function autosize(){app.querySelectorAll("td textarea").forEach(t=>{t.style.height="auto";t.style.height=Math.max(40,t.scrollHeight+2)+"px"})}
function drawRadar(){
  const s=document.getElementById("radar"); if(!s)return; const d=dk("self");
  const cx=210,cy=195,R=130,n=8,pt=(i,r)=>[cx+r*Math.sin(i*2*Math.PI/n),cy-r*Math.cos(i*2*Math.PI/n)];
  let h="";for(let k=2;k<=10;k+=2)h+=`<polygon points="${Array.from({length:n},(_,i)=>pt(i,R*k/10).join(",")).join(" ")}" fill="none" stroke="var(--line)"/>`;
  for(let i=0;i<n;i++){const[x,y]=pt(i,R);h+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
    const[lx,ly]=pt(i,R+26);h+=`<text x="${lx}" y="${ly+4}" text-anchor="${Math.abs(lx-cx)<8?"middle":lx>cx?"start":"end"}" font-size="13" fill="var(--mute)">${esc(Q.wheel[i])}</text>`}
  const vals=Q.wheel.map((_,i)=>+g(d,"wh"+i,0));
  h+=`<polygon points="${vals.map((v,i)=>pt(i,R*v/10).join(",")).join(" ")}" fill="color-mix(in srgb,var(--acc) 28%,transparent)" stroke="var(--acc)" stroke-width="2"/>`;
  vals.forEach((v,i)=>{if(v){const[x,y]=pt(i,R*v/10);h+=`<circle cx="${x}" cy="${y}" r="4" fill="var(--acc)"/>`}});
  s.innerHTML=h;
}

app.addEventListener("input",e=>{
  const t=e.target; if(!t.dataset||!t.dataset.d)return;
  const v=t.type==="checkbox"?t.checked:t.type==="range"?+t.value:t.value;
  put(t.dataset.d,t.dataset.k,v);
  if(t.type==="range"){t.nextElementSibling.textContent=v||"–";drawRadar()}
  if(t.tagName==="TEXTAREA"&&t.closest("td")){t.style.height="auto";t.style.height=Math.max(40,t.scrollHeight+2)+"px"}
});
app.addEventListener("change",e=>{const t=e.target;if(t.dataset&&t.dataset.d&&(t.type==="checkbox"||t.tagName==="SELECT"||t.type==="date"))put(t.dataset.d,t.dataset.k,t.type==="checkbox"?t.checked:t.value);
  if(t.dataset&&(t.dataset.k==="custom"||t.dataset.re))render();
  if(t.id==="fq-t"){window.__fqType=t.value;const cs=t.value==="in"?incCats():expCats();document.getElementById("fq-c").innerHTML=cs.map(c=>`<option>${esc(c)}</option>`).join("")}});
app.addEventListener("submit",e=>{if(e.target.id!=="fq")return;e.preventDefault();
  const r=route(),m=r==="fin"?(today.getFullYear()===Y?today.getMonth()+1:1):+r.slice(1);
  const d=document.getElementById("fq-d").value,a=num(document.getElementById("fq-a").value);
  if(!a){document.getElementById("fq-msg").textContent="Дүнгээ оруулна уу.";return}
  const tm=+String(d).slice(5,7), ty=+String(d).slice(0,4), mm2=(ty===Y&&tm>=1&&tm<=12)?tm:m;
  const f=dk("f"+pad(mm2)), list=(g(f,"tx",[])||[]).slice();
  list.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),d,t:document.getElementById("fq-t").value,c:document.getElementById("fq-c").value,a,n:document.getElementById("fq-n").value.trim()});
  put(f,"tx",list); render();
  const msg=document.getElementById("fq-msg"); if(msg)msg.textContent=mm2!==m?`${MN[mm2-1]} сарын бүртгэлд нэмлээ (огнооны дагуу).`:"Нэмлээ ✓";
  const am=document.getElementById("fq-a"); if(am)am.focus()});
app.addEventListener("click",async e=>{
  const b=e.target.closest("[data-act]"); if(!b)return; const a=b.dataset.act;
  if(a==="addrow"){put(b.dataset.d,b.dataset.k,+b.dataset.n+1);render()}
  else if(a==="hab"){const v=!g(b.dataset.d,b.dataset.k,false);put(b.dataset.d,b.dataset.k,v);b.classList.toggle("on",v)}
  else if(a==="mood"){const v=(+g(b.dataset.d,b.dataset.k,0)+1)%6;put(b.dataset.d,b.dataset.k,v);b.className="hc"+(v?" m"+v:"");b.textContent=v||""}
  else if(a==="val"){const d=dk("start"),k="v:"+b.dataset.val,v=(+g(d,k,0)+1)%4;put(d,k,v);b.dataset.v=v}
  else if(a==="deltx"){const f=dk("f"+pad(+b.dataset.m));put(f,"tx",(g(f,"tx",[])||[]).filter(t=>t.id!==b.dataset.id));render()}
  else if(a==="copybudget"){const m=+b.dataset.m,src=dk("f"+pad(m-1)),dst=dk("f"+pad(m));for(const c of incCats().concat(expCats())){const v=g(src,"p:"+c);if(v!==""&&v!==undefined)put(dst,"p:"+c,v)}render()}
});
window.addEventListener("hashchange",()=>{render();scrollTo(0,0)});

const ys=document.getElementById("yearSel");
for(let y=today.getFullYear()-1;y<=today.getFullYear()+3;y++)ys.insertAdjacentHTML("beforeend",`<option ${y===Y?"selected":""}>${y}</option>`);
ys.addEventListener("change",()=>{Y=+ys.value;document.title="Утга "+Y+" төлөвлөгч";scheduleSave();render()});
document.title="Утга "+Y+" төлөвлөгч";

/* ================= security: encryption, vault, lock ================= */
const ITER = 600000;                       // PBKDF2-SHA256 iterations (OWASP 2023+)
const TE = new TextEncoder(), TD = new TextDecoder();
const b64 = u => { let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s) };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function deriveKey(pw, salt, iter) {
  const base = await crypto.subtle.importKey("raw", TE.encode(pw), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function seal(key, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, TE.encode(JSON.stringify(obj)));
  return { iv: b64(iv), ct: b64(new Uint8Array(ct)) };
}
async function unseal(key, box) {
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(box.iv) }, key, unb64(box.ct));
  return JSON.parse(TD.decode(pt));
}
/* IndexedDB: one record holding only ciphertext + KDF parameters */
function idb() { return new Promise((res, rej) => { const r = indexedDB.open("utga", 1); r.onupgradeneeded = () => r.result.createObjectStore("vault"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) }) }
async function idbGet() { const d = await idb(); return new Promise((res, rej) => { const q = d.transaction("vault").objectStore("vault").get("main"); q.onsuccess = () => res(q.result || null); q.onerror = () => rej(q.error) }) }
async function idbPut(v) { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction("vault", "readwrite"); t.objectStore("vault").put(v, "main"); t.oncomplete = () => res(); t.onerror = () => rej(t.error) }) }
async function idbDel() { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction("vault", "readwrite"); t.objectStore("vault").delete("main"); t.oncomplete = () => res(); t.onerror = () => rej(t.error) }) }

function strength(pw) {
  let s = 0; if (pw.length >= 10) s++; if (pw.length >= 14) s++; if (pw.length >= 20) s++;
  if (/[a-zа-яөү]/.test(pw) && /[A-ZА-ЯӨҮ]/.test(pw)) s++; if (/\d/.test(pw)) s++; if (/[^\w\sа-яА-ЯөүӨҮёЁ]/.test(pw) || /\s/.test(pw.trim())) s++;
  return Math.min(5, s);
}
const SL = ["Хэт сул", "Сул", "Дунд", "Сайн", "Хүчтэй", "Маш хүчтэй"];
const meter = id => `<div class="meter"><i id="${id}" style="width:0"></i></div><p class="small" id="${id}t" style="margin:4px 0 0"></p>`;
function bindMeter(inp, id) {
  inp.addEventListener("input", () => { const s = strength(inp.value), el = document.getElementById(id);
    el.style.width = (s * 20) + "%"; el.style.background = s < 3 ? "var(--acc)" : s < 4 ? "#d8a32a" : "#3f9a6c";
    document.getElementById(id + "t").textContent = inp.value ? SL[s] : "" });
}
let fails = 0, waitUntil = 0;
function readFile(f) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsText(f) }) }
function parseBackup(txt) { const o = JSON.parse(txt); if (!o || o.app !== "utga" || !o.salt || !o.iv || !o.ct) throw new Error("bad"); return o }

async function renderLock() {
  const v = await idbGet().catch(() => null);
  document.getElementById("saveState").textContent = "";
  if (v) {
    app.innerHTML = `<form class="lock" id="unlockF"><h2>Түгжээтэй</h2><p class="small">Өгөгдөл энэ төхөөрөмж дээр шифрлэгдсэн байна. Нээхийн тулд нууц үгээ оруулна уу.</p>
      <label class="q" for="pw">Нууц үг</label><input type="password" id="pw" autocomplete="current-password" required autofocus>
      <button class="btn pri" type="submit">Нээх</button><p class="err" id="err" role="alert"></p></form>`;
    document.getElementById("unlockF").addEventListener("submit", async e => {
      e.preventDefault(); const err = document.getElementById("err");
      if (Date.now() < waitUntil) { err.textContent = `Олон удаа буруу оролдсон. ${Math.ceil((waitUntil - Date.now()) / 1000)} секунд хүлээнэ үү.`; return }
      err.textContent = "Нээж байна…";
      try { const key = await deriveKey(document.getElementById("pw").value, unb64(v.salt), v.iter || ITER);
        const data = await unseal(key, v); KEY = key; META = v; S = data.S || {}; T = data.T || {}; if (data.Y) Y = data.Y; fails = 0;
        ys.value = String(Y); afterUnlock();
      } catch (_) { fails++; if (fails >= 5) waitUntil = Date.now() + Math.min(300, 15 * 2 ** (fails - 5)) * 1000; err.textContent = "Нууц үг буруу байна." }
    });
    return;
  }
  app.innerHTML = `<form class="lock" id="setF"><h2>Утга төлөвлөгч</h2><p class="small">Энэ төхөөрөмж дээр анх удаа нээж байна. Өгөгдлөө хамгаалах нууц үгээ тохируулна уу. Таны бүх бичлэг энэ нууц үгээр AES-256 шифрлэгдэж, зөвхөн энэ төхөөрөмжид хадгалагдана.</p>
    <label class="q" for="pw1">Шинэ нууц үг (дор хаяж 10 тэмдэгт)</label><input type="password" id="pw1" autocomplete="new-password" minlength="10" required>${meter("m1")}
    <label class="q" for="pw2">Нууц үгээ давтах</label><input type="password" id="pw2" autocomplete="new-password" required>
    <div class="warn"><label class="chk" style="align-items:flex-start"><input type="checkbox" id="ack" required><span>Нууц үгээ мартвал өгөгдлийг <b>хэн ч сэргээж чадахгүй</b> гэдгийг ойлгосон. Нууц үгээ нууц үг хадгалагч програмд хадгална.</span></label></div>
    <button class="btn pri" type="submit">Эхлэх</button><p class="err" id="err" role="alert"></p>
    <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
    <p class="small" style="margin:0">Өөр төхөөрөмжөөсөө нөөц файлтай юу?</p>
    <label class="q" for="bf">Шифрлэгдсэн нөөц файл (.utga)</label><input type="file" id="bf" accept=".utga,application/json">
    <label class="q" for="bpw">Тэр нөөцийн нууц үг</label><input type="password" id="bpw" autocomplete="current-password">
    <button class="btn" type="button" id="restoreBtn">Нөөцөөс сэргээх</button><p class="err" id="err2" role="alert"></p></form>`;
  bindMeter(document.getElementById("pw1"), "m1");
  document.getElementById("setF").addEventListener("submit", async e => {
    e.preventDefault(); const p1 = document.getElementById("pw1").value, p2 = document.getElementById("pw2").value, err = document.getElementById("err");
    if (p1.length < 10) { err.textContent = "Дор хаяж 10 тэмдэгт оруулна уу."; return }
    if (strength(p1) < 3) { err.textContent = "Нууц үг сул байна. Урт өгүүлбэр эсвэл 4–5 санамсаргүй үг ашиглаарай."; return }
    if (p1 !== p2) { err.textContent = "Хоёр нууц үг таарахгүй байна."; return }
    err.textContent = "Түлхүүр үүсгэж байна…";
    const salt = crypto.getRandomValues(new Uint8Array(16));
    KEY = await deriveKey(p1, salt, ITER); META = { app: "utga", v: 1, kdf: "PBKDF2-SHA256", iter: ITER, salt: b64(salt) };
    S = {}; T = {}; await flush(); afterUnlock();
  });
  document.getElementById("restoreBtn").addEventListener("click", async () => {
    const err = document.getElementById("err2"), f = document.getElementById("bf").files[0];
    if (!f) { err.textContent = "Нөөц файлаа сонгоно уу."; return }
    try { err.textContent = "Нээж байна…"; const b = parseBackup(await readFile(f));
      const key = await deriveKey(document.getElementById("bpw").value, unb64(b.salt), b.iter || ITER);
      const data = await unseal(key, b);
      KEY = key; META = { app: "utga", v: 1, kdf: b.kdf || "PBKDF2-SHA256", iter: b.iter || ITER, salt: b.salt };
      S = data.S || {}; T = data.T || {}; if (data.Y) Y = data.Y; ys.value = String(Y); await flush(); afterUnlock();
    } catch (_) { err.textContent = "Файл буруу эсвэл нууц үг таарахгүй байна." }
  });
}
function afterUnlock() { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); armIdle(); render(); setSave("Шифрлэж хадгалсан ✓") }
async function lockNow() {
  clearTimeout(saveT); if (KEY) await flush();
  KEY = null; S = {}; T = {}; META = await idbGet().catch(() => null);
  render();
}
document.getElementById("lockBtn").addEventListener("click", e => { e.preventDefault(); lockNow() });

/* auto-lock on inactivity or when hidden too long */
const lockMin = () => { try { return +localStorage.getItem("utga-lock-min") || 5 } catch (_) { return 5 } };
let idleT = null, hiddenAt = 0;
function armIdle() { clearTimeout(idleT); if (KEY) idleT = setTimeout(lockNow, lockMin() * 60000) }
["pointerdown", "keydown", "scroll", "touchstart"].forEach(ev => addEventListener(ev, () => { if (KEY) armIdle() }, { passive: true }));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { hiddenAt = Date.now(); if (KEY) flush() }
  else if (KEY && hiddenAt && Date.now() - hiddenAt > lockMin() * 60000) lockNow();
});
addEventListener("pagehide", () => { if (KEY) flush() });

/* security & backup view */
function download(name, text) { const u = URL.createObjectURL(new Blob([text], { type: "application/octet-stream" })); const a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000) }
function mergeIn(S2, T2, mode) {
  let n = 0; for (const k of Object.keys(S2 || {})) {
    if (!/^[A-Za-z0-9_.\-:]+$/.test(k) || typeof S2[k] !== "object" || !S2[k]) continue;
    const t2 = (T2 && T2[k]) || 0;
    if (mode === "replace" || !S[k] || t2 > (T[k] || 0)) { S[k] = S2[k]; T[k] = t2 || Date.now(); n++ }
  } return n;
}
function vSecurity() {
  const last = META && META.saved ? new Date(META.saved).toLocaleString() : "—";
  const lb = (() => { try { return localStorage.getItem("utga-last-backup") } catch (_) { return null } })();
  return `<section class="sec"><h2>Аюулгүй байдал ба нөөц</h2><p class="lead">Өгөгдөл тань зөвхөн энэ төхөөрөмжид, таны нууц үгээр шифрлэгдсэн байдлаар хадгалагддаг. Апп интернэтэд юу ч илгээдэггүй.</p>
  ${card("Төлөв", `<div class="kpis"><div class="kpi"><span>Шифрлэлт</span><b style="font-size:20px">AES-256-GCM</b><small>PBKDF2-SHA256 · ${(META && META.iter || ITER).toLocaleString("en-US")} давталт</small></div>
    <div class="kpi"><span>Сүүлд хадгалсан</span><b style="font-size:20px">${esc(last)}</b><small>Энэ төхөөрөмжид</small></div>
    <div class="kpi ${lb ? "" : "neg"}"><span>Сүүлийн нөөц файл</span><b style="font-size:20px">${lb ? esc(new Date(+lb).toLocaleDateString()) : "Аваагүй"}</b><small>Сар бүр авахыг зөвлөнө</small></div></div>`)}
  ${card("Нөөц файл ба төхөөрөмж хооронд шилжүүлэх", `<p class="small">Нөөц файл нь мөн шифрлэгдсэн (.utga). Утас ↔ компьютер хооронд шилжүүлэхдээ: нэгээс нь нөөц аваад, OneDrive / Google Drive / USB-ээр нөгөө рүүгээ хуулж, тэндээ «Нөөцөөс нэгтгэх» хийнэ. Нэгтгэхэд хуудас бүрийн хамгийн сүүлд засварласан хувилбар нь үлдэнэ.</p>
    <button class="btn pri" id="expBtn">Шифрлэгдсэн нөөц татах</button>
    <label class="q" for="impF">Нөөцөөс нэгтгэх</label><input type="file" id="impF" accept=".utga,application/json" class="in">
    <label class="q" for="impP">Тэр нөөцийн нууц үг</label><input type="password" id="impP" class="in" autocomplete="off">
    <button class="btn" id="impBtn" style="margin-top:8px">Нэгтгэх</button> <span class="small" id="impMsg" role="status"></span>`)}
  ${card("Нууц үг солих", `<label class="q" for="np1">Шинэ нууц үг</label><input type="password" id="np1" class="in" autocomplete="new-password">${meter("m2")}
    <label class="q" for="np2">Давтах</label><input type="password" id="np2" class="in" autocomplete="new-password">
    <button class="btn" id="cpBtn" style="margin-top:8px">Солих</button> <span class="small" id="cpMsg" role="status"></span>
    <p class="small">Солисны дараа шинэ нөөц аваарай. Хуучин нөөц файлууд хуучин нууц үгээрээ нээгдсээр байна.</p>`)}
  ${card("Автомат түгжээ", `<label class="q" for="lm">Идэвхгүй болон далд байх хугацаа</label><select class="in" id="lm">${[1, 5, 15, 30].map(x => `<option value="${x}" ${x === lockMin() ? "selected" : ""}>${x} минут</option>`).join("")}</select>`)}
  ${card("Хуучин хувилбараас шилжүүлэх", `<p class="small">Claude дээрх эхний хувилбарын «Хадгалалт» хэсгээс «Бүх өгөгдлийг хуулах» дарж авсан JSON текстээ энд буулгана. Шилжүүлсний дараа тэр текстийг санах ой, файлаасаа устгаарай.</p>
    <textarea id="oldJ" rows="4" placeholder='{"y2027-start":{…}}'></textarea><button class="btn" id="oldBtn" style="margin-top:8px">Шилжүүлэх</button> <span class="small" id="oldMsg" role="status"></span>`)}
  ${card("Энэ төхөөрөмжөөс устгах", `<p class="small">Энэ төхөөрөмж дээрх шифрлэгдсэн өгөгдлийг бүрмөсөн устгана (жишээ нь төхөөрөмжөө өгөх, зарахын өмнө). Нөөц файлгүй бол буцаах боломжгүй.</p>
    <label class="q" for="wipeT">Баталгаажуулахын тулд «УСТГА» гэж бичнэ үү</label><input type="text" id="wipeT" class="in" autocomplete="off"><button class="btn" id="wipeBtn" style="margin-top:8px;border-color:var(--acc);color:var(--acc)">Бүгдийг устгах</button>`)}
  </section>`;
}
app.addEventListener("click", async e => {
  const id = e.target.id;
  if (id === "expBtn") { await flush(); const name = `utga-backup-${ymd(new Date())}.utga`;
    download(name, JSON.stringify({ ...META, app: "utga", exported: new Date().toISOString() }));
    try { localStorage.setItem("utga-last-backup", String(Date.now())) } catch (_) {} }
  else if (id === "impBtn") { const m = document.getElementById("impMsg"), f = document.getElementById("impF").files[0];
    if (!f) { m.textContent = "Файлаа сонгоно уу."; return }
    try { m.textContent = "Нээж байна…"; const b = parseBackup(await readFile(f)); const k = await deriveKey(document.getElementById("impP").value, unb64(b.salt), b.iter || ITER);
      const d = await unseal(k, b); const n = mergeIn(d.S, d.T, "merge"); await flush(); render(); setTimeout(() => { const x = document.getElementById("impMsg"); if (x) x.textContent = `${n} хуудас шинэчлэгдлээ.` }, 0)
    } catch (_) { m.textContent = "Файл буруу эсвэл нууц үг таарахгүй байна." } }
  else if (id === "cpBtn") { const a = document.getElementById("np1").value, b = document.getElementById("np2").value, m = document.getElementById("cpMsg");
    if (a.length < 10 || strength(a) < 3) { m.textContent = "Илүү урт, хүчтэй нууц үг оруулна уу."; return } if (a !== b) { m.textContent = "Таарахгүй байна."; return }
    m.textContent = "Сольж байна…"; const salt = crypto.getRandomValues(new Uint8Array(16)); KEY = await deriveKey(a, salt, ITER);
    META = { app: "utga", v: 1, kdf: "PBKDF2-SHA256", iter: ITER, salt: b64(salt) }; await flush();
    document.getElementById("np1").value = document.getElementById("np2").value = ""; m.textContent = "Нууц үг солигдлоо ✓" }
  else if (id === "oldBtn") { const m = document.getElementById("oldMsg");
    try { const o = JSON.parse(document.getElementById("oldJ").value); if (!o || typeof o !== "object" || Array.isArray(o)) throw 0;
      const n = mergeIn(o, null, "replace"); await flush(); document.getElementById("oldJ").value = ""; m.textContent = `${n} хуудас шилжүүллээ ✓` } catch (_) { m.textContent = "JSON буруу байна." } }
  else if (id === "wipeBtn") { if (document.getElementById("wipeT").value.trim() !== "УСТГА") return;
    await idbDel(); KEY = null; S = {}; T = {}; META = null; try { localStorage.removeItem("utga-last-backup") } catch (_) {} render() }
});
app.addEventListener("change", e => { if (e.target.id === "lm") { try { localStorage.setItem("utga-lock-min", e.target.value) } catch (_) {} armIdle() } });
app.addEventListener("input", e => { if (e.target.id === "np1") { const s = strength(e.target.value), el = document.getElementById("m2"); el.style.width = s * 20 + "%"; el.style.background = s < 3 ? "var(--acc)" : s < 4 ? "#d8a32a" : "#3f9a6c"; document.getElementById("m2t").textContent = e.target.value ? SL[s] : "" } });

/* service worker for offline use + update notice */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").then(reg => {
    const show = w => { const u = document.getElementById("upd"); u.hidden = false; document.getElementById("updBtn").onclick = async () => { if (KEY) await flush(); w.postMessage("skip") } };
    if (reg.waiting) show(reg.waiting);
    reg.addEventListener("updatefound", () => { const w = reg.installing; w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) show(w) }) });
  }).catch(() => {});
  let reloaded = false; navigator.serviceWorker.addEventListener("controllerchange", () => { if (!reloaded) { reloaded = true; location.reload() } });
}
if (!window.crypto || !crypto.subtle) app.innerHTML = `<div class="lock"><h2>Аюулгүй холболт шаардлагатай</h2><p>Энэ апп зөвхөн https:// хаягаар ажиллана.</p></div>`;
else render();

}
