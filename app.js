<!DOCTYPE html>
<html lang="az">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Samit's Plant OS 🌿</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#f2f6f1;color:#243024}
header{background:#183d24;color:#fff;padding:25px;text-align:center}
header h1{margin:0;font-size:32px} header p{margin:8px 0 0;opacity:.8}
.container{max-width:1100px;margin:auto;padding:25px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:15px;margin-bottom:25px}
.stat{background:#fff;padding:20px;border-radius:12px;text-align:center;box-shadow:0 3px 12px rgba(0,0,0,.06)}
.stat-number{font-size:30px;font-weight:bold;color:#2d7545}.stat-label{color:#777;margin-top:5px}
.controls{display:flex;gap:10px;margin-bottom:20px}
input,select{width:100%;padding:12px;border:1px solid #ccc;border-radius:8px;font-size:15px;background:#fff}
input:focus,select:focus{outline:none;border-color:#2d7545}
button{border:0;border-radius:8px;padding:12px 18px;cursor:pointer;font-weight:bold;transition:.15s}
button:hover{transform:translateY(-1px)}
.primary{background:#2d7545;color:#fff}.primary:hover{background:#235e37}
.fertilizer-button{background:#6b8e23;color:#fff}.fertilizer-button:hover{background:#58751d}
.plants{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.plant{background:#fff;border-radius:15px;overflow:hidden;box-shadow:0 3px 15px rgba(0,0,0,.07)}
.plant-photo{width:100%;height:230px;object-fit:cover;display:block;cursor:pointer;background:#e8eee8}
.no-photo{width:100%;height:230px;display:flex;align-items:center;justify-content:center;background:#e8eee8;font-size:70px}
.plant-content{padding:20px}.plant h3{margin:5px 0;text-align:center}
.status{text-align:center;margin:10px 0;font-weight:bold}.green{color:#23833d}.yellow{color:#c58b00}.red{color:#c53030}
.info{font-size:14px;color:#666;line-height:1.7}
.actions{display:flex;gap:7px;margin-top:15px}.actions-secondary{display:flex;gap:7px;margin-top:8px}.water{flex:1;background:#4a90e2;color:#fff}.quick-fert{flex:1;background:#6b8e23;color:#fff}.edit{flex:1;background:#f0a52b;color:#fff}.delete{background:#eee;color:#c33}
.top-tools{display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.tool-btn{background:#fff;color:#243024;box-shadow:0 3px 12px rgba(0,0,0,.06);position:relative;display:inline-flex;align-items:center;gap:7px}
.tool-btn:hover{background:#f2f6f1}
.tool-btn.on{background:#183d24;color:#fff}
.badge{background:#c53030;color:#fff;border-radius:12px;padding:1px 7px;font-size:12px;font-weight:bold;display:none}
.tool-panel{display:none;margin-bottom:18px}
.tool-panel.active{display:block}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;z-index:5000;padding:20px;backdrop-filter:blur(3px)}
.modal-overlay.active{display:flex}.modal{background:#fff;width:100%;max-width:700px;max-height:90vh;overflow-y:auto;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.25);animation:modalIn .18s ease}
@keyframes modalIn{from{opacity:0;transform:translateY(15px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
.modal-header{display:flex;align-items:center;justify-content:space-between;padding:20px 25px;border-bottom:1px solid #eee}.modal-header h2{margin:0;font-size:22px}
.close-modal-button{width:40px;height:40px;padding:0;border-radius:50%;background:#f1f1f1;color:#555;font-size:25px}
.modal-body{padding:25px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.form-grid .full{grid-column:1/-1}
.form-label{display:block;margin-bottom:6px;font-size:14px;font-weight:bold}
.photo-upload{border:2px dashed #b9cbbb;border-radius:12px;padding:20px;text-align:center;background:#f8fbf8}
.photo-preview{max-width:250px;max-height:250px;border-radius:12px;margin-top:15px;display:none;object-fit:cover}
.remove-photo{background:#eee;color:#c33;margin-top:10px}.modal-footer{display:flex;justify-content:flex-end;gap:10px;padding:20px 25px;border-top:1px solid #eee}.cancel{background:#ddd;color:#333}
.section{background:#fff;border-radius:15px;padding:25px;margin-top:25px;box-shadow:0 3px 15px rgba(0,0,0,.06)}.section h2{margin-top:0}
.fertilizer-box{background:#f6faf6;border:1px solid #dbe8dc;padding:20px;border-radius:12px}
.fertilizer-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}
.fertilizer-result{margin-top:20px;padding:20px;border-radius:12px;background:#e9f7eb;color:#205b2e;display:none;text-align:center;font-size:18px}
.result-number{font-size:32px;font-weight:bold;display:block;margin:8px 0}
.custom-dose{margin-top:15px;padding:15px;background:#fff;border-radius:10px;border:1px solid #ddd;display:none}
.backup{display:flex;gap:10px;flex-wrap:wrap}.export{background:#3568c8;color:#fff}.import{background:#7b4bb7;color:#fff}.danger{background:#d9534f;color:#fff}
.empty{text-align:center;padding:50px;color:#777;background:#fff;border-radius:15px;grid-column:1/-1}
.image-modal{position:fixed;inset:0;background:rgba(0,0,0,.88);display:none;align-items:center;justify-content:center;z-index:9999;padding:20px}
.image-modal img{max-width:95%;max-height:90vh;border-radius:12px;object-fit:contain}.close-image{position:absolute;top:20px;right:25px;color:#fff;font-size:38px;cursor:pointer}
.site-footer{margin-top:40px;padding:30px 20px;text-align:center;background:#183d24;color:#fff;line-height:1.8}.footer-title{font-size:20px;font-weight:bold;margin-bottom:8px}.footer-contact{margin-top:8px}.footer-contact a{color:#8ee29b;text-decoration:none;font-weight:bold}.footer-contact a:hover{text-decoration:underline}
.tip{margin-top:15px;padding:12px;border-radius:10px;background:#fff8df;color:#735c00;font-size:13px}
@media(max-width:800px){.stats{grid-template-columns:1fr 1fr}.plants{grid-template-columns:1fr}}
@media(max-width:550px){.form-grid,.fertilizer-grid{grid-template-columns:1fr}.controls{flex-direction:column}.controls button{width:100%}.modal-overlay{padding:10px}.modal{max-height:94vh}}


.smart-bar{background:#fff;padding:15px 18px;border-radius:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;gap:15px;box-shadow:0 3px 12px rgba(0,0,0,.05)}
.smart-title{font-weight:bold;font-size:17px}.filters{display:flex;gap:8px}.filters select{min-width:190px}
.care-alerts{display:grid;gap:10px;margin-bottom:18px}.care-alert{background:#fff8df;border-left:5px solid #e2aa2d;padding:14px 16px;border-radius:10px}.care-alert strong{display:block;margin-bottom:4px}
.profile-top{display:flex;gap:20px;align-items:flex-start;margin-bottom:20px}.profile-top img,.profile-placeholder{width:170px;height:170px;border-radius:14px;object-fit:cover;background:#e8eee8;display:flex;align-items:center;justify-content:center;font-size:55px}
.profile-meta{flex:1}.profile-meta h2{margin:0 0 10px}.profile-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.profile-item{background:#f7faf7;padding:12px;border-radius:9px;font-size:14px}
.history{margin-top:20px}.history h3{margin-bottom:10px}.history-item{border-left:3px solid #2d7545;padding:8px 12px;margin:8px 0;background:#fafafa;border-radius:0 8px 8px 0;font-size:14px}
.achievement-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:15px}.achievement{padding:14px;border-radius:10px;background:#f0f3f0;text-align:center;opacity:.45}.achievement.unlocked{opacity:1;background:#e9f7eb}.achievement b{display:block;margin-top:5px}
.problem-list{margin-top:15px}.problem-item{background:#fff3f3;border-left:4px solid #c53030;padding:10px;margin:8px 0;border-radius:8px}.resolved{background:#eef8ef;border-left-color:#2d7545}
@media(max-width:650px){.smart-bar{display:block}.filters{margin-top:10px;flex-direction:column}.filters select{width:100%}.profile-top{flex-direction:column}.profile-grid,.achievement-grid{grid-template-columns:1fr}}
</style>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
</head>
<body>
<header><h1>🌿 Samit's Plant OS</h1><p>My plants. My rules. My jungle.</p></header>

<div class="container">
<div class="top-tools">
<button class="tool-btn" id="notifBtn" onclick="togglePanel('notif')">🔔 Bildirişlər<span class="badge" id="notifBadge">0</span></button>
<button class="tool-btn" id="statsBtn" onclick="togglePanel('stats')">📊 Statistika</button>
<button class="tool-btn" id="achieveBtn" onclick="togglePanel('achieve')">🏆 Nailiyyət</button>
</div>

<div class="tool-panel" id="notifPanel"><div id="careAlerts" class="care-alerts"></div></div>

<div class="tool-panel" id="statsPanel">
<div class="stats">
<div class="stat"><div class="stat-number" id="totalPlants">0</div><div class="stat-label">🌱 Bitki</div></div>
<div class="stat"><div class="stat-number" id="healthyPlants">0</div><div class="stat-label">💚 Sağlam</div></div>
<div class="stat"><div class="stat-number" id="waterPlants">0</div><div class="stat-label">💧 Su istəyir</div></div>
<div class="stat"><div class="stat-number" id="problemPlants">0</div><div class="stat-label">⚠️ Problemli</div></div>
</div>
</div>

<div class="tool-panel" id="achievePanel"><div id="globalAchieveGrid"></div></div>

<div class="controls">
<input type="text" id="search" placeholder="🔍 Bitkilərində axtar..." oninput="renderPlants()">
<button class="primary" onclick="openAddModal()">➕ Bitki əlavə et</button>
<button class="fertilizer-button" onclick="openFertilizerModal()">🧪 Gübrə</button>
</div>

<div class="smart-bar">
  <div class="smart-title">🧠 Bitki idarəetməsi</div>
  <div class="filters">
    <select id="statusFilter" onchange="renderPlants()">
      <option value="all">Bütün statuslar</option>
      <option value="healthy">💚 Sağlam</option>
      <option value="warning">🟡 Nəzarət lazımdır</option>
      <option value="problem">🔴 Problemli</option>
    </select>
    <select id="careFilter" onchange="renderPlants()">
      <option value="all">Bütün bitkilər</option>
      <option value="water">💧 Su vaxtı çatanlar</option>
      <option value="fertilizer">🧪 Gübrə vaxtı çatanlar</option>
      <option value="attention">⚠️ Diqqət tələb edənlər</option>
    </select>
  </div>
</div>

<div id="plants" class="plants"></div>

<div class="section">
<h2>💾 Məlumatların ehtiyat nüsxəsi</h2>
<p>Bitkilərini və şəkillərini backup edə bilərsən.</p>
<div class="backup">
<button class="export" onclick="exportPlants()">📥 Export</button>
<button class="import" onclick="document.getElementById('fileInput').click()">📤 Import</button>
<button class="danger" onclick="deleteAllPlants()">🗑️ Hamısını sil</button>
</div>
<input type="file" id="fileInput" accept=".json" style="display:none" onchange="importPlants(event)">
</div>
</div>

<footer class="site-footer">
<div class="footer-title">🌿 Samit's Plant OS</div>
<div>Yaradıcısı: <strong>İslamov Samit</strong></div>
<div class="footer-contact">Problem və ya təklif? <a href="https://wa.me/994512307293" target="_blank">💬 WhatsApp ilə əlaqə saxla</a></div>
</footer>

<!-- ADD / EDIT MODAL -->
<div class="modal-overlay" id="plantModal" onclick="handleModalClick(event)">
<div class="modal" onclick="event.stopPropagation()">
<div class="modal-header"><h2 id="modalTitle">🌱 Yeni bitki əlavə et</h2><button class="close-modal-button" onclick="closePlantModal()">×</button></div>
<div class="modal-body">
<input type="hidden" id="editingId">
<div class="form-grid">
<div><label class="form-label">Bitkinin adı</label><input id="plantName" placeholder="Məsələn: Monstera Albo"></div>
<div><label class="form-label">Vəziyyəti</label><select id="plantStatus"><option value="healthy">💚 Sağlam</option><option value="warning">🟡 Nəzarət lazımdır</option><option value="problem">🔴 Problemli</option></select></div>
<div><label class="form-label">Son suvarma</label><input type="date" id="lastWater"></div>
<div><label class="form-label">İşıq</label><select id="light"><option>Parlaq dolayı işıq</option><option>Birbaşa günəş</option><option>Orta işıq</option><option>Aşağı işıq</option></select></div>
<div class="full"><label class="form-label">Qeyd</label><input id="plantNote" placeholder="Məsələn: Yeni yarpaq çıxarır"></div>
<div class="full"><label class="form-label">📷 Bitkinin şəkli</label><div class="photo-upload"><strong>Bitkinin fotosunu seç</strong><br><br><input type="file" id="plantImage" accept="image/*" onchange="previewImage(event)"><br><img id="photoPreview" class="photo-preview"><br><button type="button" class="remove-photo" onclick="removePhoto()">🗑️ Şəkli sil</button></div></div>
</div>
</div>
<div class="modal-footer"><button class="cancel" onclick="closePlantModal()">Ləğv et</button><button class="delete" id="deleteButton" style="display:none" onclick="deleteFromModal()">🗑️ Bitkini sil</button><button class="primary" id="saveButton" onclick="savePlant()">🌱 Bitkini əlavə et</button></div>
</div>
</div>

<!-- FERTILIZER MODAL -->
<div class="modal-overlay" id="fertilizerModal" onclick="handleFertilizerModalClick(event)">
<div class="modal" onclick="event.stopPropagation()">
<div class="modal-header"><h2>🧪 Gübrə kalkulyatoru</h2><button class="close-modal-button" onclick="closeFertilizerModal()">×</button></div>
<div class="modal-body">
<div class="fertilizer-box">
<div class="fertilizer-grid">
<div><label class="form-label">Gübrə növü</label><select id="fertilizerType" onchange="fertilizerTypeChanged()"><option value="npk">NPK gübrəsi</option><option value="other">Digər gübrə</option></select></div>
<div id="npkContainer"><label class="form-label">NPK gübrəsi</label><select id="npkType" onchange="updatePlantDoseHint()"></select></div>
</div>

<div class="tip" id="plantDoseHint">🌿 Bitkini seçdikdə sistem uyğun dozanı göstərəcək.</div>

<div class="custom-dose" id="customDose">
<strong>📏 Öz gübrə dozanı təyin et</strong>
<p>Məsələn: <b>2 L suya 5 g</b></p>
<div class="fertilizer-grid">
<div><label class="form-label">Referens su (L)</label><input type="number" id="customWater" placeholder="2" min="0.01" step="0.1"></div>
<div><label class="form-label">Gübrə (g)</label><input type="number" id="customFertilizer" placeholder="5" min="0.01" step="0.1"></div>
</div>
</div>

<br>
<label class="form-label">🌿 Bitki</label>
<select id="fertilizerPlant" onchange="updatePlantDoseHint()">
<option value="">Bitki seç — doza tövsiyəsi görünsün</option>
</select>

<br><br>
<label class="form-label">💧 İstifadə edəcəyin su (L)</label>
<input type="number" id="targetWater" placeholder="Məsələn: 4" min="0.01" step="0.1">
<br><br>
<button class="primary" onclick="calculateFertilizer()">🧮 Hesabla</button>
<div id="fertilizerResult" class="fertilizer-result"></div>
</div>
</div>
<div class="modal-footer"><button class="cancel" onclick="closeFertilizerModal()">Bağla</button></div>
</div>
</div>

<!-- PLANT PROFILE MODAL -->
<div class="modal-overlay" id="profileModal" onclick="profileOutside(event)">
<div class="modal" onclick="event.stopPropagation()">
<div class="modal-header"><h2 id="profileTitle">🌿 Bitki profili</h2><button class="close-modal-button" onclick="closeProfile()">×</button></div>
<div class="modal-body" id="profileBody"></div>
<div class="modal-footer"><button class="cancel" onclick="closeProfile()">Bağla</button></div>
</div></div>

<!-- PROBLEM MODAL -->
<div class="modal-overlay" id="problemModal" onclick="problemOutside(event)">
<div class="modal" onclick="event.stopPropagation()">
<div class="modal-header"><h2 id="problemModalTitle">🐛 Problem və müalicə</h2><button class="close-modal-button" onclick="closeProblem()">×</button></div>
<div class="modal-body">
<input type="hidden" id="problemPlantId">
<input type="hidden" id="problemEditIndex">
<label class="form-label">Problem</label>
<select id="problemType">
<option>🐜 Trips</option><option>🪰 Fungus gnat</option><option>🐛 Mealybug</option><option>🍂 Yarpaq saralması</option><option>🔥 Yarpaq yanığı</option><option>💧 Həddindən artıq suvarma</option><option>☀️ Günəş yanığı</option><option>🦠 Göbələk</option><option>✏️ Digər</option>
</select><br><br>
<label class="form-label">Müalicə / qeyd</label>
<input id="problemTreatment" placeholder="Məsələn: zərərverici üçün müalicə tətbiq edildi">
<br><br>
<label><input type="checkbox" id="problemResolved"> Problem artıq həll olunub</label>
</div>
<div class="modal-footer"><button class="cancel" onclick="closeProblem()">Ləğv et</button><button class="primary" onclick="saveProblem()">💾 Yadda saxla</button></div>
</div></div>

<!-- IMAGE VIEWER -->
<div class="image-modal" id="imageModal" onclick="closeImage()"><span class="close-image">×</span><img id="modalImage" onclick="event.stopPropagation()"></div>

<script>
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

let plants=[];
let currentImage=null;

const fertilizerProfiles={
"20-20-20":{
label:"NPK 20-20-20",
grams:5,
water:2,
plantDoses:{
"Monstera":4,
"Monstera Albo":4,
"Monstera Adansonii":4,
"Alocasia Polly":3,
"Alocasia":3,
"Syngonium":4,
"Golden Pothos":4,
"Silver Pothos":4,
"Philodendron":4,
"Anthurium":3,
"Begonia":3,
"Clivia":2.5,
"Sansevieria":2,
"Spathiphyllum":3,
"Geranium":3,
"Croton":3
}},
"15-15-15":{
label:"NPK 15-15-15",grams:5,water:2,plantDoses:{}
},
"10-10-10":{
label:"NPK 10-10-10",grams:5,water:2,plantDoses:{}
},
"15-21-25":{
label:"NPK 15-21-25",grams:5,water:2,plantDoses:{}
}};

async function savePlants(){
 try{
  const batch=db.batch();
  plants.forEach(p=>{batch.set(db.collection("plants").doc(String(p.id)),p)});
  await batch.commit();
 }catch(e){console.error("Firestore save error:",e);alert("⚠️ Yadda saxlamaq alınmadı. İnternet bağlantısını yoxla.")}
}
async function deleteFirestoreDoc(id){
 try{await db.collection("plants").doc(String(id)).delete()}
 catch(e){console.error("Firestore delete error:",e)}
}

function openAddModal(){clearForm();document.getElementById("modalTitle").textContent="🌱 Yeni bitki əlavə et";document.getElementById("saveButton").textContent="🌱 Bitkini əlavə et";document.getElementById("deleteButton").style.display="none";document.getElementById("plantModal").classList.add("active")}
function deleteFromModal(){const id=Number(document.getElementById("editingId").value);if(!id)return;closePlantModal();deletePlant(id)}
function closePlantModal(){document.getElementById("plantModal").classList.remove("active");clearForm()}
function handleModalClick(e){if(e.target.id==="plantModal")closePlantModal()}

document.addEventListener("keydown",e=>{if(e.key==="Escape"){closePlantModal();closeFertilizerModal();closeImage()}});

function compressImage(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=e=>{const img=new Image();img.onload=()=>{const max=900;let w=img.width,h=img.height;if(w>h&&w>max){h=h*max/w;w=max}else if(h>=w&&h>max){w=w*max/h;h=max}const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);resolve(c.toDataURL("image/jpeg",.75))};img.onerror=reject;img.src=e.target.result};reader.onerror=reject;reader.readAsDataURL(file)})}
async function previewImage(e){const f=e.target.files[0];if(!f)return;try{currentImage=await compressImage(f);const p=document.getElementById("photoPreview");p.src=currentImage;p.style.display="inline-block"}catch{alert("Şəkli oxumaq mümkün olmadı.")}}
function removePhoto(){currentImage=null;document.getElementById("photoPreview").src="";document.getElementById("photoPreview").style.display="none";document.getElementById("plantImage").value=""}

function clearForm(){document.getElementById("editingId").value="";document.getElementById("plantName").value="";document.getElementById("plantStatus").value="healthy";document.getElementById("lastWater").value="";document.getElementById("light").value="Parlaq dolayı işıq";document.getElementById("plantNote").value="";document.getElementById("plantImage").value="";currentImage=null;document.getElementById("photoPreview").src="";document.getElementById("photoPreview").style.display="none"}

function savePlant(){
const name=document.getElementById("plantName").value.trim();
if(!name){alert("Bitkinin adını yaz.");return}
const data={name,status:document.getElementById("plantStatus").value,lastWater:document.getElementById("lastWater").value,light:document.getElementById("light").value,note:document.getElementById("plantNote").value.trim(),image:currentImage};
const id=document.getElementById("editingId").value;
if(id){const p=plants.find(x=>x.id==Number(id));if(p)Object.assign(p,data)}else plants.push({id:Date.now(),...data});
savePlants();renderPlants();closePlantModal();
}

function editPlant(id){
const p=plants.find(x=>x.id===id);if(!p)return;
document.getElementById("editingId").value=p.id;document.getElementById("plantName").value=p.name;document.getElementById("plantStatus").value=p.status;document.getElementById("lastWater").value=p.lastWater||"";document.getElementById("light").value=p.light;document.getElementById("plantNote").value=p.note||"";currentImage=p.image||null;
const prev=document.getElementById("photoPreview");if(p.image){prev.src=p.image;prev.style.display="inline-block"}else{prev.src="";prev.style.display="none"}
document.getElementById("modalTitle").textContent="✏️ Bitkini redaktə et";document.getElementById("saveButton").textContent="💾 Dəyişiklikləri yadda saxla";document.getElementById("deleteButton").style.display="inline-block";document.getElementById("plantModal").classList.add("active")
}

function waterPlant(id){const p=plants.find(x=>x.id===id);if(!p)return;p.lastWater=new Date().toISOString().split("T")[0];savePlants();renderPlants()}
function deletePlant(id){const p=plants.find(x=>x.id===id);if(!p)return;if(!confirm(`"${p.name}" silinsin?`))return;plants=plants.filter(x=>x.id!==id);savePlants();renderPlants()}

function renderPlants(){
const c=document.getElementById("plants"),q=document.getElementById("search").value.toLowerCase(),filtered=plants.filter(p=>p.name.toLowerCase().includes(q));c.innerHTML="";
if(!filtered.length){c.innerHTML='<div class="empty">🌱 Hələ bitki yoxdur.<br><br>Yuxarıdakı <strong>+ Bitki əlavə et</strong> düyməsindən ilk bitkini əlavə et.</div>';updateStats();return}
filtered.forEach(p=>{
let st=p.status==="healthy"?["💚 Sağlam","green"]:p.status==="warning"?["🟡 Nəzarət lazımdır","yellow"]:["🔴 Problemli","red"];
let wt="Tarix qeyd edilməyib";
if(p.lastWater){const d=Math.floor((new Date()-new Date(p.lastWater))/(86400000));wt=d===0?"Bu gün sulanıb 💧":d===1?"Dünən sulanıb 💧":d+" gün əvvəl sulanıb 💧"}
const photo=p.image?`<img class="plant-photo" src="${p.image}" onclick="openImageById(${p.id})">`:'<div class="no-photo">🌿</div>';
c.innerHTML+=`<div class="plant">${photo}<div class="plant-content"><h3>${escapeHTML(p.name)}</h3><div class="status ${st[1]}">${st[0]}</div><div class="info">💧 ${wt}<br>☀️ ${escapeHTML(p.light)}<br>📝 ${escapeHTML(p.note||"Qeyd yoxdur")}</div><div class="actions"><button class="water" onclick="waterPlant(${p.id})">💧 Suladım</button><button class="edit" onclick="editPlant(${p.id})">✏️</button><button class="delete" onclick="deletePlant(${p.id})">🗑️</button></div></div></div>`
});updateStats();
}

function updateStats(){
document.getElementById("totalPlants").textContent=plants.length;
document.getElementById("healthyPlants").textContent=plants.filter(p=>p.status==="healthy").length;
document.getElementById("problemPlants").textContent=plants.filter(p=>p.status==="problem").length;
let n=0;plants.forEach(p=>{if(!p.lastWater||Math.floor((new Date()-new Date(p.lastWater))/86400000)>=7)n++});document.getElementById("waterPlants").textContent=n;
}

function openFertilizerModal(){populateFertilizerPlants();document.getElementById("fertilizerModal").classList.add("active");fertilizerTypeChanged()}
function closeFertilizerModal(){document.getElementById("fertilizerModal").classList.remove("active")}
function handleFertilizerModalClick(e){if(e.target.id==="fertilizerModal")closeFertilizerModal()}

function populateFertilizerPlants(){
const s=document.getElementById("fertilizerPlant");const old=s.value;
s.innerHTML='<option value="">Bitki seç — doza tövsiyəsi görünsün</option>';
plants.forEach(p=>{s.innerHTML+=`<option value="${escapeHTML(p.name)}">${escapeHTML(p.name)}</option>`});
if([...s.options].some(o=>o.value===old))s.value=old;
updatePlantDoseHint();
}

function fertilizerTypeChanged(){
const type=document.getElementById("fertilizerType").value;
document.getElementById("npkContainer").style.display="block";
document.getElementById("customDose").style.display=type==="other"?"block":"none";
document.getElementById("fertilizerResult").style.display="none";
updatePlantDoseHint();
}

function selectedProfile(){return fertilizerProfiles[document.getElementById("npkType").value]}

function updatePlantDoseHint(){
const hint=document.getElementById("plantDoseHint"),type=document.getElementById("fertilizerType").value,plant=document.getElementById("fertilizerPlant").value;
if(type==="other"){hint.textContent="💡 Digər gübrədə dozanı özün daxil et.";return}
const profile=selectedProfile();
if(!plant){hint.textContent="🌿 Bitkini seçdikdə sistem uyğun dozanı göstərəcək.";return}
const key=Object.keys(profile.plantDoses).find(k=>plant.toLowerCase()===k.toLowerCase());
if(key){const g=profile.plantDoses[key];hint.textContent=`🌿 ${profile.label}: ${plant} üçün tövsiyə olunan nümunə doza ${g} g / 2 L.`}
else hint.textContent=`🌿 ${plant}: ayrıca bitki profili yoxdur. Sistem seçilmiş NPK-nın standart ${profile.grams} g / ${profile.water} L dozasını hesablayacaq.`;
}

function calculateFertilizer(){
const type=document.getElementById("fertilizerType").value,target=parseFloat(document.getElementById("targetWater").value),result=document.getElementById("fertilizerResult");
if(!target||target<=0){result.style.display="block";result.innerHTML="⚠️ Su miqdarını düzgün daxil et.";return}
let refWater,grams;
if(type==="npk"){
const profile=selectedProfile();refWater=profile.water;grams=profile.grams;
const plant=document.getElementById("fertilizerPlant").value;
if(plant){const key=Object.keys(profile.plantDoses).find(k=>plant.toLowerCase()===k.toLowerCase());if(key)grams=profile.plantDoses[key]}
}else{
refWater=parseFloat(document.getElementById("customWater").value);grams=parseFloat(document.getElementById("customFertilizer").value);
if(!refWater||!grams||refWater<=0||grams<=0){result.style.display="block";result.innerHTML="⚠️ Referens su və gübrə miqdarını düzgün daxil et.";return}
}
const required=target/refWater*grams;
result.style.display="block";
result.innerHTML=`🌱 Bu su üçün əlavə etməlisən:<span class="result-number">${formatNumber(required)} q</span>gübrə<br><small>${target} L su → ${formatNumber(required)} g gübrə</small>`;
}
function formatNumber(n){return n.toFixed(2).replace(/0+$/,"").replace(/\.$/,"")}
function openImageById(id){const p=plants.find(x=>x.id===id);if(!p||!p.image)return;document.getElementById("modalImage").src=p.image;document.getElementById("imageModal").style.display="flex"}
function closeImage(){document.getElementById("imageModal").style.display="none";document.getElementById("modalImage").src=""}

function exportPlants(){
if(!plants.length){alert("Export etmək üçün bitki yoxdur.");return}
const blob=new Blob([JSON.stringify(plants,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`samits-plant-backup-${new Date().toISOString().split("T")[0]}.json`;a.click();URL.revokeObjectURL(url)
}
function importPlants(e){
const file=e.target.files[0];if(!file)return;const r=new FileReader();
r.onload=async x=>{try{const imported=JSON.parse(x.target.result);if(!Array.isArray(imported))throw new Error();const replace=confirm("Backup mövcud bitkiləri ƏVƏZ ETSİN?\n\nOK = Əvəz et\nCancel = Mövcud bitkilərə əlavə et");let oldIds=[];if(replace){oldIds=plants.map(p=>p.id);plants=imported}else imported.forEach(p=>{if(plants.some(x=>x.id===p.id))p.id=Date.now()+Math.random();plants.push(p)});await Promise.all(oldIds.map(id=>deleteFirestoreDoc(id)));await savePlants();renderPlants();alert("✅ Backup uğurla yükləndi!")}catch(err){console.error(err);alert("❌ Backup faylı düzgün deyil.")}e.target.value=""};r.readAsText(file)
}
function deleteAllPlants(){
 if(!plants.length){alert("Silmək üçün bitki yoxdur.");return}
 if(prompt("BÜTÜN BİTKİLƏRİ SİLMƏK ÜÇÜN 'SIL' yaz:")!=="SIL")return;
 const ids=plants.map(p=>p.id);
 plants=[];
 renderPlants();
 Promise.all(ids.map(id=>deleteFirestoreDoc(id))).then(()=>alert("Bütün bitkilər silindi.")).catch(e=>{console.error(e);alert("⚠️ Bəzi bitkilər silinmədi. Yenidən cəhd et.")});
}
function escapeHTML(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}

document.getElementById("npkType").innerHTML=Object.entries(fertilizerProfiles).map(([k,v])=>`<option value="${k}">${v.label} — ${v.grams} g / ${v.water} L</option>`).join("");
renderPlants();

/* ===== ENHANCED PLANT MANAGEMENT V3 ===== */
const originalSavePlants=savePlants;
function todayISO(){return new Date().toISOString().split("T")[0]}
function daysSince(date){return date?Math.floor((new Date()-new Date(date))/(86400000)):999}
function plantWaterDue(p){return !p.lastWater||daysSince(p.lastWater)>=7}
function plantFertilizerDue(p){return !p.lastFertilizer||daysSince(p.lastFertilizer)>=30}
function plantNeedsAttention(p){return p.status==="problem"||p.status==="warning"||plantWaterDue(p)||plantFertilizerDue(p)||((p.problems||[]).some(x=>!x.resolved))}
function logEvent(p,type,text){p.history=p.history||[];p.history.unshift({date:new Date().toISOString(),type,text})}

function enhancedWaterPlant(id){
 const p=plants.find(x=>x.id===id); if(!p)return;
 p.lastWater=todayISO(); logEvent(p,"water","💧 Suvarıldı");
 savePlants(); renderPlants();
}
waterPlant=enhancedWaterPlant;

function openFertilizerModalEnhanced(){
 populateFertilizerPlants();
 document.getElementById("fertilizerModal").classList.add("active");
 fertilizerTypeChanged();
}
openFertilizerModal=openFertilizerModalEnhanced;

function enhancedCalculateFertilizer(){
 const type=document.getElementById("fertilizerType").value;
 const target=parseFloat(document.getElementById("targetWater").value);
 const result=document.getElementById("fertilizerResult");
 if(!target||target<=0){result.style.display="block";result.innerHTML="⚠️ Su miqdarını düzgün daxil et.";return}
 let refWater,grams,profileName="";
 if(type==="npk"){
   const profile=selectedProfile(); refWater=profile.water; grams=profile.grams; profileName=profile.label;
   const plant=document.getElementById("fertilizerPlant").value;
   if(plant){
     const key=Object.keys(profile.plantDoses).find(k=>plant.toLowerCase()===k.toLowerCase());
     if(key)grams=profile.plantDoses[key];
   }
 } else {
   refWater=parseFloat(document.getElementById("customWater").value);
   grams=parseFloat(document.getElementById("customFertilizer").value);
   if(!refWater||!grams||refWater<=0||grams<=0){result.style.display="block";result.innerHTML="⚠️ Referens su və gübrə miqdarını düzgün daxil et.";return}
   profileName="Xüsusi doza";
 }
 const required=target/refWater*grams;
 result.style.display="block";
 const plantId=plants.find(p=>p.name===document.getElementById("fertilizerPlant").value)?.id;
 result.innerHTML=`🌱 Bu su üçün əlavə etməlisən:<span class="result-number">${formatNumber(required)} q</span>gübrə<br><small>${target} L su → ${formatNumber(required)} g gübrə</small>
 ${plantId?`<br><br><button class="primary" onclick="logFertilizer(${plantId},'${profileName.replace(/'/g,"\\'")}',${required},${target})">🧪 Gübrələdim və tarixçəyə əlavə et</button>`:""}`;
}
calculateFertilizer=enhancedCalculateFertilizer;

function logFertilizer(id,name,grams,water){
 const p=plants.find(x=>x.id===id);if(!p)return;
 p.lastFertilizer=todayISO();p.fertilizerLog=p.fertilizerLog||[];
 p.fertilizerLog.unshift({date:todayISO(),name,grams,water});
 logEvent(p,"fertilizer",`🧪 ${name}: ${formatNumber(grams)} g / ${water} L`);
 savePlants();renderPlants();closeFertilizerModal();alert("✅ Gübrələmə tarixçəyə əlavə edildi.");
}

function openProfile(id){
 const p=plants.find(x=>x.id===id);if(!p)return;
 const photo=p.image?`<img src="${p.image}">`:`<div class="profile-placeholder">🌿</div>`;
 const hist=(p.history||[]).slice(0,20).map(h=>`<div class="history-item"><b>${new Date(h.date).toLocaleDateString("az-AZ")}</b> — ${escapeHTML(h.text)}</div>`).join("")||"<div class='history-item'>Hələ tarixçə yoxdur.</div>";
 const probs=(p.problems||[]).map((x,i)=>`<div class="problem-item ${x.resolved?'resolved':''}"><b>${escapeHTML(x.type)}</b><br>${escapeHTML(x.treatment||"Müalicə qeydi yoxdur")}<br><small>${new Date(x.date).toLocaleDateString("az-AZ")} ${x.resolved?"— ✅ Həll olunub":"— 🔴 Aktiv"}</small><br><button class="edit" style="margin-top:8px;padding:6px 12px;font-size:12px" onclick="openProblem(${p.id},${i})">✏️ Redaktə et</button></div>`).join("")||"<div class='history-item'>Problem qeydə alınmayıb.</div>";
 document.getElementById("profileTitle").textContent="🌿 "+p.name;
 document.getElementById("profileBody").innerHTML=`
 <div class="profile-top">${photo}<div class="profile-meta"><h2>${escapeHTML(p.name)}</h2><div class="status ${p.status==="healthy"?"green":p.status==="warning"?"yellow":"red"}">${p.status==="healthy"?"💚 Sağlam":p.status==="warning"?"🟡 Nəzarət lazımdır":"🔴 Problemli"}</div><button class="primary" onclick="openProblem(${p.id})">🐛 Problem əlavə et</button></div></div>
 <div class="profile-grid">
 <div class="profile-item">💧 Son suvarma<br><b>${p.lastWater||"Qeyd yoxdur"}</b></div>
 <div class="profile-item">🧪 Son gübrə<br><b>${p.lastFertilizer||"Qeyd yoxdur"}</b></div>
 <div class="profile-item">☀️ İşıq<br><b>${escapeHTML(p.light)}</b></div>
 <div class="profile-item">📝 Qeyd<br><b>${escapeHTML(p.note||"Qeyd yoxdur")}</b></div>
 </div>
 <div class="history"><h3>📜 Qulluq tarixçəsi</h3>${hist}</div>
 <div class="history"><h3>🐛 Problemlər və müalicə</h3>${probs}</div>`;
 document.getElementById("profileModal").classList.add("active");
}
function closeProfile(){document.getElementById("profileModal").classList.remove("active")}
function profileOutside(e){if(e.target.id==="profileModal")closeProfile()}

function openProblem(id,editIndex){
 document.getElementById("problemPlantId").value=id;
 const p=plants.find(x=>x.id===id);
 const hasIndex=editIndex!==undefined&&editIndex!==null&&p&&p.problems&&p.problems[editIndex];
 document.getElementById("problemEditIndex").value=hasIndex?editIndex:"";
 if(hasIndex){
   const pr=p.problems[editIndex];
   document.getElementById("problemType").value=pr.type;
   document.getElementById("problemTreatment").value=pr.treatment||"";
   document.getElementById("problemResolved").checked=!!pr.resolved;
   document.getElementById("problemModalTitle").textContent="✏️ Problemi redaktə et";
 }else{
   document.getElementById("problemTreatment").value="";
   document.getElementById("problemResolved").checked=false;
   document.getElementById("problemModalTitle").textContent="🐛 Problem və müalicə";
 }
 document.getElementById("problemModal").classList.add("active");
}
function closeProblem(){document.getElementById("problemModal").classList.remove("active")}
function problemOutside(e){if(e.target.id==="problemModal")closeProblem()}
function saveProblem(){
 const id=Number(document.getElementById("problemPlantId").value),p=plants.find(x=>x.id===id);if(!p)return;
 p.problems=p.problems||[];
 const type=document.getElementById("problemType").value,treatment=document.getElementById("problemTreatment").value.trim(),resolved=document.getElementById("problemResolved").checked;
 const editIndexRaw=document.getElementById("problemEditIndex").value;
 if(editIndexRaw!==""&&p.problems[Number(editIndexRaw)]){
   const idx=Number(editIndexRaw);
   p.problems[idx]={...p.problems[idx],type,treatment,resolved};
   logEvent(p,"problem",`✏️ ${type} — redaktə edildi${resolved?" (həll olundu)":""}`);
 }else{
   p.problems.unshift({date:new Date().toISOString(),type,treatment,resolved});
   logEvent(p,"problem",`${type} — ${treatment||"problem qeydə alındı"}`);
 }
 p.status=p.problems.some(x=>!x.resolved)?"problem":(p.status==="problem"?"healthy":p.status);
 savePlants();renderPlants();closeProblem();openProfile(id);
}

function achievementHTML(p){
 const a=[
 ["🌱","İlk bitki",plants.length>=1],
 ["🌿","5 bitki",plants.length>=5],
 ["🌳","10 bitki",plants.length>=10],
 ["💧","İlk suvarma",(p.history||[]).some(h=>h.type==="water")],
 ["🧪","İlk gübrələmə",(p.history||[]).some(h=>h.type==="fertilizer")],
 ["📜","5 qulluq qeydi",(p.history||[]).length>=5],
 ["📷","Foto əlavə edildi",!!p.image],
 ["🐛","Problemi həll etdi",(p.problems||[]).some(x=>x.resolved)]
 ];
 return `<div class="achievement-grid">${a.map(x=>`<div class="achievement ${x[2]?"unlocked":""}">${x[0]}<b>${x[1]}</b>${x[2]?"🏆":"🔒"}</div>`).join("")}</div>`;
}

function renderCareAlerts(){
 const box=document.getElementById("careAlerts"),alerts=[];
 plants.forEach(p=>{
   if(plantWaterDue(p))alerts.push(`<div class="care-alert"><strong>💧 ${escapeHTML(p.name)} — suvarma vaxtıdır</strong>${p.lastWater?`${daysSince(p.lastWater)} gündür suvarılmayıb.`:"Suvarma tarixi qeyd edilməyib."} <button class="water" onclick="waterPlant(${p.id})">İndi suladım</button></div>`);
   if(plantFertilizerDue(p))alerts.push(`<div class="care-alert"><strong>🧪 ${escapeHTML(p.name)} — gübrələmə yoxlanmalıdır</strong>${p.lastFertilizer?`${daysSince(p.lastFertilizer)} gündür gübrələnməyib.`:"Gübrələmə tarixi qeyd edilməyib."}</div>`);
   if((p.problems||[]).some(x=>!x.resolved))alerts.push(`<div class="care-alert"><strong>🐛 ${escapeHTML(p.name)} — aktiv problem var</strong>Profilə daxil olub müalicə tarixçəsinə bax.</div>`);
 });
 const badge=document.getElementById("notifBadge");
 if(badge){if(alerts.length){badge.style.display="inline-block";badge.textContent=alerts.length>9?"9+":alerts.length}else{badge.style.display="none"}}
 box.innerHTML=alerts.length?alerts.slice(0,8).join(""):`<div class="care-alert" style="border-left-color:#2d7545">💚 Hazırda təcili qulluq xəbərdarlığı yoxdur.</div>`;
}

const baseRenderPlants=renderPlants;
renderPlants=function(){
 const c=document.getElementById("plants"),q=document.getElementById("search").value.toLowerCase();
 const sf=document.getElementById("statusFilter")?.value||"all",cf=document.getElementById("careFilter")?.value||"all";
 let filtered=plants.filter(p=>p.name.toLowerCase().includes(q));
 if(sf!=="all")filtered=filtered.filter(p=>p.status===sf);
 if(cf==="water")filtered=filtered.filter(plantWaterDue);
 if(cf==="fertilizer")filtered=filtered.filter(plantFertilizerDue);
 if(cf==="attention")filtered=filtered.filter(plantNeedsAttention);
 c.innerHTML="";
 if(!filtered.length)c.innerHTML='<div class="empty">🌱 Bu filtrə uyğun bitki tapılmadı.</div>';
 filtered.forEach(p=>{
   let st=p.status==="healthy"?["💚 Sağlam","green"]:p.status==="warning"?["🟡 Nəzarət lazımdır","yellow"]:["🔴 Problemli","red"];
   let wt=p.lastWater?(daysSince(p.lastWater)===0?"Bu gün sulanıb 💧":daysSince(p.lastWater)===1?"Dünən sulanıb 💧":daysSince(p.lastWater)+" gün əvvəl sulanıb 💧"):"Tarix qeyd edilməyib";
   const photo=p.image?`<img class="plant-photo" src="${p.image}" onclick="openImageById(${p.id})">`:'<div class="no-photo">🌿</div>';
   c.innerHTML+=`<div class="plant">${photo}<div class="plant-content"><h3>${escapeHTML(p.name)}</h3><div class="status ${st[1]}">${st[0]}</div><div class="info">💧 ${wt}<br>🧪 ${p.lastFertilizer?daysSince(p.lastFertilizer)+" gün əvvəl":"Qeyd yoxdur"}<br>☀️ ${escapeHTML(p.light)}<br>📝 ${escapeHTML(p.note||"Qeyd yoxdur")}</div><div class="actions"><button class="water" onclick="waterPlant(${p.id})">💧 Suladım</button><button class="quick-fert" onclick="quickFertilize(${p.id})">🧪 Gübrə verildi</button></div><div class="actions-secondary"><button class="edit" onclick="editPlant(${p.id})">✏️ Redaktə et</button><button class="primary" onclick="openProfile(${p.id})">👤 Profil</button></div></div></div>`;
 });
 updateStats();renderCareAlerts();renderGlobalAchievements();
}
function quickFertilize(id){
 const p=plants.find(x=>x.id===id);if(!p)return;
 p.lastFertilizer=todayISO();p.fertilizerLog=p.fertilizerLog||[];
 p.fertilizerLog.unshift({date:todayISO(),name:"Sürətli qeyd",grams:null,water:null});
 logEvent(p,"fertilizer","🧪 Gübrə verildi (sürətli qeyd)");
 savePlants();renderPlants();
}
function togglePanel(name){
 const panels={notif:"notifPanel",stats:"statsPanel",achieve:"achievePanel"};
 const btns={notif:"notifBtn",stats:"statsBtn",achieve:"achieveBtn"};
 const target=document.getElementById(panels[name]);
 const willOpen=!target.classList.contains("active");
 Object.keys(panels).forEach(k=>{
   document.getElementById(panels[k]).classList.remove("active");
   document.getElementById(btns[k]).classList.remove("on");
 });
 if(willOpen){target.classList.add("active");document.getElementById(btns[name]).classList.add("on")}
}
function globalAchievements(){
 const allHistory=plants.flatMap(p=>p.history||[]);
 const a=[
 ["🌱","İlk bitki",plants.length>=1],
 ["🌿","5 bitki",plants.length>=5],
 ["🌳","10 bitki",plants.length>=10],
 ["💧","İlk suvarma",allHistory.some(h=>h.type==="water")],
 ["🧪","İlk gübrələmə",allHistory.some(h=>h.type==="fertilizer")],
 ["📜","5 qulluq qeydi",allHistory.length>=5],
 ["📷","Foto əlavə edildi",plants.some(p=>!!p.image)],
 ["🐛","Problemi həll etdi",plants.some(p=>(p.problems||[]).some(x=>x.resolved))]
 ];
 return `<div class="achievement-grid">${a.map(x=>`<div class="achievement ${x[2]?"unlocked":""}">${x[0]}<b>${x[1]}</b>${x[2]?"🏆":"🔒"}</div>`).join("")}</div>`;
}
function renderGlobalAchievements(){const el=document.getElementById("globalAchieveGrid");if(el)el.innerHTML=globalAchievements()}
renderPlants();

const oldSavePlant=savePlant;
savePlant=function(){
 const before=document.getElementById("editingId").value;
 oldSavePlant();
 if(!before){const p=plants[plants.length-1];if(p){p.history=p.history||[];logEvent(p,"created","🌱 Bitki əlavə edildi");savePlants()}}
 renderPlants();
}

const oldDeletePlant=deletePlant;
deletePlant=function(id){oldDeletePlant(id);deleteFirestoreDoc(id);renderPlants()};

(function initPlants(){
 const c=document.getElementById("plants");
 c.innerHTML='<div class="empty">🌿 Yüklənir...</div>';
 db.collection("plants").onSnapshot(snapshot=>{
  plants=snapshot.docs.map(doc=>doc.data());
  renderPlants();
 },err=>{
  console.error("Firestore listen error:",err);
  alert("⚠️ Bitkilər yüklənmədi. İnternet bağlantısını yoxla.");
 });
})();
</script>
</body>
</html>
