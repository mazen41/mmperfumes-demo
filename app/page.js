"use client";
import {useMemo,useState,useEffect} from "react";

const BRANCHES=[
 {id:"zayed",en:"Sheikh Zayed — Beverly Hills",ar:"الشيخ زايد — بيفرلي هيلز",addrEn:"West Square Mall, unit F11, 1st floor, Beverly Hills, Sheikh Zayed, Giza",addrAr:"ويست سكوير مول، وحدة F11، الدور الأول، بيفرلي هيلز، الشيخ زايد، الجيزة",phone:"+20 1115111724"},
 {id:"tagamoa",en:"New Cairo — Park Mall",ar:"التجمع — بارك مول",addrEn:"Park Mall, ground floor, North Teseen, opp. Lulu Market, New Cairo",addrAr:"بارك مول، الدور الأرضي، التسعين الشمالي، أمام لولو ماركت، القاهرة الجديدة",phone:"0225388335"},
 {id:"heliopolis",en:"Heliopolis — Al Hijaz",ar:"مصر الجديدة — الحجاز",addrEn:"1 Al Hijaz St, opp. McDonald's, Heliopolis, Cairo",addrAr:"١ ش الحجاز، أمام ماكدونالدز، مصر الجديدة، القاهرة",phone:"+20 1116411188"},
 {id:"smouha",en:"Alexandria — Smouha",ar:"الإسكندرية — سموحه",addrEn:"4 Ismail Serry St off Fawzy Moaz, by Aseer Al-Kotob, Smouha, Alexandria",addrAr:"٤ ش إسماعيل سري من فوزي معاذ، بجوار عصير الكتب، سموحه، الإسكندرية",phone:"+20 1116411188"},
];
// stock = demo availability per branch id
const P=[
 ["Kayali Yum Pistachio Gelato Duo","كايالي يم بيستاشيو جيلاتو","Kayali","Gourmand","حلو","Day / Gift","نهار / هدية",6850,"#9dbb7a",["Pistachio","Bergamot"],["Gelato","Peony"],["Tonka","Sandalwood"],{zayed:4,tagamoa:3,heliopolis:2,smouha:0}],
 ["Kayali Vanilla 28 Duo","كايالي فانيليا ٢٨","Kayali","Gourmand","حلو","Evening / Gift","سهرة / هدية",6400,"#c99a5b",["Vanilla orchid","Jasmine"],["Brown sugar"],["Amber","Musk"],{zayed:5,tagamoa:4,heliopolis:3,smouha:2}],
 ["Kayali Oudgasm Smoky Oud","كايالي عود جازم سموكي عود","Kayali","Oriental","شرقي","Evening","سهرة",7200,"#4a3226",["Saffron","Pear"],["Oud","Rose"],["Amber","Musk"],{zayed:2,tagamoa:3,heliopolis:0,smouha:1}],
 ["Kayali Sparkling Cherry Duo","كايالي سباركلينج شيري","Kayali","Fruity","فاكهي","Day","نهار",6100,"#a63a4a",["Cherry","Bergamot"],["Jasmine"],["Vanilla","Musk"],{zayed:3,tagamoa:2,heliopolis:4,smouha:2}],
 ["Kilian Old Fashioned","كيليان أولد فاشند","Kilian","Woody","خشبي","Evening / Signature","سهرة / توقيع",14800,"#b07a2e",["Wheat","Davana"],["Cedar"],["Tolu balsam","Styrax"],{zayed:1,tagamoa:2,heliopolis:1,smouha:0}],
 ["YSL Libre EDP","إيف سان لوران ليبر","Yves Saint Laurent","Floral","زهري","Office / Evening","شغل / سهرة",7950,"#d8b26a",["Lavender","Mandarin"],["Orange blossom","Jasmine"],["Vanilla","Cedar"],{zayed:6,tagamoa:5,heliopolis:4,smouha:3}],
 ["Mancera Coco Vanille","مانسيرا كوكو فانيليا","Mancera","Gourmand","حلو","Day / Summer","نهار / صيف",5600,"#e3d3ae",["Coconut","Peach"],["Tiare","Ylang"],["Vanilla","Musk"],{zayed:3,tagamoa:0,heliopolis:2,smouha:4}],
 ["Assaf Pink Lady","عساف بينك ليدي","Assaf","Floral","زهري","Day / Gift","نهار / هدية",2850,"#e7a7b8",["Bergamot","Pear"],["Rose","Peony"],["Musk","Vanilla"],{zayed:8,tagamoa:7,heliopolis:6,smouha:5}],
 ["Assaf Frankel Absolue","عساف فرانكل أبسولو","Assaf","Woody","خشبي","Office / Evening","شغل / سهرة",3200,"#5a5a5a",["Bergamot","Apple"],["Birch","Patchouli"],["Oakmoss","Vanilla"],{zayed:5,tagamoa:6,heliopolis:3,smouha:4}],
 ["Assaf Wild Colt Tobacco","عساف وايلد كولت توباكو","Assaf","Oriental","شرقي","Evening","سهرة",3400,"#7a4a28",["Tobacco","Spices"],["Leather"],["Tonka","Woods"],{zayed:4,tagamoa:4,heliopolis:2,smouha:3}],
 ["Assaf Gris Erik","عساف جريس إريك","Assaf","Fresh","منعش","Day / Office","نهار / شغل",2950,"#9aa3a8",["Citrus","Mint"],["Lavender"],["Amberwood"],{zayed:6,tagamoa:5,heliopolis:5,smouha:2}],
 ["Emerald Soul Diamond","إيميرالد سول دايموند","Diamond Collection","Fresh","منعش","Day","نهار",2400,"#2e6b4f",["Bergamot","Green leaves"],["Jasmine"],["Musk","Cedar"],{zayed:7,tagamoa:6,heliopolis:4,smouha:6}],
 ["Nude Coral Diamond","نيود كورال دايموند","Diamond Collection","Floral","زهري","Day / Gift","نهار / هدية",2400,"#e08a5a",["Orange","Pear"],["Rose"],["Vanilla","Musk"],{zayed:9,tagamoa:8,heliopolis:7,smouha:5}],
 ["Black Carbon Diamond","بلاك كاربون دايموند","Diamond Collection","Woody","خشبي","Evening","سهرة",2600,"#26262a",["Black pepper","Bergamot"],["Leather","Iris"],["Vetiver","Amber"],{zayed:5,tagamoa:4,heliopolis:6,smouha:3}],
 ["Purple Heart Diamond","بيربل هارت دايموند","Diamond Collection","Fruity","فاكهي","Evening / Gift","سهرة / هدية",2550,"#6b4a8a",["Plum","Berries"],["Violet","Rose"],["Patchouli","Vanilla"],{zayed:4,tagamoa:5,heliopolis:3,smouha:4}],
 ["White Regent Diamond","وايت ريجنت دايموند","Diamond Collection","Musky","مسكي","Office / Day","شغل / نهار",2350,"#e8e2d4",["Aldehydes","Bergamot"],["Iris","Rose"],["White musk"],{zayed:6,tagamoa:3,heliopolis:5,smouha:4}],
 ["MM Fine Mist — Velvet Petals","ميست MM — فيلفيت بيتالز","MM Perfumes","Floral","زهري","Daily","يومي",650,"#f0d9a8",["Pear"],["Peony"],["Musk"],{zayed:12,tagamoa:10,heliopolis:9,smouha:8}],
 ["MM Fine Mist — Lavender Dusk","ميست MM — لافندر داسك","MM Perfumes","Fresh","منعش","Daily / Evening","يومي / سهرة",650,"#b8a8d8",["Lavender"],["Iris"],["Vanilla musk"],{zayed:11,tagamoa:9,heliopolis:10,smouha:7}],
 ["MM Body Oil — Fluffy Marshmallow","زيت جسم MM — مارشميلو","MM Perfumes","Gourmand","حلو","Daily / Gift","يومي / هدية",550,"#f3c6d3",["Marshmallow"],["Vanilla"],["Musk"],{zayed:10,tagamoa:8,heliopolis:8,smouha:6}],
 ["Lattafa Perfume Mist Collection","مجموعة ميست لطافة","Lattafa","Fruity","فاكهي","Gift / Daily","هدية / يومي",1450,"#d88aa8",["Fruits"],["Flowers"],["Musk","Vanilla"],{zayed:7,tagamoa:9,heliopolis:6,smouha:5}],
 ["Laverne Gift Set","طقم هدايا لافيرن","Laverne","Oriental","شرقي","Gift","هدية",3900,"#8a5a7a",["Saffron","Rose"],["Oud"],["Amber","Musk"],{zayed:3,tagamoa:4,heliopolis:2,smouha:3}],
 ["Oriental Incense & Musk Selection","تشكيلة بخور ومسك شرقي","MM Selection","Oriental","شرقي","Home / Gift","بيت / هدية",1200,"#6b4a2e",["Incense"],["Rose","Oud"],["Musk","Amber"],{zayed:8,tagamoa:7,heliopolis:9,smouha:7}],
].map((a,i)=>({id:i+1,code:"MM-"+String(i+1).padStart(3,"0"),en:a[0],ar:a[1],brand:a[2],fam:a[3],famAr:a[4],occ:a[5],occAr:a[6],price:a[7],color:a[8],top:a[9],heart:a[10],base:a[11],stock:a[12]}));

const T={
 en:{dir:"ltr",tag:"ALL BRANDED PERFUMERY · AT BEST PRICES",h1:"The Scent Library",sub:"16,694 posts became a catalogue. Now search it like an index — by family, note, occasion, and the branch that actually has it.",search:"Search name, brand, note… (oud, vanilla, Kayali)",all:"All",family:"Family",occasion:"Occasion",branch:"Branch stock",note:"Note",sort:"Sort",featured:"Index order",low:"Price ↑",high:"Price ↓",add:"Add to cart",in:"In stock",out:"Out here",demo:"Demo prices ≈ approximate EGP · illustrated bottles, not brand photos · demo stock",cart:"Cart",checkout:"Checkout",empty:"Your cart is empty.",total:"Total",delivery:"Delivery",free:"Free over 3,000 EGP",notes:"Notes pyramid",top:"Top",heart:"Heart",base:"Base",branches:"Four branches",wa:"WhatsApp orders",lib:"The Index",results:"entries",name:"Full name",email:"Email",phone:"Phone / WhatsApp",address:"Address",city:"City / Governorate",landmark:"Landmark / location note",pay:"Payment",cod:"Cash on delivery",vc:"Vodafone Cash",ip:"InstaPay",card:"Card (demo)",method:"Fulfilment",del:"Home delivery",pick:"Branch pickup",place:"Place order",confirm:"Order confirmed",orderNo:"Order number",again:"Continue browsing",required:"Fill name, phone, address and city.",subtotal:"Subtotal",fee:"Delivery fee",toggle:"العربية"},
 ar:{dir:"rtl",tag:"كل البراندات العالمية · بأفضل الأسعار",h1:"مكتبة العطور",sub:"١٦٬٦٩٤ بوست كانوا هم الكتالوج. دلوقتي دوّري فيه زي الفهرس — بالعيلة، بالنوتة، بالمناسبة، وبالفرع اللي عنده العطر فعلًا.",search:"دوّري بالاسم أو البراند أو النوتة… (عود، فانيليا، كايالي)",all:"الكل",family:"العيلة",occasion:"المناسبة",branch:"متوفر في فرع",note:"النوتة",sort:"ترتيب",featured:"ترتيب الفهرس",low:"السعر ↑",high:"السعر ↓",add:"ضيفي للسلة",in:"متوفر",out:"خلص هنا",demo:"أسعار تجريبية ≈ تقريبية بالجنيه · زجاجات مرسومة للعرض مش صور البراند · مخزون تجريبي",cart:"السلة",checkout:"إتمام الطلب",empty:"سلتك فاضية.",total:"الإجمالي",delivery:"التوصيل",free:"مجاني فوق ٣٬٠٠٠ جنيه",notes:"هرم النوتات",top:"المقدمة",heart:"القلب",base:"القاعدة",branches:"أربعة فروع",wa:"طلبات واتساب",lib:"الفهرس",results:"عطر",name:"الاسم بالكامل",email:"الإيميل",phone:"الموبايل / واتساب",address:"العنوان",city:"المدينة / المحافظة",landmark:"علامة مميزة / ملحوظة موقع",pay:"الدفع",cod:"كاش عند الاستلام",vc:"فودافون كاش",ip:"إنستاباي",card:"كارت (تجريبي)",method:"الاستلام",del:"توصيل للبيت",pick:"استلام من الفرع",place:"تأكيد الطلب",confirm:"تم تأكيد الطلب",orderNo:"رقم الطلب",again:"كمّلي تصفح",required:"املي الاسم والموبايل والعنوان والمدينة.",subtotal:"المجموع الفرعي",fee:"مصاريف التوصيل",toggle:"English"}
};
const fmt=n=>n.toLocaleString("en-EG")+" EGP";
// Arabic search terms for the (English) notes, so عود/فانيليا/مسك find what oud/vanilla/musk find
const NOTE_AR={Pistachio:"فستق بيستاشيو",Bergamot:"برغموت",Gelato:"جيلاتو",Peony:"بيوني فاوانيا",Tonka:"تونكا",Sandalwood:"صندل خشب الصندل","Vanilla orchid":"فانيليا فانيلا",Jasmine:"ياسمين","Brown sugar":"سكر بني",Amber:"عنبر",Musk:"مسك",Saffron:"زعفران",Pear:"كمثرى",Oud:"عود",Rose:"ورد",Cherry:"كرز شيري",Wheat:"قمح",Davana:"دافانا",Cedar:"أرز خشب الأرز",Lavender:"لافندر خزامى",Mandarin:"ماندارين يوسفي","Orange blossom":"زهر البرتقال",Coconut:"جوز الهند كوكو",Peach:"خوخ",Tiare:"تياري",Ylang:"يلانج",Vanilla:"فانيليا فانيلا",Tobacco:"تبغ توباكو",Spices:"توابل",Leather:"جلد",Woods:"أخشاب خشب",Citrus:"حمضيات",Mint:"نعناع",Amberwood:"أمبر وود","Green leaves":"أوراق خضراء",Orange:"برتقال","Black pepper":"فلفل أسود",Iris:"سوسن آيريس",Vetiver:"فيتيفر",Plum:"برقوق",Berries:"توت",Violet:"بنفسج",Patchouli:"باتشولي",Aldehydes:"ألدهيدات","White musk":"مسك أبيض",Marshmallow:"مارشميلو",Fruits:"فواكه",Flowers:"زهور",Incense:"بخور","Vanilla musk":"فانيليا مسك",Apple:"تفاح",Birch:"بتولا",Oakmoss:"طحلب البلوط",Tolu:"تولو","Tolu balsam":"بلسم تولو",Styrax:"ستيراكس"};

export default function Page(){
 const [lang,setLang]=useState("ar"); const t=T[lang]; const ar=lang==="ar";
 const [q,setQ]=useState(""),[fam,setFam]=useState(""),[occ,setOcc]=useState(""),[branch,setBranch]=useState("tagamoa"),[note,setNote]=useState(""),[sort,setSort]=useState("f");
 const [cart,setCart]=useState({}),[open,setOpen]=useState(false),[sel,setSel]=useState(null),[view,setView]=useState("shop"),[order,setOrder]=useState(null);
 const [form,setForm]=useState({name:"",email:"",phone:"",address:"",city:"",landmark:"",pay:"cod",method:"del",branch:"tagamoa"});
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=t.dir},[lang]);
 const fams=[...new Set(P.map(p=>ar?p.famAr:p.fam))], occs=[...new Set(P.flatMap(p=>(ar?p.occAr:p.occ).split(" / ")))];
 const notes=[...new Set(P.flatMap(p=>[...p.top,...p.heart,...p.base]))].sort();
 let list=P.filter(p=>{
   const hay=(p.en+" "+p.ar+" "+p.brand+" "+p.fam+" "+p.famAr+" "+p.occ+" "+p.occAr+" "+[...p.top,...p.heart,...p.base].join(" ")+" "+[...p.top,...p.heart,...p.base].map(n=>NOTE_AR[n]||"").join(" ")).toLowerCase();
   return (!q||hay.includes(q.toLowerCase()))&&(!fam||(ar?p.famAr:p.fam)===fam)&&(!occ||(ar?p.occAr:p.occ).includes(occ))&&(!note||[...p.top,...p.heart,...p.base].includes(note))&&p.stock[branch]>0;
 });
 if(sort==="low")list=[...list].sort((a,b)=>a.price-b.price); if(sort==="high")list=[...list].sort((a,b)=>b.price-a.price);
 const items=Object.entries(cart).map(([id,qty])=>({p:P.find(x=>x.id==id),qty})).filter(x=>x.p);
 const sub=items.reduce((s,x)=>s+x.p.price*x.qty,0), fee=form.method==="pick"||sub>=3000||sub===0?0:90, count=items.reduce((s,x)=>s+x.qty,0);
 const add=id=>setCart(c=>({...c,[id]:(c[id]||0)+1}));
 const place=()=>{ if(!form.name||!form.phone||!form.address||!form.city){alert(t.required);return;}
   setOrder("MM-"+Math.floor(100000+Math.random()*900000)); setView("done"); setCart({}); };
 const Bottle=({p,big})=>(
   <div className={"bottleWrap"+(big?" big":"")} style={{"--c":p.color}} aria-hidden="true">
     <div className="arch"/><div className="bottle"><div className="cap"/><div className="neck"/><div className="glass"><span>{p.code}</span><b>MM</b><i>{p.brand}</i></div></div>
   </div>);
 return <main dir={t.dir} className={ar?"rtl":""}>
  <div className="topbar"><span>{t.tag}</span><span className="hideS">Tax Reg. 582-499-046</span><button onClick={()=>setLang(ar?"en":"ar")}>{t.toggle}</button></div>
  <header>
    <div className="logo"><span className="crown">♛</span><b>MM</b><small>PERFUMES</small></div>
    <nav><a href="#index">{t.lib}</a><a href="#branches">{t.branches}</a><a href="https://wa.me/201115111724" target="_blank">{t.wa}</a></nav>
    <button className="cartBtn" onClick={()=>setOpen(true)}>{t.cart} · {count}</button>
  </header>

  <section className="hero">
    <div><p className="kicker">EST. INDEX · MM-001 → MM-022 · DEMO</p><h1>{t.h1}</h1><p className="sub">{t.sub}</p>
    <div className="stats"><div><b>4</b><span>{t.branches}</span></div><div><b>16,694</b><span>posts → index</span></div><div><b>528K+</b><span>Instagram</span></div></div>
    <p className="demoNote">{t.demo}</p></div>
    <div className="heroShelf">{P.slice(0,3).map(p=><Bottle key={p.id} p={p} big/>)}</div>
  </section>

  <section id="index" className="indexHead"><h2>{t.lib}</h2><span>{list.length} {t.results} · {BRANCHES.find(b=>b.id===branch)[ar?"ar":"en"]}</span></section>
  <section className="filters">
    <input value={q} onChange={e=>setQ(e.target.value)} placeholder={t.search} aria-label="search"/>
    <label>{t.branch}<select value={branch} onChange={e=>setBranch(e.target.value)}>{BRANCHES.map(b=><option key={b.id} value={b.id}>{ar?b.ar:b.en}</option>)}</select></label>
    <label>{t.family}<select value={fam} onChange={e=>setFam(e.target.value)}><option value="">{t.all}</option>{fams.map(f=><option key={f}>{f}</option>)}</select></label>
    <label>{t.occasion}<select value={occ} onChange={e=>setOcc(e.target.value)}><option value="">{t.all}</option>{occs.map(f=><option key={f}>{f}</option>)}</select></label>
    <label>{t.note}<select value={note} onChange={e=>setNote(e.target.value)}><option value="">{t.all}</option>{notes.map(f=><option key={f}>{f}</option>)}</select></label>
    <label>{t.sort}<select value={sort} onChange={e=>setSort(e.target.value)}><option value="f">{t.featured}</option><option value="low">{t.low}</option><option value="high">{t.high}</option></select></label>
  </section>

  <section className="grid">
   {list.map(p=><article key={p.id} className="card">
     <button className="cardTop" onClick={()=>setSel(p)}><Bottle p={p}/></button>
     <div className="ledger"><span>{p.code}</span><span>{ar?p.famAr:p.fam}</span><span>{ar?p.occAr:p.occ}</span></div>
     <h3>{ar?p.ar:p.en}</h3><p className="brand">{p.brand} · {[...p.top,...p.heart].slice(0,3).join(" · ")}</p>
     <p className="stock">{t.in}: {p.stock[branch]} · {BRANCHES.find(b=>b.id===branch)[ar?"ar":"en"]}</p>
     <div className="row"><b>{fmt(p.price)} <small>≈ demo</small></b><button className="add" onClick={()=>add(p.id)}>{t.add}</button></div>
   </article>)}
   {list.length===0&&<p className="empty">{ar?"مفيش نتائج بالمزيج ده — جرّبي فرع أو نوتة تانية.":"No entries match — try another branch or note."}</p>}
  </section>

  <section id="branches" className="branches"><h2>{t.branches}</h2><div className="bGrid">
   {BRANCHES.map((b,i)=><article key={b.id}><span>0{i+1}</span><h3>{ar?b.ar:b.en}</h3><p>{ar?b.addrAr:b.addrEn}</p><a href={"tel:"+b.phone.replace(/\s/g,"")}>{b.phone}</a>
   <button onClick={()=>{setBranch(b.id);document.getElementById("index").scrollIntoView({behavior:"smooth"})}}>{t.branch} →</button></article>)}
  </div></section>

  <footer><b>MM PERFUMES</b><span>{t.tag}</span><a href="https://www.instagram.com/mmperfumes.eg/" target="_blank">@mmperfumes.eg</a><a href="https://wa.me/201115111724" target="_blank">WhatsApp +20 1115111724</a><small>{t.demo}</small></footer>

  {sel&&<div className="overlay" onClick={()=>setSel(null)}><div className="modal" onClick={e=>e.stopPropagation()}>
    <button className="x" onClick={()=>setSel(null)}>×</button><Bottle p={sel} big/>
    <p className="kicker">{sel.code} · {sel.brand}</p><h2>{ar?sel.ar:sel.en}</h2>
    <h4>{t.notes}</h4><div className="pyramid">
      <div><span>{t.top}</span><b>{sel.top.join(" · ")}</b></div><div><span>{t.heart}</span><b>{sel.heart.join(" · ")}</b></div><div><span>{t.base}</span><b>{sel.base.join(" · ")}</b></div>
    </div>
    <div className="stockList">{BRANCHES.map(b=><p key={b.id}><span>{ar?b.ar:b.en}</span><b className={sel.stock[b.id]?"ok":"no"}>{sel.stock[b.id]?t.in+" · "+sel.stock[b.id]:t.out}</b></p>)}</div>
    <div className="row"><b>{fmt(sel.price)} <small>≈ demo</small></b><button className="add" onClick={()=>{add(sel.id);setSel(null);setOpen(true)}}>{t.add}</button></div>
  </div></div>}

  {open&&<div className="overlay" onClick={()=>setOpen(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}>
    <button className="x" onClick={()=>setOpen(false)}>×</button>
    {view==="done"?<div className="done"><span>♛</span><h2>{t.confirm}</h2><p>{t.orderNo}</p><b className="orderNo">{order}</b>
      <p>{form.name} · {form.phone}<br/>{form.method==="pick"?BRANCHES.find(b=>b.id===form.branch)[ar?"ar":"en"]:form.address+", "+form.city}</p>
      <button className="add wide" onClick={()=>{setView("shop");setOpen(false)}}>{t.again}</button></div>
    :view==="checkout"?<div><h2>{t.checkout}</h2>
      <div className="form">
       {[["name",t.name],["email",t.email],["phone",t.phone],["address",t.address],["city",t.city],["landmark",t.landmark]].map(([k,label])=>
        <label key={k}>{label}<input value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} type={k==="email"?"email":k==="phone"?"tel":"text"}/></label>)}
       <label>{t.method}<select value={form.method} onChange={e=>setForm({...form,method:e.target.value})}><option value="del">{t.del}</option><option value="pick">{t.pick}</option></select></label>
       {form.method==="pick"&&<label>{t.branch}<select value={form.branch} onChange={e=>setForm({...form,branch:e.target.value})}>{BRANCHES.map(b=><option key={b.id} value={b.id}>{ar?b.ar:b.en}</option>)}</select></label>}
       <label>{t.pay}<select value={form.pay} onChange={e=>setForm({...form,pay:e.target.value})}><option value="cod">{t.cod}</option><option value="vc">{t.vc}</option><option value="ip">{t.ip}</option><option value="card">{t.card}</option></select></label>
      </div>
      <p className="sum"><span>{t.subtotal}</span><b>{fmt(sub)}</b><span>{t.fee} ({t.free})</span><b>{fmt(fee)}</b><span>{t.total}</span><b>{fmt(sub+fee)}</b></p>
      <button className="add wide" onClick={place}>{t.place} · {fmt(sub+fee)}</button>
      <button className="ghost wide" onClick={()=>setView("shop")}>← {t.cart}</button></div>
    :<div><h2>{t.cart} · {count}</h2>
      {items.length===0?<p>{t.empty}</p>:items.map(({p,qty})=><div className="line" key={p.id}><div><b>{ar?p.ar:p.en}</b><small>{p.code} · {fmt(p.price)}</small></div>
        <div className="qty"><button onClick={()=>setCart(c=>({...c,[p.id]:Math.max(0,qty-1)}))}>−</button><span>{qty}</span><button onClick={()=>add(p.id)}>+</button></div></div>)}
      {items.length>0&&<><p className="sum"><span>{t.subtotal}</span><b>{fmt(sub)}</b><span>{t.delivery}</span><b>{sub>=3000?t.free:fmt(90)}</b></p>
      <button className="add wide" onClick={()=>setView("checkout")}>{t.checkout}</button></>}
    </div>}
  </aside></div>}
  <a className="waFloat" href="https://wa.me/201115111724" target="_blank" aria-label="WhatsApp">WhatsApp</a>
 </main>;
}
