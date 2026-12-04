const PRODUCTS = [
// Oriental plates & meals
{id:1,name:"صينية الشيش",cat:"oriental",price:650,tag:"صواني شرقي",desc:"صينية الشيش على الطريقة الشرقية."},
{id:2,name:"دابل جرانزو",cat:"oriental",price:700,tag:"صواني شرقي",desc:"وجبة مشاركة من اختيار المنيو."},
{id:3,name:"صينية المرجان",cat:"oriental",price:1400,tag:"صواني شرقي",desc:"تشكيلة شرقية للمشاركة."},
{id:4,name:"صينية الشواية",cat:"oriental",price:1200,tag:"صواني شرقي",desc:"تشكيلة مشويات مع الإضافات."},
{id:5,name:"جراند ميكس جريل",cat:"grills",price:280,tag:"مشويات",desc:"جراند ميكس جريل."},
{id:6,name:"VIP ميكس جريل",cat:"grills",price:590,tag:"مشويات",desc:"تشكيلة ميكس جريل VIP."},
// Soups
{id:7,name:"شوربة لسان عصفور",cat:"soups",price:35,tag:"الشوربات",desc:"شوربة لسان عصفور."},
{id:8,name:"شوربة مارو",cat:"soups",price:60,tag:"الشوربات",desc:"شوربة مارو."},
{id:9,name:"شوربة فراخ بالكريمة",cat:"soups",price:140,tag:"الشوربات",desc:"شوربة فراخ بالكريمة."},
{id:10,name:"شوربة تروترز",cat:"soups",price:160,tag:"الشوربات",desc:"شوربة تروترز."},
// Mahshi & pasta
{id:11,name:"محشي مشكل",cat:"mahshi",price:65,tag:"المحاشي",desc:"سعر يبدأ من 65 جنيه."},
{id:12,name:"محشي كرنب",cat:"mahshi",price:80,tag:"المحاشي",desc:"سعر يبدأ من 80 جنيه."},
{id:13,name:"محشي ورق عنب",cat:"mahshi",price:85,tag:"المحاشي",desc:"سعر يبدأ من 85 جنيه."},
{id:14,name:"ممبار",cat:"mahshi",price:200,tag:"المحاشي",desc:"ممبار."},
{id:15,name:"مكرونة بشاميل",cat:"pasta",price:170,tag:"المكرونات",desc:"مكرونة بشاميل."},
{id:16,name:"نيجرسكو",cat:"pasta",price:190,tag:"المكرونات",desc:"نيجرسكو."},
{id:17,name:"فراخ ألفريدو",cat:"pasta",price:190,tag:"المكرونات",desc:"فراخ ألفريدو."},
{id:18,name:"اسباچيتي بولونيز",cat:"pasta",price:170,tag:"المكرونات",desc:"اسباچيتي بولونيز."},
{id:19,name:"مكرونة وايت صوص",cat:"pasta",price:70,tag:"المكرونات",desc:"مكرونة وايت صوص."},
{id:20,name:"مكرونة ريد صوص",cat:"pasta",price:50,tag:"المكرونات",desc:"مكرونة ريد صوص."},
// Sides & appetizers
{id:21,name:"أرز",cat:"appetizers",price:35,tag:"المقبلات",desc:"أرز."},
{id:22,name:"أرز بالشعرية",cat:"appetizers",price:40,tag:"المقبلات",desc:"أرز بالشعرية."},
{id:23,name:"أرز بسمتي",cat:"appetizers",price:45,tag:"المقبلات",desc:"أرز بسمتي."},
{id:24,name:"أرز خلطة",cat:"appetizers",price:75,tag:"المقبلات",desc:"أرز خلطة."},
{id:25,name:"سمبوسة جبنة",cat:"appetizers",price:75,tag:"المقبلات",desc:"سمبوسة جبنة."},
{id:26,name:"سمبوسة لحمة",cat:"appetizers",price:95,tag:"المقبلات",desc:"سمبوسة لحمة."},
{id:27,name:"عيش صاج",cat:"appetizers",price:5,tag:"المقبلات",desc:"عيش صاج."},
{id:28,name:"حواوشي",cat:"appetizers",price:140,tag:"المقبلات",desc:"حواوشي."},
// Casseroles & skillet
{id:29,name:"طاجن بطاطس سادة",cat:"casseroles",price:45,tag:"الطواجن",desc:"طاجن بطاطس سادة."},
{id:30,name:"طاجن ملوخية",cat:"casseroles",price:50,tag:"الطواجن",desc:"طاجن ملوخية."},
{id:31,name:"طاجن بامية سادة",cat:"casseroles",price:50,tag:"الطواجن",desc:"طاجن بامية سادة."},
{id:32,name:"طاجن ممبار",cat:"casseroles",price:115,tag:"الطواجن",desc:"طاجن ممبار."},
{id:33,name:"اسكليت فراخ",cat:"skillet",price:210,tag:"اسكليت",desc:"اسكليت فراخ."},
{id:34,name:"اسكليت كبدة",cat:"skillet",price:260,tag:"اسكليت",desc:"اسكليت كبدة."},
{id:35,name:"اسكليت سجق",cat:"skillet",price:260,tag:"اسكليت",desc:"اسكليت سجق."},
// Grills
{id:36,name:"فراخ تكا",cat:"grills",price:105,tag:"المشويات",desc:"السعر للربع كيلو؛ نصف كيلو 210، كيلو 410."},
{id:37,name:"فراخ كباب",cat:"grills",price:110,tag:"المشويات",desc:"السعر للربع كيلو؛ نصف كيلو 215، كيلو 420."},
{id:38,name:"شيش طاووق",cat:"grills",price:145,tag:"المشويات",desc:"السعر للربع كيلو؛ نصف كيلو 265، كيلو 520."},
{id:39,name:"كفتة",cat:"grills",price:255,tag:"المشويات",desc:"السعر للربع كيلو؛ نصف كيلو 500، كيلو 990."},
{id:40,name:"ريش ضاني",cat:"grills",price:320,tag:"المشويات",desc:"السعر للربع كيلو؛ كيلو 1200."},
// Shawarma & sandwiches
{id:41,name:"شاورما فراخ",cat:"shawarma",price:80,tag:"سندوتشات صاج",desc:"صاج شاورما فراخ."},
{id:42,name:"شاورما لحم",cat:"shawarma",price:100,tag:"سندوتشات صاج",desc:"صاج شاورما لحم."},
{id:43,name:"شاورما ميكس",cat:"shawarma",price:100,tag:"سندوتشات صاج",desc:"صاج شاورما ميكس."},
{id:44,name:"شاورما مصري",cat:"shawarma",price:100,tag:"سندوتشات صاج",desc:"صاج شاورما مصري."},
{id:45,name:"سندوتش شيش",cat:"sandwiches",price:110,tag:"سندوتشات صاج",desc:"سندوتش شيش."},
{id:46,name:"سندوتش كفتة",cat:"sandwiches",price:110,tag:"سندوتشات صاج",desc:"سندوتش كفتة."},
{id:47,name:"سندوتش بطاطس",cat:"sandwiches",price:45,tag:"سندوتشات صاج",desc:"سندوتش بطاطس."},
{id:48,name:"كلاسيك تشيكن برجر",cat:"burgers",price:160,tag:"برجر",desc:"Classic Chick Burger."},
{id:49,name:"إكستريم تشيكن برجر",cat:"burgers",price:230,tag:"برجر",desc:"Extreme Chick Burger."},
{id:50,name:"كلاسيك بيف برجر",cat:"burgers",price:145,tag:"برجر",desc:"Classic Beef Burger."},
{id:51,name:"إكستريم بيف برجر",cat:"burgers",price:230,tag:"برجر",desc:"Extreme Beef Burger."},
// Fattah, shawarma bowls and additional menu items
{id:86,name:"فتة شاورما فراخ",cat:"fattah",price:140,tag:"فتة",desc:"فتة شاورما فراخ."},
{id:87,name:"فتة شاورما لحم",cat:"fattah",price:165,tag:"فتة",desc:"فتة شاورما لحم."},
{id:88,name:"فتة شاورما ميكس",cat:"fattah",price:165,tag:"فتة",desc:"فتة شاورما ميكس."},
{id:89,name:"بوول شاورما فراخ",cat:"shawarma",price:265,tag:"شاورما",desc:"طبق شاورما فراخ."},
{id:90,name:"بوول شاورما لحم",cat:"shawarma",price:300,tag:"شاورما",desc:"طبق شاورما لحم."},
{id:91,name:"كيزر شاورما فراخ",cat:"sandwiches",price:65,tag:"سندوتشات",desc:"كيزر شاورما فراخ."},
{id:92,name:"كيزر شاورما لحم",cat:"sandwiches",price:65,tag:"سندوتشات",desc:"كيزر شاورما لحم."},
{id:93,name:"كيزر شاورما مصري",cat:"sandwiches",price:65,tag:"سندوتشات",desc:"كيزر شاورما مصري."},
{id:94,name:"فراخ روتيسري",cat:"grills",price:440,tag:"المشويات",desc:"فراخ روتيسري."},
{id:95,name:"حمام محشي",cat:"grills",price:250,tag:"المشويات",desc:"حمام محشي."},
{id:96,name:"كبدة مشوية",cat:"grills",price:265,tag:"المشويات",desc:"السعر للربع كيلو."},
{id:97,name:"سجق مشوي",cat:"grills",price:235,tag:"المشويات",desc:"السعر للربع كيلو."},
{id:98,name:"كباب ضاني",cat:"grills",price:280,tag:"المشويات",desc:"السعر للربع كيلو."},
{id:99,name:"كباب عجل",cat:"grills",price:320,tag:"المشويات",desc:"السعر للربع كيلو."},
// Arabi, Maria & family boxes from the second menu
{id:70,name:"عربي فردي فراخ",cat:"arabi",price:140,tag:"عربي فردي",desc:"عربي فردي فراخ."},
{id:71,name:"عربي فردي لحوم",cat:"arabi",price:165,tag:"عربي فردي",desc:"عربي فردي لحوم."},
{id:72,name:"عربي فردي ميكس",cat:"arabi",price:165,tag:"عربي فردي",desc:"عربي فردي ميكس."},
{id:73,name:"عربي فردي مصري",cat:"arabi",price:165,tag:"عربي فردي",desc:"عربي فردي مصري."},
{id:74,name:"عربي فردي كريسبي",cat:"arabi",price:165,tag:"عربي فردي",desc:"عربي فردي كريسبي."},
{id:75,name:"عربي دبل فراخ",cat:"arabi",price:200,tag:"عربي دبل",desc:"عربي دبل فراخ."},
{id:76,name:"عربي دبل لحوم",cat:"arabi",price:225,tag:"عربي دبل",desc:"عربي دبل لحوم."},
{id:77,name:"عربي دبل ميكس",cat:"arabi",price:225,tag:"عربي دبل",desc:"عربي دبل ميكس."},
{id:78,name:"ماريا شاورما فراخ",cat:"maria",price:205,tag:"ماريا",desc:"ماريا شاورما فراخ."},
{id:79,name:"ماريا شاورما لحوم",cat:"maria",price:240,tag:"ماريا",desc:"ماريا شاورما لحوم."},
{id:80,name:"ماريا شاورما ميكس",cat:"maria",price:240,tag:"ماريا",desc:"ماريا شاورما ميكس."},
{id:81,name:"بوكس عربي 24 قطعة",cat:"boxes",price:495,tag:"بوكسات",desc:"24 قطعة."},
{id:82,name:"بوكس عربي 30 قطعة",cat:"boxes",price:595,tag:"بوكسات",desc:"30 قطعة."},
{id:83,name:"بوكس عربي 42 قطعة",cat:"boxes",price:820,tag:"بوكسات",desc:"42 قطعة."},
{id:84,name:"بوكس ماريا 12 قطعة",cat:"boxes",price:690,tag:"بوكسات",desc:"12 قطعة."},
{id:85,name:"بوكس عربي وماريا",cat:"boxes",price:490,tag:"بوكسات",desc:"بوكس عربي وماريا."},
// Crispy & Rizo
{id:52,name:"كريسبي 3 قطع",cat:"crispy",price:195,tag:"وجبات الكريسبي",desc:"3 قطع كريسبي مع البطاطس والإضافات."},
{id:53,name:"كريسبي 5 قطع",cat:"crispy",price:275,tag:"وجبات الكريسبي",desc:"5 قطع كريسبي مع البطاطس والإضافات."},
{id:54,name:"بوكس كريسبي 12 قطعة",cat:"crispy",price:595,tag:"وجبات الكريسبي",desc:"بوكس 12 قطعة كريسبي."},
{id:55,name:"ريزو كريسبي",cat:"rizo",price:105,tag:"ريزو",desc:"ريزو كريسبي."},
{id:56,name:"ريزو كفتة",cat:"rizo",price:105,tag:"ريزو",desc:"ريزو كفتة."},
{id:57,name:"ريزو شيش",cat:"rizo",price:105,tag:"ريزو",desc:"ريزو شيش."},
{id:58,name:"ريزو ميكسات",cat:"rizo",price:135,tag:"ريزو",desc:"ريزو ميكسات."},
// Sauces & fries
{id:59,name:"صوص ثوم",cat:"sauces",price:10,tag:"الصوصات",desc:"صوص ثوم."},
{id:60,name:"كول سلو",cat:"sauces",price:10,tag:"الصوصات",desc:"كول سلو."},
{id:61,name:"طحينة",cat:"sauces",price:10,tag:"الصوصات",desc:"طحينة."},
{id:62,name:"صوص شيدر",cat:"sauces",price:10,tag:"الصوصات",desc:"صوص شيدر."},
{id:63,name:"بطاطس فريز",cat:"fries",price:35,tag:"بطاطس فريز",desc:"بطاطس فريز."},
{id:64,name:"بطاطس شيدر",cat:"fries",price:50,tag:"بطاطس فريز",desc:"بطاطس شيدر."},
{id:65,name:"بطاطس شاورما فراخ",cat:"fries",price:145,tag:"بطاطس فريز",desc:"بطاطس شاورما فراخ."},
{id:66,name:"بطاطس شاورما لحم",cat:"fries",price:185,tag:"بطاطس فريز",desc:"بطاطس شاورما لحم."},
// Keep existing sweets and iced coffee
{id:67,name:"Chocolate Brownie",cat:"desserts",price:105,tag:"Sweet ending",desc:"Rich chocolate brownie, soft in the middle."},
{id:68,name:"Berry Cheesecake",cat:"desserts",price:125,tag:"A little treat",desc:"Creamy cheesecake with a sweet berry topping."},
{id:69,name:"Iced Coffee",cat:"icedcoffee",price:75,tag:"Iced coffee",desc:"Smooth coffee served cold over ice."}
];

const MENU_CATEGORY_ORDER=[
  ["oriental","الصواني الشرقية"],["soups","الشوربات"],["fattah","الفتة"],["mahshi","المحاشي"],
  ["pasta","المكرونات"],["appetizers","المقبلات والإضافات"],["casseroles","الطواجن"],["skillet","الإسكليت"],
  ["grills","المشويات"],["shawarma","الشاورما"],["sandwiches","السندوتشات"],["arabi","العربي"],
  ["maria","الماريا"],["boxes","البوكسات"],["pizza","البيتزا"],["burgers","البرجر"],
  ["crispy","وجبات الكريسبي"],["rizo","الريزو"],["sauces","الصوصات"],["fries","البطاطس"],
  ["desserts","الحلويات"],["icedcoffee","الآيس كوفي"]
];
function renderMenuListing(){
 const host=document.getElementById("menuListing");
 if(!host) return;
 host.innerHTML=MENU_CATEGORY_ORDER.map(([cat,label])=>{
   const items=PRODUCTS.filter(p=>p.cat===cat);
   if(!items.length) return "";
   return `<section class="menu-list-group"><h4>${label}</h4><ul>${items.map(p=>`<li><span>${p.name}</span><b>${money(p.price)}</b></li>`).join("")}</ul></section>`;
 }).join("");
}

const DELIVERY_FEE=35;
let cart=[];
const POPULAR_PRODUCT_IDS=[15,36,41,70,67];
const money=n=>n.toLocaleString("en-EG")+" ج.م";
const grid=document.getElementById("deliveryGrid");
const tabs=document.getElementById("categoryTabs");
let activeCategory="popular";
const qtyFor=id=>cart.find(x=>x.id===id)?.qty||0;

function productCard(p){
 return `<article class="delivery-card">
  <div class="product-text-banner"><span class="product-label">${p.tag}</span><span class="product-monogram">Q.</span></div>
  <div class="product-details"><div class="product-title-line"><h3>${p.name}</h3><span class="product-price">${money(p.price)}</span></div>
  <p>${p.desc}</p><div class="product-actions">
   <div class="quantity-stepper"><button type="button" data-step="${p.id}" data-delta="-1" aria-label="Decrease ${p.name}">−</button><span id="qty-${p.id}">${qtyFor(p.id)}</span><button type="button" data-step="${p.id}" data-delta="1" aria-label="Increase ${p.name}">+</button></div>
   <button class="add-cart-btn" type="button" data-add="${p.id}">أضف إلى السلة +</button>
  </div></div></article>`;
}
function renderCategoryTabs(){
 const cats=[["popular","الأكثر طلبًا"],["all","كل الأصناف"],...MENU_CATEGORY_ORDER];
 tabs.innerHTML=cats.map(([key,label])=>`<button type="button" class="${activeCategory===key?"active":""}" data-category="${key}">${label}</button>`).join("");
}
function renderProducts(){
 const popular=PRODUCTS.filter(p=>POPULAR_PRODUCT_IDS.includes(p.id));
 const list=activeCategory==="popular"?popular:(activeCategory==="all"?PRODUCTS:PRODUCTS.filter(p=>p.cat===activeCategory));
 grid.innerHTML=list.length?list.map(productCard).join(""):`<div class="empty-category">لا توجد أصناف في هذا التصنيف.</div>`;
 renderCategoryTabs();
}
function handleProductClick(e){
 const step=e.target.closest("[data-step]"),add=e.target.closest("[data-add]");
 if(step)changeQty(Number(step.dataset.step),Number(step.dataset.delta));
 if(add)addItem(Number(add.dataset.add));
}
grid.addEventListener("click",handleProductClick);
tabs.addEventListener("click",e=>{const btn=e.target.closest("[data-category]");if(!btn)return;activeCategory=btn.dataset.category;renderProducts();});

function changeQty(id,delta){
 const item=cart.find(x=>x.id===id);
 if(item){item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);}
 else if(delta>0)cart.push({id,qty:1});
 renderProducts();renderCart();
}
function addItem(id){
 const item=cart.find(x=>x.id===id);
 if(item)item.qty++;else cart.push({id,qty:1});
 renderProducts();renderCart();
 showToast("Added to your bag.");
}
function cartCount(){return cart.reduce((s,x)=>s+x.qty,0)}
function subtotal(){return cart.reduce((s,x)=>s+x.qty*PRODUCTS.find(p=>p.id===x.id).price,0)}
function renderCart(){
 const count=cartCount(),sub=subtotal(),fee=count?DELIVERY_FEE:0,total=sub+fee;
 document.getElementById("headerCartCount").textContent=count;
 document.getElementById("drawerCount").textContent=`${count} item${count===1?"":"s"}`;
 document.getElementById("subtotal").textContent=money(sub);
 document.getElementById("deliveryFee").textContent=money(fee);
 document.getElementById("grandTotal").textContent=money(total);
 document.getElementById("checkoutSubtotal").textContent=money(sub);
 document.getElementById("checkoutDelivery").textContent=money(fee);
 document.getElementById("checkoutGrandTotal").textContent=money(total);
 const box=document.getElementById("cartItems");
 if(!cart.length){box.innerHTML='<div class="empty-bag"><span>♡</span><b>Your bag is waiting.</b><small>Add something delicious from our menu.</small><a href="#delivery" id="browseMenu">Explore the menu →</a></div>';return;}
 box.innerHTML=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `<div class="cart-line"><div><h4>${p.name}</h4><small>${money(p.price)} each · ${money(p.price*x.qty)}</small></div><div class="cart-line-right"><div class="quantity-stepper"><button type="button" data-cart-step="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button type="button" data-cart-step="${p.id}" data-delta="1">+</button></div></div></div>`}).join("");
}
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-cart-step]");if(b)changeQty(Number(b.dataset.cartStep),Number(b.dataset.delta));});
const drawer=document.getElementById("cartDrawer"),shade=document.getElementById("drawerShade");
function openCart(){drawer.classList.add("open");shade.classList.add("show");}
function closeCart(){drawer.classList.remove("open");shade.classList.remove("show");}
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
shade.addEventListener("click",closeCart);
document.getElementById("cartItems").addEventListener("click",e=>{if(e.target.closest("#browseMenu"))closeCart();});
const checkout=document.getElementById("checkoutShade");
document.getElementById("goCheckout").addEventListener("click",()=>{
 if(!cart.length){showToast("Your bag is empty — choose something first.");return;}
 closeCart();checkout.classList.add("show");
});
document.getElementById("closeCheckout").addEventListener("click",()=>checkout.classList.remove("show"));
checkout.addEventListener("click",e=>{if(e.target===checkout)checkout.classList.remove("show");});
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length)return;
 const f=new FormData(e.target),orderRef="QT"+Math.floor(10000+Math.random()*89999);
 const details=cart.map(x=>`${PRODUCTS.find(p=>p.id===x.id).name} × ${x.qty}`).join(", ");
 document.getElementById("checkoutFeedback").innerHTML=`<b>Thank you, ${escapeHtml(f.get("name"))}!</b><br>Your demo order ${orderRef} has been prepared. Items: ${escapeHtml(details)}. Total: ${money(subtotal()+DELIVERY_FEE)}.`;
 e.target.querySelector('button[type="submit"]').disabled=true;
});
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2100);}
const mobileBtn=document.getElementById("mobileMenuBtn"),nav=document.getElementById("mainNav");
mobileBtn.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const dateField=document.getElementById("reservationDate");
function setMinDate(){const d=new Date(),local=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);dateField.min=local;}
setMinDate();
document.getElementById("reservationForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.target);
 document.getElementById("reservationFeedback").textContent=`Thank you, ${f.get("name")}! Your table request for ${f.get("guests")} on ${f.get("date")} at ${f.get("time")} is recorded in this demo.`;
 e.target.reset();setMinDate();
});
// Feedback forms are front-end demo interactions; they do not transmit data to the restaurant.
document.getElementById("complaintForm").addEventListener("submit",e=>{
 e.preventDefault();
 document.getElementById("complaintFeedback").textContent="Thank you for your message. This is a demo form and does not send messages. Please call 3601719 to contact us.";
 e.target.reset();
});
let selectedRating=0;
const ratingButtons=[...document.querySelectorAll("[data-rating]")];
ratingButtons.forEach(b=>b.addEventListener("click",()=>{
 selectedRating=Number(b.dataset.rating);
 ratingButtons.forEach(x=>x.classList.toggle("selected",Number(x.dataset.rating)<=selectedRating));
 document.getElementById("ratingHint").textContent=`You selected ${selectedRating} out of 5 stars.`;
 document.getElementById("ratingFeedback").textContent="";
}));
document.getElementById("submitRating").addEventListener("click",()=>{
 document.getElementById("ratingFeedback").textContent=selectedRating?"Thank you for your rating! (This demo does not save ratings to a server.)":"Please select a star rating first.";
});

renderProducts();renderCart();
