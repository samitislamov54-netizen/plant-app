
const firebaseConfig={
  apiKey:"AIzaSyC5ND8dJuAPI8BksmTjWH3ojC-3DZbsOWg",
  authDomain:"samits-plants.firebaseapp.com",
  projectId:"samits-plants",
  storageBucket:"samits-plants.firebasestorage.app",
  messagingSenderId:"685836260376",
  appId:"1:685836260376:web:7a3fb9086187a13e575f6d"
};
firebase.initializeApp(firebaseConfig);
const db=firebase.firestore();

function setAuthMessage(message,isError=true){
  const el=document.getElementById("authMessage");
  el.textContent=message||"";
  el.className="auth-message "+(isError?"error":"success");
}
function toggleAuthMode(){
  authMode=authMode==="login"?"register":"login";
  const registering=authMode==="register";
  document.getElementById("authTitle").textContent=registering?"Hesab yarat":"Xoş gəlmisən";
  document.getElementById("authSubtitle").textContent=registering?"Plant OS-a qoşul və bitkilərini şəxsi hesabında saxla.":"Bitkilərini idarə etmək üçün hesabına daxil ol.";
  document.getElementById("displayNameField").style.display=registering?"block":"none";
  document.getElementById("authName").required=registering;
  document.getElementById("authPassword").autocomplete=registering?"new-password":"current-password";
  document.getElementById("authSubmit").textContent=registering?"Qeydiyyatdan keç":"Daxil ol";
  document.getElementById("authModeToggle").textContent=registering?"Artıq hesabın var? Daxil ol":"Hesabın yoxdur? Qeydiyyatdan keç";
  setAuthMessage("");
}
async function handleAuthSubmit(event){
  event.preventDefault();
  const email=document.getElementById("authEmail").value.trim();
  const password=document.getElementById("authPassword").value;
  const button=document.getElementById("authSubmit");
  button.disabled=true;
  button.textContent=authMode==="register"?"Hesab yaradılır…":"Daxil olunur…";
  setAuthMessage("");
  try{
    if(authMode==="register"){
      const name=document.getElementById("authName").value.trim();
      if(!name)throw new Error("Adını daxil et.");
      const credential=await firebase.auth().createUserWithEmailAndPassword(email,password);
      await credential.user.updateProfile({displayName:name});
    }else{
      await firebase.auth().signInWithEmailAndPassword(email,password);
    }
  }catch(error){
    const messages={
      "auth/email-already-in-use":"Bu e-poçtla artıq hesab mövcuddur.",
      "auth/invalid-email":"E-poçt ünvanı düzgün deyil.",
      "auth/weak-password":"Şifrə ən azı 6 simvol olmalıdır.",
      "auth/user-not-found":"Bu e-poçtla hesab tapılmadı.",
      "auth/wrong-password":"Şifrə yanlışdır.",
      "auth/invalid-credential":"E-poçt və ya şifrə yanlışdır.",
      "auth/too-many-requests":"Çoxsaylı cəhd edildi. Bir az sonra yenidən yoxla.",
      "auth/network-request-failed":"İnternet bağlantısını yoxla."
    };
    setAuthMessage(messages[error.code]||error.message||"Əməliyyat alınmadı.");
  }finally{
    button.disabled=false;
    button.textContent=authMode==="register"?"Qeydiyyatdan keç":"Daxil ol";
  }
}
async function resetPassword(){
  const email=document.getElementById("authEmail").value.trim();
  if(!email){setAuthMessage("Şifrə bərpa linki üçün əvvəlcə e-poçt ünvanını yaz.");return;}
  try{
    await firebase.auth().sendPasswordResetEmail(email);
    setAuthMessage("Şifrə bərpa linki e-poçt ünvanına göndərildi.",false);
  }catch(error){setAuthMessage(error.code==="auth/user-not-found"?"Bu e-poçtla hesab tapılmadı.":error.message);}
}
async function logoutUser(){
  try{await firebase.auth().signOut();}
  catch(error){alert("Çıxış mümkün olmadı: "+error.message);}
}
firebase.auth().onAuthStateChanged(user=>{
  currentUser=user;
  const authScreen=document.getElementById("authScreen");
  const appShell=document.getElementById("appShell");
  if(unsubscribePlants){unsubscribePlants();unsubscribePlants=null;}
  if(!user){
    plants=[];
    plantsCollection=null;
    appShell.style.display="none";
    authScreen.style.display="flex";
    return;
  }
  plantsCollection=db.collection("users").doc(user.uid).collection("plants");
  document.getElementById("currentUserLabel").textContent=user.displayName||user.email||"İstifadəçi";
  authScreen.style.display="none";
  appShell.style.display="block";
  startFirestoreListener();
});

let plantsCollection=null;
let currentUser=null;
let authMode="login";

let plants=[];
let currentImage=null;
let unsubscribePlants=null;
let currentProfileId=null;

const fertilizerProfiles={
"20-20-20":{label:"NPK 20-20-20",grams:5,water:2,plantDoses:{
"Monstera":4,"Monstera Albo":4,"Monstera Adansonii":4,"Alocasia Polly":3,"Alocasia":3,
"Syngonium":4,"Golden Pothos":4,"Silver Pothos":4,"Philodendron":4,"Anthurium":3,
"Begonia":3,"Clivia":2.5,"Sansevieria":2,"Spathiphyllum":3,"Geranium":3,"Croton":3
}},
"15-15-15":{label:"NPK 15-15-15",grams:5,water:2,plantDoses:{}},
"10-10-10":{label:"NPK 10-10-10",grams:5,water:2,plantDoses:{}},
"15-21-25":{label:"NPK 15-21-25",grams:5,water:2,plantDoses:{}}
};

function setConnectionStatus(state,text){
  const el=document.getElementById("connectionStatus");
  if(!el)return;
  el.className="connection-status "+state;
  document.getElementById("connectionText").textContent=text;
}
function refreshNetworkStatus(){
  if(!navigator.onLine) setConnectionStatus("offline","Offline");
  else if(!unsubscribePlants) setConnectionStatus("","Connecting…");
}
window.addEventListener("offline",()=>setConnectionStatus("offline","Offline"));
window.addEventListener("online",()=>setConnectionStatus("","Connecting…"));

function setBusy(button,busy,text){
  if(!button)return;
  if(busy){button.dataset.oldText=button.textContent;button.disabled=true;button.textContent=text||"Yüklənir…";}
  else{button.disabled=false;if(button.dataset.oldText)button.textContent=button.dataset.oldText;}
}
async function writePlant(p,actionText="Yadda saxlanılır…"){
  const id=String(p.id);
  try{
    await plantsCollection.doc(id).set(p);
    return true;
  }catch(e){
    console.error("Firestore write error:",e);
    alert("⚠️ "+actionText+" alınmadı. İnternet bağlantısını və Firestore Security Rules-u yoxla.");
    return false;
  }
}
async function deleteFirestoreDoc(id){
  try{await plantsCollection.doc(String(id)).delete();return true;}
  catch(e){console.error("Firestore delete error:",e);alert("⚠️ Bitki silinmədi. Firestore Security Rules-u yoxla.");return false;}
}

function openAddModal(){clearForm();document.getElementById("modalTitle").textContent="🌱 Yeni bitki əlavə et";document.getElementById("saveButton").textContent="🌱 Bitkini əlavə et";document.getElementById("deleteButton").style.display="none";showModal("plantModal");}
function closePlantModal(){hideModal("plantModal");clearForm();}
function handleModalClick(e){if(e.target.id==="plantModal")closePlantModal();}

document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){closePlantModal();closeFertilizerModal();closeImage();closeProfile();closeProblem();}
});

function showModal(id){document.getElementById(id).classList.add("active");document.body.classList.add("modal-open");}
function hideModal(id){document.getElementById(id).classList.remove("active");if(!document.querySelector(".modal-overlay.active")&&!document.getElementById("imageModal").style.display)document.body.classList.remove("modal-open");}
function compressImage(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=e=>{
      const img=new Image();
      img.onload=()=>{
        const max=900;let w=img.width,h=img.height;
        if(w>h&&w>max){h=h*max/w;w=max} else if(h>=w&&h>max){w=w*max/h;h=max}
        const c=document.createElement("canvas");c.width=Math.round(w);c.height=Math.round(h);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        resolve(c.toDataURL("image/jpeg",.75));
      };
      img.onerror=reject;img.src=e.target.result;
    };
    reader.onerror=reject;reader.readAsDataURL(file);
  });
}
async function previewImage(e){
  const f=e.target.files[0];if(!f)return;
  try{currentImage=await compressImage(f);const p=document.getElementById("photoPreview");p.src=currentImage;p.style.display="inline-block";}
  catch{alert("Şəkli oxumaq mümkün olmadı.");}
}
function removePhoto(){currentImage=null;document.getElementById("photoPreview").src="";document.getElementById("photoPreview").style.display="none";document.getElementById("plantImage").value="";}
function clearForm(){
  document.getElementById("editingId").value="";document.getElementById("plantName").value="";
  document.getElementById("plantStatus").value="healthy";document.getElementById("lastWater").value="";
  document.getElementById("light").value="Parlaq dolayı işıq";document.getElementById("plantNote").value="";
  document.getElementById("plantImage").value="";currentImage=null;
  document.getElementById("photoPreview").src="";document.getElementById("photoPreview").style.display="none";
}

function todayISO(){return new Date().toISOString().split("T")[0]}
function daysSince(date){return date?Math.floor((new Date()-new Date(date))/(86400000)):999}
function plantWaterDue(p){return !p.lastWater||daysSince(p.lastWater)>=7}
function plantFertilizerDue(p){return !p.lastFertilizer||daysSince(p.lastFertilizer)>=30}
function plantNeedsAttention(p){return p.status==="problem"||p.status==="warning"||plantWaterDue(p)||plantFertilizerDue(p)||((p.problems||[]).some(x=>!x.resolved))}
function logEvent(p,type,text){p.history=p.history||[];p.history.unshift({date:new Date().toISOString(),type,text});}

async function savePlant(){
  const name=document.getElementById("plantName").value.trim();
  if(!name){alert("Bitkinin adını yaz.");return;}
  const editingId=document.getElementById("editingId").value;
  let p=editingId?plants.find(x=>x.id===Number(editingId)):null;
  if(editingId&&!p){alert("Bitki tapılmadı. Məlumatlar yenidən yüklənir.");return;}
  const data={name,status:document.getElementById("plantStatus").value,lastWater:document.getElementById("lastWater").value,light:document.getElementById("light").value,note:document.getElementById("plantNote").value.trim(),image:currentImage};
  if(p){Object.assign(p,data);syncProblemStatus(p);}
  else {
    p={id:Date.now(),...data,history:[]};
    logEvent(p,"created","🌱 Bitki əlavə edildi");
  }
  const btn=document.getElementById("saveButton");setBusy(btn,true,"Yadda saxlanılır…");
  const ok=await writePlant(p);
  setBusy(btn,false);
  if(ok){closePlantModal();renderPlants();}
}

function editPlant(id){
  const p=plants.find(x=>x.id===id);if(!p)return;
  document.getElementById("editingId").value=p.id;document.getElementById("plantName").value=p.name;
  document.getElementById("plantStatus").value=p.status;document.getElementById("lastWater").value=p.lastWater||"";
  document.getElementById("light").value=p.light;document.getElementById("plantNote").value=p.note||"";currentImage=p.image||null;
  const prev=document.getElementById("photoPreview");
  if(p.image){prev.src=p.image;prev.style.display="inline-block"}else{prev.src="";prev.style.display="none"}
  document.getElementById("modalTitle").textContent="✏️ Bitkini redaktə et";
  document.getElementById("saveButton").textContent="💾 Dəyişiklikləri yadda saxla";
  document.getElementById("deleteButton").style.display="inline-flex";
  showModal("plantModal");
}
async function deleteFromModal(){const id=Number(document.getElementById("editingId").value);if(!id)return;closePlantModal();await deletePlant(id);}
function syncProblemStatus(p){
  const active=(p.problems||[]).some(x=>!x.resolved);
  if(active){if(p.status!=="problem")p.statusBeforeProblem=p.status||"healthy";p.status="problem";}
  else if(p.status==="problem"){p.status=p.statusBeforeProblem||"warning";delete p.statusBeforeProblem;}
}

async function waterPlant(id){
  const p=plants.find(x=>x.id===id);if(!p)return;
  p.lastWater=todayISO();logEvent(p,"water","💧 Suvarıldı");
  const ok=await writePlant(p,"Suvarma");if(ok)renderPlants();
}
async function fertilizePlant(id){
  const p=plants.find(x=>x.id===id);if(!p)return;
  p.lastFertilizer=todayISO();logEvent(p,"fertilizer","🧪 Gübrə verildi");
  const ok=await writePlant(p,"Gübrələmə");if(ok)renderPlants();
}

async function deletePlant(id){
  const p=plants.find(x=>x.id===id);if(!p)return;
  if(!confirm(`"${p.name}" silinsin?`))return;
  const ok=await deleteFirestoreDoc(id);if(ok){plants=plants.filter(x=>x.id!==id);renderPlants();}
}

function renderPlants(){
  const c=document.getElementById("plants"),q=document.getElementById("search").value.toLowerCase();
  const sf=document.getElementById("statusFilter")?.value||"all",cf=document.getElementById("careFilter")?.value||"all";
  let filtered=plants.filter(p=>String(p.name||"").toLowerCase().includes(q));
  if(sf!=="all")filtered=filtered.filter(p=>p.status===sf);
  if(cf==="water")filtered=filtered.filter(plantWaterDue);
  if(cf==="fertilizer")filtered=filtered.filter(plantFertilizerDue);
  if(cf==="attention")filtered=filtered.filter(plantNeedsAttention);
  c.innerHTML="";
  if(!filtered.length){c.innerHTML=plants.length?'<div class="empty">🌱 Bu filtrə uyğun bitki tapılmadı.</div>':'<div class="empty">🌱 Hələ bitki yoxdur.<br><br>Yuxarıdakı <strong>+ Bitki əlavə et</strong> düyməsindən ilk bitkini əlavə et.</div>';updateStats();renderCareAlerts();renderGlobalAchievements();return;}
  filtered.forEach(p=>{
    const st=p.status==="healthy"?["💚 Sağlam","green"]:p.status==="warning"?["🟡 Nəzarət lazımdır","yellow"]:["🔴 Problemli","red"];
    const ds=daysSince(p.lastWater);
    const wt=p.lastWater?(ds===0?"Bu gün sulanıb 💧":ds===1?"Dünən sulanıb 💧":ds+" gün əvvəl sulanıb 💧"):"Tarix qeyd edilməyib";
    const photo=p.image?`<img class="plant-photo" alt="${escapeHTML(p.name)}" src="${p.image}" onclick="openImageById(${p.id})">`:'<div class="no-photo">🌿</div>';
    c.innerHTML+=`<div class="plant">${photo}<div class="plant-content"><h3>${escapeHTML(p.name)}</h3><div class="status ${st[1]}">${st[0]}</div><div class="info">💧 ${wt}<br>🧪 ${p.lastFertilizer?daysSince(p.lastFertilizer)+" gün əvvəl":"Qeyd yoxdur"}<br>☀️ ${escapeHTML(p.light||"Qeyd yoxdur")}<br>📝 ${escapeHTML(p.note||"Qeyd yoxdur")}</div><div class="actions"><button class="water" onclick="waterPlant(${p.id})">💧 Suladım</button><button class="quick-fert" onclick="fertilizePlant(${p.id})">🧪 Gübrə verildi</button></div><div class="actions-secondary"><button class="edit" aria-label="Redaktə et" onclick="editPlant(${p.id})">✏️ Redaktə</button><button class="primary" aria-label="Profil" onclick="openProfile(${p.id})">👤 Profil</button></div></div></div>`;
  });
  updateStats();renderCareAlerts();renderGlobalAchievements();
}
function updateStats(){
  document.getElementById("totalPlants").textContent=plants.length;
  document.getElementById("healthyPlants").textContent=plants.filter(p=>p.status==="healthy").length;
  document.getElementById("problemPlants").textContent=plants.filter(p=>p.status==="problem").length;
  document.getElementById("waterPlants").textContent=plants.filter(plantWaterDue).length;
}

function openFertilizerModal(){
  populateFertilizerPlants();showModal("fertilizerModal");fertilizerTypeChanged();
}
function closeFertilizerModal(){hideModal("fertilizerModal")}
function handleFertilizerModalClick(e){if(e.target.id==="fertilizerModal")closeFertilizerModal()}
function populateFertilizerPlants(){
  const s=document.getElementById("fertilizerPlant"),old=s.value;s.innerHTML='<option value="">Bitki seç — doza tövsiyəsi görünsün</option>';
  plants.forEach(p=>{const o=document.createElement("option");o.value=p.name;o.textContent=p.name;s.appendChild(o);});
  if([...s.options].some(o=>o.value===old))s.value=old;updatePlantDoseHint();
}
function fertilizerTypeChanged(){
  const type=document.getElementById("fertilizerType").value;
  document.getElementById("npkContainer").style.display="block";document.getElementById("customDose").style.display=type==="other"?"block":"none";
  document.getElementById("fertilizerResult").style.display="none";updatePlantDoseHint();
}
function selectedProfile(){return fertilizerProfiles[document.getElementById("npkType").value]}
function updatePlantDoseHint(){
  const hint=document.getElementById("plantDoseHint"),type=document.getElementById("fertilizerType").value,plant=document.getElementById("fertilizerPlant").value;
  if(type==="other"){hint.textContent="💡 Digər gübrədə dozanı özün daxil et.";return;}
  const profile=selectedProfile();if(!plant){hint.textContent="🌿 Bitkini seçdikdə sistem uyğun dozanı göstərəcək.";return;}
  const key=Object.keys(profile.plantDoses).find(k=>plant.toLowerCase()===k.toLowerCase());
  hint.textContent=key?`🌿 ${profile.label}: ${plant} üçün tövsiyə olunan nümunə doza ${profile.plantDoses[key]} g / 2 L.`:`🌿 ${plant}: ayrıca bitki profili yoxdur. Sistem seçilmiş NPK-nın standart ${profile.grams} g / ${profile.water} L dozasını hesablayacaq.`;
}
function calculateFertilizer(){
  const type=document.getElementById("fertilizerType").value,target=parseFloat(document.getElementById("targetWater").value),result=document.getElementById("fertilizerResult");
  if(!target||target<=0){result.style.display="block";result.innerHTML="⚠️ Su miqdarını düzgün daxil et.";return;}
  let refWater,grams,profileName="";
  if(type==="npk"){const profile=selectedProfile();refWater=profile.water;grams=profile.grams;profileName=profile.label;const plant=document.getElementById("fertilizerPlant").value;if(plant){const key=Object.keys(profile.plantDoses).find(k=>plant.toLowerCase()===k.toLowerCase());if(key)grams=profile.plantDoses[key];}}
  else{refWater=parseFloat(document.getElementById("customWater").value);grams=parseFloat(document.getElementById("customFertilizer").value);if(!refWater||!grams||refWater<=0||grams<=0){result.style.display="block";result.innerHTML="⚠️ Referens su və gübrə miqdarını düzgün daxil et.";return;}profileName="Xüsusi doza";}
  const required=target/refWater*grams;const plantId=plants.find(p=>p.name===document.getElementById("fertilizerPlant").value)?.id;
  result.style.display="block";result.innerHTML=`🌱 Bu su üçün əlavə etməlisən:<span class="result-number">${formatNumber(required)} q</span>gübrə<br><small>${target} L su → ${formatNumber(required)} g gübrə</small>${plantId?`<br><br><button class="primary" onclick="logFertilizer(${plantId},'${escapeJS(profileName)}',${required},${target})">🧪 Gübrələdim və tarixçəyə əlavə et</button>`:""}`;
}
function logFertilizer(id,name,grams,water){
  const p=plants.find(x=>x.id===id);if(!p)return;
  p.lastFertilizer=todayISO();p.fertilizerLog=p.fertilizerLog||[];p.fertilizerLog.unshift({date:todayISO(),name,grams,water});
  logEvent(p,"fertilizer",`🧪 ${name}: ${formatNumber(grams)} g / ${water} L`);
  writePlant(p,"Gübrələmə").then(ok=>{if(ok){renderPlants();closeFertilizerModal();alert("✅ Gübrələmə tarixçəyə əlavə edildi.");}});
}

function openProfile(id){
  const p=plants.find(x=>x.id===id);if(!p)return;currentProfileId=id;
  const photo=p.image?`<img alt="${escapeHTML(p.name)}" src="${p.image}">`:`<div class="profile-placeholder">🌿</div>`;
  const hist=(p.history||[]).slice(0,20).map(h=>`<div class="history-item"><b>${new Date(h.date).toLocaleDateString("az-AZ")}</b> — ${escapeHTML(h.text)}</div>`).join("")||"<div class='history-item'>Hələ tarixçə yoxdur.</div>";
  const probs=(p.problems||[]).map((x,i)=>`<div class="problem-item ${x.resolved?'resolved':''}"><b>${escapeHTML(x.type)}</b><br>${escapeHTML(x.treatment||"Müalicə qeydi yoxdur")}<br><small>${new Date(x.date).toLocaleDateString("az-AZ")} ${x.resolved?"— ✅ Həll olunub":"— 🔴 Aktiv"}</small><br><button class="edit" onclick="openProblem(${p.id},${i})">✏️ Redaktə et</button></div>`).join("")||"<div class='history-item'>Problem qeydə alınmayıb.</div>";
  document.getElementById("profileTitle").textContent="🌿 "+p.name;
  document.getElementById("profileBody").innerHTML=`<div class="profile-top">${photo}<div class="profile-meta"><h2>${escapeHTML(p.name)}</h2><div class="status ${p.status==="healthy"?"green":p.status==="warning"?"yellow":"red"}">${p.status==="healthy"?"💚 Sağlam":p.status==="warning"?"🟡 Nəzarət lazımdır":"🔴 Problemli"}</div><button class="primary" onclick="openProblem(${p.id})">🐛 Problem əlavə et</button></div></div><div class="profile-grid"><div class="profile-item">💧 Son suvarma<br><b>${p.lastWater||"Qeyd yoxdur"}</b></div><div class="profile-item">🧪 Son gübrə<br><b>${p.lastFertilizer||"Qeyd yoxdur"}</b></div><div class="profile-item">☀️ İşıq<br><b>${escapeHTML(p.light||"Qeyd yoxdur")}</b></div><div class="profile-item">📝 Qeyd<br><b>${escapeHTML(p.note||"Qeyd yoxdur")}</b></div></div><div class="history"><h3>📜 Qulluq tarixçəsi</h3>${hist}</div><div class="history"><h3>🐛 Problemlər və müalicə</h3>${probs}</div>`;
  showModal("profileModal");
}
function closeProfile(){hideModal("profileModal");currentProfileId=null}
function profileOutside(e){if(e.target.id==="profileModal")closeProfile()}
function openProblem(id,editIndex){
  const p=plants.find(x=>x.id===id);if(!p)return;
  const existing=Number.isInteger(editIndex)?p.problems?.[editIndex]:null;
  document.getElementById("problemPlantId").value=id;
  document.getElementById("problemEditIndex").value=existing?String(editIndex):"";
  document.getElementById("problemType").value=existing?.type||document.getElementById("problemType").options[0].value;
  document.getElementById("problemTreatment").value=existing?.treatment||"";
  document.getElementById("problemResolved").checked=!!existing?.resolved;
  document.getElementById("problemModalTitle").textContent=existing?"✏️ Problemi redaktə et":"🐛 Problem və müalicə";
  showModal("problemModal");
}
function closeProblem(){hideModal("problemModal")}
function problemOutside(e){if(e.target.id==="problemModal")closeProblem()}
async function saveProblem(){
  const id=Number(document.getElementById("problemPlantId").value),p=plants.find(x=>x.id===id);if(!p)return;
  p.problems=p.problems||[];
  const type=document.getElementById("problemType").value,treatment=document.getElementById("problemTreatment").value.trim(),resolved=document.getElementById("problemResolved").checked;
  const rawIndex=document.getElementById("problemEditIndex").value;
  if(rawIndex!==""&&p.problems[Number(rawIndex)]){
    const idx=Number(rawIndex);p.problems[idx]={...p.problems[idx],type,treatment,resolved};
    logEvent(p,"problem",`✏️ ${type} — redaktə edildi${resolved?" (həll olundu)":""}`);
  }else{
    p.problems.unshift({date:new Date().toISOString(),type,treatment,resolved});
    logEvent(p,"problem",`${type} — ${treatment||"problem qeydə alındı"}`);
  }
  syncProblemStatus(p);
  const ok=await writePlant(p,"Problemin yadda saxlanması");
  if(ok){renderPlants();closeProblem();openProfile(id);}
}
function achievementHTML(p){
  const a=[["🌱","İlk bitki",plants.length>=1],["🌿","5 bitki",plants.length>=5],["🌳","10 bitki",plants.length>=10],["💧","İlk suvarma",(p.history||[]).some(h=>h.type==="water")],["🧪","İlk gübrələmə",(p.history||[]).some(h=>h.type==="fertilizer")],["📜","5 qulluq qeydi",(p.history||[]).length>=5],["📷","Foto əlavə edildi",!!p.image],["🐛","Problemi həll etdi",(p.problems||[]).some(x=>x.resolved)]];
  return `<div class="achievement-grid">${a.map(x=>`<div class="achievement ${x[2]?"unlocked":""}">${x[0]}<b>${x[1]}</b>${x[2]?"🏆":"🔒"}</div>`).join("")}</div>`;
}
function togglePanel(name){
  const panels={notif:"notifPanel",stats:"statsPanel",achieve:"achievePanel"},btns={notif:"notifBtn",stats:"statsBtn",achieve:"achieveBtn"};
  if(!panels[name])return;
  const target=document.getElementById(panels[name]),willOpen=!target.classList.contains("active");
  Object.keys(panels).forEach(k=>{document.getElementById(panels[k]).classList.remove("active");document.getElementById(btns[k]).classList.remove("on");});
  if(willOpen){target.classList.add("active");document.getElementById(btns[name]).classList.add("on");}
}
function globalAchievements(){
  const allHistory=plants.flatMap(p=>p.history||[]);
  const a=[["🌱","İlk bitki",plants.length>=1],["🌿","5 bitki",plants.length>=5],["🌳","10 bitki",plants.length>=10],["💧","İlk suvarma",allHistory.some(h=>h.type==="water")],["🧪","İlk gübrələmə",allHistory.some(h=>h.type==="fertilizer")],["📜","5 qulluq qeydi",allHistory.length>=5],["📷","Foto əlavə edildi",plants.some(p=>!!p.image)],["🐛","Problemi həll etdi",plants.some(p=>(p.problems||[]).some(x=>x.resolved))]];
  return `<div class="achievement-grid">${a.map(x=>`<div class="achievement ${x[2]?"unlocked":""}">${x[0]}<b>${x[1]}</b>${x[2]?"🏆":"🔒"}</div>`).join("")}</div>`;
}
function renderGlobalAchievements(){const el=document.getElementById("globalAchieveGrid");if(el)el.innerHTML=globalAchievements();}
function renderCareAlerts(){
  const box=document.getElementById("careAlerts"),alerts=[];
  plants.forEach(p=>{
    if(plantWaterDue(p))alerts.push(`<div class="care-alert"><strong>💧 ${escapeHTML(p.name)} — suvarma vaxtıdır</strong>${p.lastWater?`${daysSince(p.lastWater)} gündür suvarılmayıb.`:"Suvarma tarixi qeyd edilməyib."} <button class="water" onclick="waterPlant(${p.id})">İndi suladım</button></div>`);
    if(plantFertilizerDue(p))alerts.push(`<div class="care-alert"><strong>🧪 ${escapeHTML(p.name)} — gübrələmə yoxlanmalıdır</strong>${p.lastFertilizer?`${daysSince(p.lastFertilizer)} gündür gübrələnməyib.`:"Gübrələmə tarixi qeyd edilməyib."}</div>`);
    if((p.problems||[]).some(x=>!x.resolved))alerts.push(`<div class="care-alert"><strong>🐛 ${escapeHTML(p.name)} — aktiv problem var</strong>Profilə daxil olub müalicə tarixçəsinə bax.</div>`);
  });
  box.innerHTML=alerts.length?alerts.slice(0,8).join(""):`<div class="care-alert" style="border-left-color:#2d7545">💚 Hazırda təcili qulluq xəbərdarlığı yoxdur.</div>`;
}
function openImageById(id){const p=plants.find(x=>x.id===id);if(!p||!p.image)return;document.getElementById("modalImage").src=p.image;document.getElementById("imageModal").style.display="flex";document.body.classList.add("modal-open")}
function closeImage(){document.getElementById("imageModal").style.display="none";document.getElementById("modalImage").src="";if(!document.querySelector(".modal-overlay.active"))document.body.classList.remove("modal-open")}
function formatNumber(n){return n.toFixed(2).replace(/0+$/,"").replace(/\.$/,"")}
function escapeHTML(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}
function escapeJS(t){return String(t).replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\r/g,"\\r").replace(/\n/g,"\\n")}

async function exportPlants(){
  if(!plants.length){alert("Export etmək üçün bitki yoxdur.");return;}
  const blob=new Blob([JSON.stringify(plants,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`samits-plant-backup-${todayISO()}.json`;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function importPlants(e){
  const file=e.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=async event=>{
    try{
      const imported=JSON.parse(event.target.result);
      if(!Array.isArray(imported)||!imported.length)throw new Error("Backup boşdur və ya JSON massiv formatında deyil.");
      if(imported.length>450)throw new Error("Backup-da 450-dən çox bitki var. Faylı hissələrə bölmək lazımdır.");
      const seen=new Set();
      imported.forEach((p,index)=>{
        if(!p||typeof p!=="object"||Array.isArray(p))throw new Error((index+1)+". bitkinin məlumat strukturu yanlışdır.");
        if(p.id===undefined||p.id===null)throw new Error((index+1)+". bitkinin ID-si yoxdur.");
        const id=String(p.id);
        if(seen.has(id))throw new Error("Backup-da təkrarlanan bitki ID-si var: "+id);
        seen.add(id);
        const bytes=new Blob([JSON.stringify(p)]).size;
        if(bytes>900*1024)throw new Error('"'+(p.name||("Bitki "+(index+1)))+'" məlumatı çox böyükdür ('+(bytes/1024).toFixed(0)+' KB). Şəkli ayrıca saxlamaq lazımdır.');
      });
      const replace=confirm("Backup mövcud bitkiləri ƏVƏZ ETSİN?\\n\\nOK = Əvəz et\\nCancel = Mövcud bitkilərə əlavə et");
      const batch=db.batch();
      let items=imported.map(p=>({...p}));
      if(!replace){
        const used=new Set(plants.map(p=>String(p.id)));
        items=items.map(p=>{
          if(used.has(String(p.id))){
            let id;
            do{id=String(Date.now())+Math.floor(Math.random()*1000000);}while(used.has(id));
            p.id=Number(id);
          }
          used.add(String(p.id));
          return p;
        });
      }else{
        const incoming=new Set(items.map(p=>String(p.id)));
        plants.forEach(p=>{if(!incoming.has(String(p.id)))batch.delete(plantsCollection.doc(String(p.id)));});
      }
      items.forEach(p=>batch.set(plantsCollection.doc(String(p.id)),p));
      await batch.commit();
      alert("✅ Backup uğurla yükləndi! "+items.length+" bitki "+(replace?"bərpa edildi.":"əlavə edildi."));
    }catch(err){
      console.error("Backup import error:",err);
      const code=err.code?(" ["+err.code+"]"):"";
      alert("❌ Backup yüklənmədi."+code+"\\n\\n"+(err.message||"Naməlum xəta"));
    }
    e.target.value="";
  };
  reader.onerror=()=>{alert("❌ Backup faylı oxuna bilmədi.");e.target.value="";};
  reader.readAsText(file);
}
async function deleteAllPlants(){
  if(!plants.length){alert("Silmək üçün bitki yoxdur.");return;}
  if(prompt("BÜTÜN BİTKİLƏRİ SİLMƏK ÜÇÜN 'SIL' yaz:")!=="SIL")return;
  const ids=plants.map(p=>p.id);
  try{
    for(let i=0;i<ids.length;i+=450){
      const batch=db.batch();ids.slice(i,i+450).forEach(id=>batch.delete(plantsCollection.doc(String(id))));await batch.commit();
    }
    alert("Bütün bitkilər silindi.");
  }catch(e){console.error(e);alert("⚠️ Bəzi bitkilər silinmədi. Firestore Security Rules-u yoxla və yenidən cəhd et.");}
}

function startFirestoreListener(){
  if(unsubscribePlants)unsubscribePlants();
  setConnectionStatus(navigator.onLine?"":"offline",navigator.onLine?"Connecting…":"Offline");
  unsubscribePlants=plantsCollection.onSnapshot(
    {includeMetadataChanges:true},
    snapshot=>{
      plants=snapshot.docs.map(doc=>doc.data());
      const state=navigator.onLine?"connected":"offline";
      setConnectionStatus(state,state==="connected"?"Connected":"Offline");
      renderPlants();
    },
    err=>{
      console.error("Firestore listen error:",err);
      setConnectionStatus(navigator.onLine?"offline":"offline","Offline");
      document.getElementById("plants").innerHTML='<div class="empty">⚠️ Bitkilər yüklənmədi.<br><br>Firestore bağlantısını və Security Rules-u yoxla.</div>';
    }
  );
}

document.getElementById("npkType").innerHTML=Object.entries(fertilizerProfiles).map(([k,v])=>`<option value="${k}">${v.label} — ${v.grams} g / ${v.water} L</option>`).join("");
refreshNetworkStatus();
