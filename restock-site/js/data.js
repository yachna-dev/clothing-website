/* ============ SHARED DATA ============
   Edit the arrays below to change what shows up across every page —
   Inventory, Dashboard, Orders, Suppliers and Analytics all read from here. */

const ICONS = {
  home:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></svg>',
  grid:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  box:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  cart:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2l2.7 12.4a2 2 0 0 0 2 1.6h8a2 2 0 0 0 2-1.6L21 7H6"/></svg>',
  truck:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4h13v11H1z"/><path d="M14 9h4l4 3.5V15h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  chart:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/></svg>',
  gear:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13a7.9 7.9 0 0 0 0-2l2-1.5-2-3.4-2.4 1a8 8 0 0 0-1.7-1L15 3h-4l-.3 2.6a8 8 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.9 7.9 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a8 8 0 0 0 1.7 1L11 21h4l.3-2.6a8 8 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5Z"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M20 6 9 17l-5-5"/></svg>'
};

const PAGES = [
  {id:'home', href:'index.html', label:'Home', icon:'home', primary:false},
  {id:'dashboard', href:'dashboard.html', label:'Dashboard', icon:'grid', primary:true},
  {id:'inventory', href:'inventory.html', label:'Inventory', icon:'box', primary:true},
  {id:'orders', href:'orders.html', label:'Auto-Orders', icon:'cart', primary:true},
  {id:'suppliers', href:'suppliers.html', label:'Suppliers', icon:'truck', primary:true},
  {id:'analytics', href:'analytics.html', label:'Analytics', icon:'chart', primary:true},
  {id:'settings', href:'settings.html', label:'Settings', icon:'gear', primary:false},
];

const CATS = ['Staples','Dairy','Beverages','Snacks','Household','Personal Care'];

let PRODUCTS = [
  {id:'P001',name:'Aashirvaad Atta 5kg',cat:'Staples',stock:6,threshold:8,critical:true,unitCost:245,weeklyVel:14,supplier:'S1'},
  {id:'P002',name:'Amul Toned Milk 1L',cat:'Dairy',stock:22,threshold:15,critical:true,unitCost:32,weeklyVel:58,supplier:'S2'},
  {id:'P003',name:'Tata Salt 1kg',cat:'Staples',stock:31,threshold:10,critical:false,unitCost:22,weeklyVel:9,supplier:'S1'},
  {id:'P004',name:'Parle-G Biscuit 200g',cat:'Snacks',stock:9,threshold:12,critical:false,unitCost:20,weeklyVel:35,supplier:'S3'},
  {id:'P005',name:'Coca-Cola 750ml',cat:'Beverages',stock:14,threshold:10,critical:true,unitCost:38,weeklyVel:27,supplier:'S4'},
  {id:'P006',name:'Surf Excel 1kg',cat:'Household',stock:5,threshold:6,critical:false,unitCost:112,weeklyVel:7,supplier:'S5'},
  {id:'P007',name:'Colgate Toothpaste 150g',cat:'Personal Care',stock:18,threshold:9,critical:false,unitCost:58,weeklyVel:11,supplier:'S5'},
  {id:'P008',name:'Maggi Noodles 70g',cat:'Snacks',stock:3,threshold:15,critical:true,unitCost:14,weeklyVel:48,supplier:'S3'},
  {id:'P009',name:'Fortune Sunflower Oil 1L',cat:'Staples',stock:11,threshold:8,critical:false,unitCost:158,weeklyVel:13,supplier:'S1'},
  {id:'P010',name:'Britannia Bread 400g',cat:'Staples',stock:7,threshold:10,critical:true,unitCost:45,weeklyVel:31,supplier:'S3'},
  {id:'P011',name:"Lay's Classic 52g",cat:'Snacks',stock:26,threshold:14,critical:false,unitCost:20,weeklyVel:22,supplier:'S4'},
  {id:'P012',name:'Dettol Handwash 200ml',cat:'Personal Care',stock:12,threshold:7,critical:false,unitCost:79,weeklyVel:6,supplier:'S5'},
];

const SUPPLIERS = [
  {id:'S1',name:'Anand Wholesale Traders',lead:'1 day',contact:'+91 98110 22334',items:3,onTime:96},
  {id:'S2',name:'Mother Dairy Distribution',lead:'Same day',contact:'+91 98730 55210',items:1,onTime:99},
  {id:'S3',name:'Nestlé & ITC Regional Depot',lead:'2 days',contact:'+91 99110 88123',items:3,onTime:91},
  {id:'S4',name:'Beverage Hub Delhi NCR',lead:'1 day',contact:'+91 98100 44771',items:2,onTime:94},
  {id:'S5',name:'HomeCare FMCG Supplies',lead:'2-3 days',contact:'+91 97110 63390',items:3,onTime:88},
];

let ORDER_LOG = [
  {id:'ORD-1042',prod:'Maggi Noodles 70g',supplier:'Nestlé & ITC Regional Depot',type:'critical',qty:40,status:'sent',time:'2 min ago'},
  {id:'ORD-1041',prod:'Aashirvaad Atta 5kg',supplier:'Anand Wholesale Traders',type:'critical',qty:15,status:'sent',time:'18 min ago'},
  {id:'ORD-1040',prod:'Dettol Handwash 200ml',supplier:'HomeCare FMCG Supplies',type:'batched',qty:12,status:'queued',time:'1 hr ago'},
  {id:'ORD-1039',prod:'Britannia Bread 400g',supplier:'Nestlé & ITC Regional Depot',type:'critical',qty:20,status:'confirmed',time:'3 hr ago'},
  {id:'ORD-1038',prod:'Tata Salt 1kg',supplier:'Anand Wholesale Traders',type:'batched',qty:10,status:'confirmed',time:'Yesterday'},
];
