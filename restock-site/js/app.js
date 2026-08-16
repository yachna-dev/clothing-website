/* ============ NAV (shared sidebar / drawer / topbar / tabbar) ============ */
let receiptSeq = 1;
let receiptTimer = null;
let chartRegistry = {};

function buildNav(){
  const current = document.body.dataset.page;
  const navHtml = PAGES.map(p=>`
    <a class="nav-item ${p.id===current?'active':''}" href="${p.href}">
      ${ICONS[p.icon]}<span>${p.label}</span>
    </a>`).join('');
  const navDesktop = document.getElementById('navDesktop');
  const navMobile = document.getElementById('navMobile');
  if(navDesktop) navDesktop.innerHTML = navHtml;
  if(navMobile) navMobile.innerHTML = navHtml;

  const tabbar = document.getElementById('tabbar');
  if(tabbar){
    tabbar.innerHTML = PAGES.filter(p=>p.primary).map(p=>`
      <a class="t-item ${p.id===current?'active':''}" href="${p.href}">
        ${ICONS[p.icon]}<span>${p.label}</span>
      </a>`).join('');
  }
}
function toggleDrawer(open){
  const d = document.getElementById('drawer');
  if(d) d.classList.toggle('open', open);
}

/* ============ STOCK HELPERS ============ */
function stockPct(p){ return Math.min(100, Math.round((p.stock / (p.threshold*2.5)) * 100)); }
function stockColor(p){
  if(p.stock <= p.threshold*0.5) return 'var(--red)';
  if(p.stock <= p.threshold) return 'var(--amber)';
  return 'var(--green)';
}
function stockTag(p){
  if(p.stock <= p.threshold*0.5) return `<span class="tag red"><span class="dot"></span>Critical</span>`;
  if(p.stock <= p.threshold) return `<span class="tag amber"><span class="dot"></span>Reorder soon</span>`;
  return `<span class="tag green"><span class="dot"></span>Healthy</span>`;
}
function supplierName(id){ return SUPPLIERS.find(s=>s.id===id).name; }

/* ============ RECEIPT TICKER (signature element) ============ */
function pushReceiptLine(containerId, item, amt){
  const el = document.getElementById(containerId);
  if(!el) return;
  const t = new Date();
  const time = t.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  const line = document.createElement('div');
  line.className='rline';
  line.innerHTML = `<span class="it">#${String(1000+receiptSeq).slice(-3)} ${item}</span><span class="meta">${time}</span><span class="amt">₹${amt}</span>`;
  el.appendChild(line);
  const strip = el.parentElement;
  strip.scrollTop = strip.scrollHeight;
  while(el.children.length > 40) el.removeChild(el.firstChild);
  receiptSeq++;
}
function seedReceipt(containerId, n){
  for(let i=0;i<n;i++){
    const p = PRODUCTS[Math.floor(Math.random()*PRODUCTS.length)];
    pushReceiptLine(containerId, p.name, p.unitCost + Math.floor(Math.random()*20));
  }
}
function startReceiptTicker(containerId){
  if(receiptTimer) clearInterval(receiptTimer);
  receiptTimer = setInterval(()=>{
    if(!document.getElementById(containerId)) return;
    const p = PRODUCTS[Math.floor(Math.random()*PRODUCTS.length)];
    pushReceiptLine(containerId, p.name, p.unitCost + Math.floor(Math.random()*20));
  }, 2600);
}

/* ============ CHART HELPERS ============ */
function setupChartDefaults(){
  Chart.defaults.color = '#98a1b0';
  Chart.defaults.font.family = "'JetBrains Mono', monospace";
  Chart.defaults.font.size = 11;
}
const gridColor = 'rgba(255,255,255,0.06)';
function mkLine(ctx,labels,datasets){
  return new Chart(ctx,{type:'line',data:{labels,datasets},options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:false}},
    scales:{x:{grid:{color:gridColor}},y:{grid:{color:gridColor},beginAtZero:true}},
    elements:{point:{radius:0},line:{tension:0.4}}
  }});
}
function mkBar(ctx,labels,data,color){
  return new Chart(ctx,{type:'bar',data:{labels,datasets:[{data,backgroundColor:color,borderRadius:6,maxBarThickness:28}]},options:{
    responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
    scales:{x:{grid:{display:false}},y:{grid:{color:gridColor},beginAtZero:true}}
  }});
}
function mkDoughnut(ctx,labels,data,colors){
  return new Chart(ctx,{type:'doughnut',data:{labels,datasets:[{data,backgroundColor:colors,borderWidth:0}]},options:{
    responsive:true,maintainAspectRatio:false,cutout:'68%',
    plugins:{legend:{position:'bottom',labels:{boxWidth:9,padding:12,font:{size:10.5}}}}
  }});
}
const DAYS7 = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function seeded(seedBase, n, min, max){
  let out=[]; let s=seedBase;
  for(let i=0;i<n;i++){ s=(s*9301+49297)%233280; const r=s/233280; out.push(Math.round(min+r*(max-min))); }
  return out;
}

/* ============ HOME PAGE ============ */
function paintHomeCharts(){
  const top = [...PRODUCTS].sort((a,b)=>b.weeklyVel-a.weeklyVel).slice(0,6);
  chartRegistry.homeTop = mkBar(document.getElementById('homeTopChart'), top.map(p=>p.name.split(' ')[0]), top.map(p=>p.weeklyVel), '#35d28a');
  const lc = PRODUCTS.filter(p=>p.stock<=p.threshold*0.5).length;
  const wc = PRODUCTS.filter(p=>p.stock>p.threshold*0.5 && p.stock<=p.threshold).length;
  const hc = PRODUCTS.length - lc - wc;
  chartRegistry.homeHealth = mkDoughnut(document.getElementById('homeHealthChart'), ['Healthy','Reorder soon','Critical'], [hc,wc,lc], ['#35d28a','#f5a93f','#ff6b6b']);
}

/* ============ DASHBOARD PAGE ============ */
function updateDashKPIs(){
  const lowCount = PRODUCTS.filter(p=>p.stock<=p.threshold).length;
  const critCount = PRODUCTS.filter(p=>p.stock<=p.threshold*0.5).length;
  const pendingOrders = ORDER_LOG.filter(o=>o.status!=='confirmed').length;
  const kl = document.getElementById('kpiLow'); if(kl) kl.textContent = lowCount;
  const kc = document.getElementById('kpiCrit'); if(kc) kc.textContent = critCount;
  const kp = document.getElementById('kpiPending'); if(kp) kp.textContent = pendingOrders;
}
function feedItemHtml(o){
  const iconBg = o.type==='critical' ? 'var(--red-dim)' : 'var(--amber-dim)';
  const iconCol = o.type==='critical' ? 'var(--red)' : 'var(--amber)';
  return `<div class="feed-item">
    <div class="fi-ic" style="background:${iconBg};color:${iconCol};">${ICONS.bolt}</div>
    <div class="fi-body">
      <div class="fi-title">${o.type==='critical'?'Critical reorder sent':'Batch order queued'} — ${o.prod}</div>
      <div class="fi-meta">${o.supplier} · Qty ${o.qty} · ${o.time}</div>
    </div>
  </div>`;
}
function renderDashFeed(){
  const el = document.getElementById('dashFeed');
  if(!el) return;
  el.innerHTML = ORDER_LOG.slice(0,8).map(feedItemHtml).join('');
}
function renderDashReorderTable(){
  const body = document.getElementById('dashReorderBody');
  if(!body) return;
  const list = [...PRODUCTS].filter(p=>p.stock<=p.threshold*1.3).sort((a,b)=>b.weeklyVel-a.weeklyVel).slice(0,6);
  body.innerHTML = list.map(p=>`
    <tr><td class="prod-name">${p.name}</td><td class="mono">${p.weeklyVel}/wk</td><td class="mono">${p.stock}</td>
    <td class="right"><button class="btn sm" onclick="restockProduct('${p.id}')">Reorder</button></td></tr>`).join('');
}
function paintDashCharts(){
  const actual = seeded(17,7,30,90);
  const predicted = actual.map(v=>Math.round(v*1.08 + 4));
  chartRegistry.dashTrend = mkLine(document.getElementById('dashTrendChart'), DAYS7, [
    {label:'Actual',data:actual,borderColor:'#35d28a',backgroundColor:'rgba(53,210,138,0.12)',fill:true},
    {label:'Predicted',data:predicted,borderColor:'#f5a93f',borderDash:[5,4],backgroundColor:'transparent',fill:false},
  ]);
  const catData = CATS.map(c=>PRODUCTS.filter(p=>p.cat===c).reduce((s,p)=>s+p.weeklyVel,0));
  chartRegistry.dashCat = mkDoughnut(document.getElementById('dashCatChart'), CATS, catData, ['#35d28a','#f5a93f','#5aa9ff','#ff6b6b','#b18aff','#4fd6d2']);
}

/* ============ INVENTORY PAGE ============ */
function renderInventoryTable(){
  const body = document.getElementById('invBody');
  if(!body) return;
  const q = (document.getElementById('invSearch').value||'').toLowerCase();
  const cat = document.getElementById('invCat').value;
  const sort = document.getElementById('invSort').value;
  let list = PRODUCTS.filter(p=>p.name.toLowerCase().includes(q) && (!cat||p.cat===cat));
  if(sort==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='stockLow') list.sort((a,b)=>a.stock-b.stock);
  if(sort==='velocity') list.sort((a,b)=>b.weeklyVel-a.weeklyVel);
  body.innerHTML = list.map(p=>`
    <tr>
      <td><div class="prod-name">${p.name}</div><div class="prod-cat">${p.id}${p.critical?' · fast mover':''}</div></td>
      <td>${p.cat}</td>
      <td><div style="display:flex;align-items:center;gap:8px;"><div class="stock-bar"><i style="width:${stockPct(p)}%;background:${stockColor(p)}"></i></div><span class="mono">${p.stock}</span></div></td>
      <td class="mono">${p.threshold}</td>
      <td class="mono">${p.weeklyVel}/wk</td>
      <td>${stockTag(p)}</td>
      <td class="right"><button class="btn sm" onclick="restockProduct('${p.id}')">Restock</button></td>
    </tr>`).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--text-faint);padding:26px;">No items match your search.</td></tr>`;
}
function openAddProduct(){
  alert('This demo focuses on tracking existing stock — adding new SKUs would open a form here.');
}

/* ============ ORDERS PAGE ============ */
function renderOrderHistory(){
  const body = document.getElementById('orderHistBody');
  if(!body) return;
  body.innerHTML = ORDER_LOG.map(o=>`
    <tr>
      <td class="mono">${o.id}</td>
      <td class="prod-name">${o.prod}</td>
      <td>${o.supplier}</td>
      <td>${o.type==='critical' ? '<span class="tag red"><span class="dot"></span>Critical</span>' : '<span class="tag amber"><span class="dot"></span>Batched</span>'}</td>
      <td class="mono">${o.qty}</td>
      <td>${o.status==='sent'?'<span class="tag green"><span class="dot"></span>Sent</span>':o.status==='confirmed'?'<span class="tag green"><span class="dot"></span>Confirmed</span>':'<span class="tag amber"><span class="dot"></span>Queued</span>'}</td>
      <td class="mono" style="color:var(--text-faint)">${o.time}</td>
    </tr>`).join('');
}

/* ============ SUPPLIERS PAGE ============ */
function renderSupplierGrid(){
  const grid = document.getElementById('supplierGrid');
  if(!grid) return;
  grid.innerHTML = SUPPLIERS.map(s=>{
    const linked = PRODUCTS.filter(p=>p.supplier===s.id);
    return `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div><h3>${s.name}</h3><p class="sub">${s.contact}</p></div>
        <span class="tag ${s.onTime>=95?'green':s.onTime>=90?'amber':'red'}"><span class="dot"></span>${s.onTime}% on-time</span>
      </div>
      <div class="grid g-3" style="margin:14px 0;">
        <div><div style="font-size:11px;color:var(--text-faint);">Lead time</div><div class="mono" style="font-weight:700;">${s.lead}</div></div>
        <div><div style="font-size:11px;color:var(--text-faint);">Linked items</div><div class="mono" style="font-weight:700;">${s.items}</div></div>
        <div><div style="font-size:11px;color:var(--text-faint);">Orders (30d)</div><div class="mono" style="font-weight:700;">${4+s.items*2}</div></div>
      </div>
      <div style="border-top:1px solid var(--line);padding-top:12px;">
        <div style="font-size:11.5px;color:var(--text-faint);margin-bottom:8px;">Supplies</div>
        ${linked.map(p=>`<span class="tag amber" style="margin:0 6px 6px 0;"><span class="dot"></span>${p.name}</span>`).join('')}
      </div>
    </div>`;
  }).join('');
}

/* ============ ANALYTICS PAGE ============ */
function paintAnalyticsCharts(){
  const daily = seeded(41,7,120,320);
  chartRegistry.anaDaily = mkLine(document.getElementById('anaDailyChart'), DAYS7, [{label:'Units',data:daily,borderColor:'#35d28a',backgroundColor:'rgba(53,210,138,0.12)',fill:true}]);
  const top = [...PRODUCTS].sort((a,b)=>(b.weeklyVel*b.unitCost)-(a.weeklyVel*a.unitCost)).slice(0,6);
  chartRegistry.anaRev = mkBar(document.getElementById('anaRevChart'), top.map(p=>p.name.split(' ')[0]), top.map(p=>p.weeklyVel*p.unitCost), '#f5a93f');
  const catData = CATS.map(c=>PRODUCTS.filter(p=>p.cat===c).reduce((s,p)=>s+p.weeklyVel,0));
  chartRegistry.anaCat = mkDoughnut(document.getElementById('anaCatChart'), CATS, catData, ['#35d28a','#f5a93f','#5aa9ff','#ff6b6b','#b18aff','#4fd6d2']);
  const crit = PRODUCTS.filter(p=>p.critical).length, std = PRODUCTS.length-crit;
  chartRegistry.anaSpeed = mkDoughnut(document.getElementById('anaSpeedChart'), ['Critical / fast','Standard / batched'], [crit,std], ['#35d28a','#f5a93f']);
}

/* ============ ACTIONS / SIMULATION LOGIC ============ */
function refreshDynamicParts(){
  const page = document.body.dataset.page;
  if(page==='dashboard'){ updateDashKPIs(); renderDashFeed(); renderDashReorderTable(); }
  if(page==='inventory'){ renderInventoryTable(); }
  if(page==='orders'){ renderOrderHistory(); }
  if(page==='suppliers'){ renderSupplierGrid(); }
}
function restockProduct(id){
  const p = PRODUCTS.find(x=>x.id===id);
  if(!p) return;
  const qty = p.critical ? p.weeklyVel : p.threshold+4;
  p.stock += qty;
  ORDER_LOG.unshift({id:'ORD-'+(1043+ORDER_LOG.length),prod:p.name,supplier:supplierName(p.supplier),type:p.critical?'critical':'batched',qty,status:'sent',time:'just now'});
  refreshDynamicParts();
}
function simulateSale(){
  const p = PRODUCTS[Math.floor(Math.random()*PRODUCTS.length)];
  if(p.stock>0) p.stock -= 1;
  pushReceiptLine('homeReceipt', p.name, p.unitCost);
  if(p.critical && p.stock <= p.threshold){
    ORDER_LOG.unshift({id:'ORD-'+(1043+ORDER_LOG.length),prod:p.name,supplier:supplierName(p.supplier),type:'critical',qty:p.weeklyVel,status:'sent',time:'just now'});
  } else if(!p.critical && p.stock <= p.threshold-4){
    ORDER_LOG.unshift({id:'ORD-'+(1043+ORDER_LOG.length),prod:p.name,supplier:supplierName(p.supplier),type:'batched',qty:p.threshold+4,status:'queued',time:'just now'});
  }
  refreshDynamicParts();
}

/* ============ SETTINGS TOGGLE ============ */
function flipToggle(cb, track){
  cb.checked = !cb.checked;
  track.style.background = cb.checked ? 'var(--green)' : 'var(--surface-3)';
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  setupChartDefaults();
  const page = document.body.dataset.page;
  if(page==='home'){ seedReceipt('homeReceipt', 6); paintHomeCharts(); startReceiptTicker('homeReceipt'); }
  if(page==='dashboard'){ renderDashFeed(); renderDashReorderTable(); paintDashCharts(); }
  if(page==='inventory'){ renderInventoryTable(); }
  if(page==='orders'){ renderOrderHistory(); }
  if(page==='suppliers'){ renderSupplierGrid(); }
  if(page==='analytics'){ paintAnalyticsCharts(); }
});
