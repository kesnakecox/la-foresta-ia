import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════
// PROFILES — User-centric with pre-built matches
// ═══════════════════════════════════════════════════
const PROFILES = [
  {
    id: "mama", icon: "👩‍👧‍👦", color: "#FF6B6B",
    frase: "Soy mamá y necesito una tercera corrida para llevar a los niños",
    objetivo: "Seguridad absoluta y espacio modular",
    qs: [
      { q: "¿Cuántos hijos viajan habitualmente?", k: "hijos", o: ["1-2", "3", "4 o más"] },
      { q: "¿Conduce de noche con frecuencia?", k: "noche", o: ["Sí, a diario", "Ocasionalmente", "Rara vez"] },
      { q: "¿Rango de inversión?", k: "inv", o: ["< $15M", "$15M–$25M", "$25M–$35M", "> $35M"] },
    ],
    match: [
      { marca: "Toyota", modelo: "Highlander", años: "2020–2024", precio: 28000000, score: 95, tipo: "SUV 7 plazas",
        veredicto: "Máquina diseñada para el maltrato diario del colegio sin fallar. Mantiene valor de reventa porque en Chile todos buscan estos modelos usados. ISOFIX en 2da y 3ra fila, LED de fábrica y maletero real incluso con la tercera corrida activa." },
      { marca: "Honda", modelo: "Pilot", años: "2019–2024", precio: 26000000, score: 92, tipo: "SUV 8 plazas",
        veredicto: "Ocho plazas reales con acceso fácil a la tercera fila. Motor V6 probado, transmisión confiable y un historial de cero recalls graves en Chile. El interior resiste niños sin deteriorarse." },
      { marca: "Kia", modelo: "Sorento", años: "2021–2024", precio: 22000000, score: 88, tipo: "SUV 7 plazas",
        veredicto: "La mejor relación equipo/precio del segmento. Viene full LED, cámara 360° y ADAS completo incluso en versiones intermedias. Garantía de 7 años le da tranquilidad absoluta." },
      { marca: "Hyundai", modelo: "Santa Fe", años: "2021–2024", precio: 23000000, score: 87, tipo: "SUV 7 plazas",
        veredicto: "Plataforma compartida con Sorento pero con acabados más premium. Excelente insonorización para rutas largas con niños. Consumo contenido para su tamaño." },
      { marca: "Kia", modelo: "Carnival", años: "2021–2024", precio: 25000000, score: 85, tipo: "Minivan",
        veredicto: "Si necesita espacio real, nada le gana. Puertas correderas para estacionamientos estrechos, butacas individuales en 2da fila y maletero gigante. No es un SUV, pero es la opción más inteligente para familias grandes." },
    ],
    cacho: { marca: "Dodge Journey", razon: "Muchas fallas eléctricas reportadas en Chile y el espacio de maleta desaparece completamente con la tercera fila puesta. Depreciación agresiva y repuestos cada vez más difíciles de conseguir." },
    pri: "ISOFIX,3ra_corrida,LED,bajo_consumo,seguridad_activa,maletero_real", dk: "Sin ISOFIX, <5 plazas reales, consumo alto, sin ESP",
  },
  {
    id: "uni", icon: "🎓", color: "#7209B7",
    frase: "Soy universitario, es mi primer auto y quiero que sea fácil de estacionar y gaste poco",
    objetivo: "Maniobrabilidad y economía operativa",
    qs: [
      { q: "¿Es su primer vehículo?", k: "primero", o: ["Sí, el primero", "Cambio de citycar"] },
      { q: "¿Qué prioriza más?", k: "prio", o: ["Bajo consumo", "Conectividad (CarPlay)", "Diseño", "Seguridad"] },
      { q: "¿Presupuesto máximo?", k: "inv", o: ["< $5M", "$5M–$8M", "$8M–$12M", "> $12M"] },
    ],
    match: [
      { marca: "Suzuki", modelo: "Swift", años: "2018–2024", precio: 7500000, score: 96, tipo: "Hatchback",
        veredicto: "El estándar de oro para jóvenes. Mecánica simple, repuestos en cada esquina y se estaciona donde sea. Consume menos de 6L/100km en ciudad. Lo vas a poder vender mañana al mismo precio." },
      { marca: "Mazda", modelo: "2", años: "2019–2024", precio: 8500000, score: 93, tipo: "Hatchback",
        veredicto: "Diseño que no parece auto de entrada. Interior premium para su segmento, excelente dirección y consumo bajo. Mazda tiene la mejor red de servicio técnico en Chile para autos compactos." },
      { marca: "Toyota", modelo: "Yaris", años: "2018–2024", precio: 8000000, score: 91, tipo: "Hatchback/Sedán",
        veredicto: "El Toyota más accesible con toda la confiabilidad de la marca. Valor de reventa imbatible. No tiene el diseño más emocionante, pero es una inversión segura que no le va a fallar." },
      { marca: "Hyundai", modelo: "i20", años: "2020–2024", precio: 8200000, score: 88, tipo: "Hatchback",
        veredicto: "Conectividad completa de serie (CarPlay + Android Auto), diseño moderno y garantía extendida. Muy buen primer auto para quien quiere tecnología sin pagar premium." },
      { marca: "Kia", modelo: "Morning", años: "2019–2024", precio: 5500000, score: 82, tipo: "Citycar",
        veredicto: "Si el presupuesto es ajustado, es la opción más práctica. Consume nada, cabe en cualquier estacionamiento y tiene mejor equipamiento que su competencia directa." },
    ],
    cacho: { marca: "Cualquier marca de lujo con más de 12 años", razon: "Lo que ahorra en bencina lo gasta en el primer paso por el taller. Un BMW Serie 3 del 2010 puede costar $4M pero la primera reparación seria le sale $1.5M. Es una trampa de costos ocultos." },
    pri: "bajo_consumo,bajo_seguro,CarPlay,maniobrabilidad,repuestos_locales", dk: "Seguro caro, mantención alta, sin conectividad",
  },
  {
    id: "exec", icon: "🏛️", color: "#4361EE",
    frase: "Soy ejecutivo y busco un auto cómodo para el taco y de buena presencia",
    objetivo: "Insonorización y estatus sin complicaciones",
    qs: [
      { q: "¿Qué imagen necesita proyectar?", k: "img", o: ["Lujo discreto", "Presencia ejecutiva", "Innovación"] },
      { q: "¿Prioriza marca alemana?", k: "ale", o: ["Exclusivamente", "Prefiero pero flexible", "No determinante"] },
      { q: "¿Rango de inversión?", k: "inv", o: ["$20M–$35M", "$35M–$50M", "$50M–$70M", "> $70M"] },
    ],
    match: [
      { marca: "Volvo", modelo: "XC60", años: "2020–2024", precio: 35000000, score: 94, tipo: "SUV Premium",
        veredicto: "El lujo sueco es el más inteligente en Chile. Ofrece el confort del taco con una fiabilidad que las marcas alemanas a veces envidian. Insonorización de primer nivel, asientos ortopédicos y el sistema de seguridad más avanzado del mercado." },
      { marca: "Lexus", modelo: "RX", años: "2020–2024", precio: 38000000, score: 93, tipo: "SUV Premium",
        veredicto: "El lujo japonés con mantención Toyota. Silencio de cabina excepcional, acabados impecables y cero sorpresas en el taller. En Santiago, es la opción más racional para quien quiere premium sin dolores de cabeza." },
      { marca: "BMW", modelo: "X3", años: "2021–2024", precio: 33000000, score: 85, tipo: "SUV Premium",
        veredicto: "Dinámica de conducción superior al resto. Si disfruta manejar, ningún otro SUV premium se le acerca. Considere mantención en concesionario oficial para proteger la inversión." },
      { marca: "Mercedes-Benz", modelo: "GLC", años: "2020–2024", precio: 36000000, score: 84, tipo: "SUV Premium",
        veredicto: "Interior con el mejor diseño y materiales del segmento. Sistema MBUX intuitivo. Presencia ejecutiva indiscutible. Evalúe cuidadosamente el historial de mantenciones." },
      { marca: "Audi", modelo: "Q5", años: "2021–2024", precio: 34000000, score: 83, tipo: "SUV Premium",
        veredicto: "Tracción quattro impecable y diseño contenido que envejece bien. El interior es el más tecnológico. Buena opción si valora la discreción sobre la ostentación." },
    ],
    cacho: { marca: "Land Rover usado", razon: "Precioso para la foto, pero una pesadilla de sensores en el tráfico de Santiago. Los costos de mantención post-garantía son los más altos del segmento. Un Discovery Sport de 5 años puede costar más en taller que un Volvo nuevo en leasing." },
    pri: "insonorización,premium,ADAS,cuero,confort_tráfico", dk: "Alta mantención, baja confiabilidad, sin prestigio",
  },
  {
    id: "campo", icon: "⛰️", color: "#606C38",
    frase: "Trabajo en el campo, necesito llevar herramientas y un auto que sea carne de perro",
    objetivo: "Tracción real, resistencia al polvo y durabilidad de materiales",
    qs: [
      { q: "¿Tipo de terreno habitual?", k: "ter", o: ["Tierra rural", "Campo y cerros", "Barro frecuente"] },
      { q: "¿Necesita caja de carga?", k: "caja", o: ["Pick-up indispensable", "SUV con tracción", "Van cerrada"] },
      { q: "¿Rango de inversión?", k: "inv", o: ["< $12M", "$12M–$20M", "$20M–$30M", "> $30M"] },
    ],
    match: [
      { marca: "Toyota", modelo: "Hilux", años: "2018–2024", precio: 22000000, score: 98, tipo: "Pick-up 4x4",
        veredicto: "No hay discusión. Es un activo que puede vender mañana mismo si necesita liquidez. Aguanta el trabajo pesado sin mancharse. Motor diésel probado, repuestos en cada pueblo de Chile y valor de reventa que desafía la lógica." },
      { marca: "Mitsubishi", modelo: "L200", años: "2019–2024", precio: 18000000, score: 91, tipo: "Pick-up 4x4",
        veredicto: "La alternativa más inteligente a la Hilux. Super Select 4WD es el mejor sistema de tracción del segmento. Precio de entrada más bajo con equipamiento competitivo. Excelente torque desde bajas RPM." },
      { marca: "Ford", modelo: "Ranger", años: "2020–2024", precio: 20000000, score: 87, tipo: "Pick-up 4x4",
        veredicto: "Motor bi-turbo con potencia de sobra. Caja de carga la más grande del segmento. Interior más refinado que la competencia japonesa. Considere la red de servicio en su zona." },
      { marca: "Nissan", modelo: "Navara", años: "2019–2024", precio: 17000000, score: 84, tipo: "Pick-up 4x4",
        veredicto: "Suspensión multilink trasera que le da un confort superior en ruta. Buena opción si divide su tiempo entre campo y carretera. Precio competitivo." },
      { marca: "Toyota", modelo: "Fortuner", años: "2019–2024", precio: 24000000, score: 82, tipo: "SUV 4x4",
        veredicto: "Si necesita capacidad off-road con cabina cerrada para 7 pasajeros. Misma mecánica Hilux con carrocería SUV. Ideal si lleva familia al campo." },
    ],
    cacho: { marca: "Pick-ups chinas de marcas nuevas", razon: "Para el rigor del agro chileno, aún no tienen la prueba del tiempo que tienen las japonesas. Sin red de servicio rural, repuestos con semanas de espera y valor de reventa que cae en picada. En 3 años puede perder el 50% de la inversión." },
    pri: "torque,4x4,despeje,caja_carga,mecánica_simple,repuestos_rurales", dk: "Tracción simple, electrónica compleja, sin repuestos",
  },
  {
    id: "smart", icon: "📊", color: "#F4A261",
    frase: "Quiero comprar inteligente: un auto que no pierda plata y pueda vender rápido",
    objetivo: "Máximo retorno, alta liquidez y depreciación absorbida",
    qs: [
      { q: "¿Objetivo de la compra?", k: "obj", o: ["Uso personal + reventa", "Inversión pura", "Lujo a buen precio"] },
      { q: "¿Antigüedad máxima?", k: "edad", o: ["2 años", "2–4 años", "4–6 años", "Sin límite"] },
      { q: "¿Rango de inversión?", k: "inv", o: ["$8M–$15M", "$15M–$25M", "$25M–$35M", "> $35M"] },
    ],
    match: [
      { marca: "Toyota", modelo: "RAV4", años: "2021–2023", precio: 20000000, score: 95, tipo: "SUV Compacto",
        veredicto: "El activo más líquido del mercado chileno. Un RAV4 de 2 años pierde apenas un 8% de valor. Colores neutros (blanco, gris) se venden en menos de una semana. Es como tener el dinero en el banco, pero con ruedas." },
      { marca: "Hyundai", modelo: "Tucson", años: "2021–2023", precio: 17000000, score: 92, tipo: "SUV Compacto",
        veredicto: "Diseño que rompió el molde y generó lista de espera. Los modelos usados se venden sobre tabla. Garantía de 7 años transferible le da ventaja competitiva en la reventa." },
      { marca: "Subaru", modelo: "Forester", años: "2020–2023", precio: 18000000, score: 89, tipo: "SUV AWD",
        veredicto: "AWD simétrico de serie en todas las versiones. Comunidad de dueños fiel que mantiene la demanda alta. Motor boxer confiable con historial limpio en Chile." },
      { marca: "Kia", modelo: "Sportage", años: "2022–2024", precio: 16500000, score: 87, tipo: "SUV Compacto",
        veredicto: "Nuevo diseño con equipamiento de segmento superior. Relación precio/equipamiento imbatible. La generación actual está siendo muy bien recibida en reventa." },
      { marca: "Toyota", modelo: "Corolla Cross", años: "2022–2024", precio: 18500000, score: 86, tipo: "SUV Compacto",
        veredicto: "Toyota + formato SUV = liquidez garantizada. Versión híbrida disponible para quienes buscan eficiencia. Mantiene valor como todo Toyota." },
    ],
    cacho: { marca: "Cualquier auto con prenda vigente o color poco comercial", razon: "Un vehículo con prenda puede tener problemas legales que le impidan transferir. Los colores como rojo, naranja o verde reducen el universo de compradores un 60%. Siempre blanco, gris o negro para máxima liquidez." },
    pri: "liquidez,depreciación_baja,tier1,único_dueño,colores_neutros", dk: "Prenda vigente, múltiples dueños, color no comercial, sin historial",
  },
];

const EXTRA = ["Papá del equipo ⚽","Familia aventurera 🏔️","Nido vacío 🏡","Abuelo activo 👴","Emprendedora 💼","Minero 7×7 ⛏️","Vendedor en ruta 🛣️","Médico de guardia 🏥","Arquitecto de obra 📐","Techie / Gamer 🎮","Profesional joven 👩‍💻","Surfista / Deportista 🏄","Eco-consciente 🌿","Coleccionista 🏆","Track day 🏁","Nómada digital 💻","Compra ultra segura 🛡️","Lujo discreto 🏙️","Zona rural 🌄","Amante de mascotas 🐕","Seguridad total 🦺","Jubilado activo 🛤️","Ex-uso médico 🩺","Visionario tech 🔮","Uber / App 🚗"];

const BR={"Toyota":1,"Subaru":1,"Hyundai":1,"Kia":1,"Honda":1,"Mazda":1,"Suzuki":1,"Mitsubishi":1,"Nissan":1,"Ford":2,"Volkswagen":2,"Volvo":2,"Chevrolet":2,"BMW":2,"Mercedes-Benz":2,"Audi":2,"Peugeot":2,"Citroën":2,"Renault":2,"MINI":2,"Jeep":2,"Fiat":2,"Skoda":2,"RAM":2,"Land Rover":2,"Porsche":2,"Lexus":2,"Jaguar":2,"Dodge":2,"MG":3,"Chery":3,"JAC":3,"Great Wall":3,"BYD":3,"BAIC":3,"Changan":3,"Geely":3,"Haval":3,"DFSK":3,"Maxus":3,"Jetour":3};
const $=n=>!n&&n!==0?"–":"$"+Math.round(n).toLocaleString("es-CL");
const Y=new Date().getFullYear();
const BL="#0066FF",GR="#00C853";

// STORAGE
async function saveR(d){try{const id="r_"+Date.now();const e={...d,id,status:"pending",ts:new Date().toISOString(),notes:"",found:[]};await window.storage.set("r:"+id,JSON.stringify(e),true);const r=await window.storage.get("ridx").catch(()=>null);const x=r?JSON.parse(r.value):[];x.unshift(id);await window.storage.set("ridx",JSON.stringify(x),true);return id;}catch{return null;}}
async function loadR(){try{const r=await window.storage.get("ridx").catch(()=>null);if(!r)return[];const x=JSON.parse(r.value),o=[];for(const id of x){try{const d=await window.storage.get("r:"+id);if(d)o.push(JSON.parse(d.value));}catch{}}return o;}catch{return[];}}
async function updR(id,u){try{const r=await window.storage.get("r:"+id);if(!r)return;await window.storage.set("r:"+id,JSON.stringify({...JSON.parse(r.value),...u}),true);}catch{}}

// SCORE PROMPT
function sP(p,ans,v){const a=Object.entries(ans).map(([k,v])=>`${k}:${v}`).join("\n"),km=parseInt(v.km.replace(/\D/g,"")),pr=parseInt(v.precio.replace(/\D/g,"")),age=Y-parseInt(v.año);
return{sys:`Motor Confidence Score de LA FORESTA.ia. Tono formal. "Usted".

3 MOTORES:
A. EVIDENCIA (30pts): <10 fotos=-20. <5=-30. Consistencia KM/desgaste. Entorno venta.
B. NLP (30pts): Red: "conversable","prenda","al día","solo entendidos","urgente","detalles estéticos". Green: "único dueño","dos llaves","alfombras originales","manuales fábrica","mantenciones timbradas".
C. MERCADO (40pts): >15% bajo=estafa. >15% sobre=sobreprecio. KM/año 18k. >25k castigo. <5k alerta. T1=Japón/Corea. T2=Europa. T3=China -20%.

ESTÁNDAR ORO: Patente visible, fotos DOT+motor+libro, descripción técnica no emocional.
PERFIL: "${p.frase}" — ${p.pri}. Dealbreakers: ${p.dk}. Respuestas: ${a}

JSON sin backticks:
{"confidence":0-100,"vision":{"score":0-30,"obs":[]},"nlp":{"score":0-30,"red":[],"green":[]},"market":{"score":0-40,"precio":CLP,"rango":{"min":CLP,"max":CLP},"desv":"","km_año":N,"km_st":"Normal|Elevado|Sospechoso"},"gold":{"score":0-100,"falta":[]},"fit":0-100,"tier":"Tier 1/2/3","calif":"Excelente|Buena|Aceptable|No recomendado","rec":"Avanzar|Negociar|Alternativa|Descartar","veredicto":"","revisar":[],"mant":CLP,"dep":"%","analisis":"5 líneas formal","alt":"","cuota48":CLP,"compat":[],"incompat":[],"versus":{"ideal":"","evaluado":"","pro_ideal":"","pro_eval":""}}`,
usr:`${v.marca} ${v.modelo} ${v.año}, ${km.toLocaleString()}km, ${$(pr)}, ${v.combustible}, ${v.trans}. Edad:${age}. KM/año:${Math.round(km/Math.max(1,age))}. Tier:${BR[v.marca]?"T"+BR[v.marca]:"N/C"}. Fotos:${v.fotos||"?"}. ${v.desc?"Aviso: "+v.desc:""}`};}

// ═══ COMPONENTS ═══
const ScoreRing=({val,size=130})=>{const r=(size-18)/2,c=2*Math.PI*r,o=c-(val/100)*c,cl=val>=70?GR:val>=45?"#FFC107":"#F44336";
return<div style={{position:"relative",width:size,height:size}}><svg width={size} height={size}><circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#F5F5F5" strokeWidth="10"/><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={cl} strokeWidth="10" strokeDasharray={c} strokeDashoffset={o} strokeLinecap="round" style={{transform:"rotate(-90deg)",transformOrigin:"center",transition:"all 1s cubic-bezier(.4,0,.2,1)"}}/></svg><div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:36,fontWeight:900,color:"#111"}}>{val}</span><span style={{fontSize:11,color:"#999",fontWeight:600}}>de 100</span></div></div>;};
const Arc=({val,max,color,label})=>{const r=24,c=Math.PI*r,o=c-(val/max)*c;return<div style={{textAlign:"center"}}><svg width={56} height={36} viewBox="0 0 56 36"><path d="M 4 32 A 24 24 0 0 1 52 32" fill="none" stroke="#F0F0F0" strokeWidth="5" strokeLinecap="round"/><path d="M 4 32 A 24 24 0 0 1 52 32" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={o} style={{transition:"all 1s"}}/></svg><div style={{marginTop:-2,fontSize:14,fontWeight:800}}>{val}<span style={{fontSize:10,color:"#BBB"}}>/{max}</span></div><div style={{fontSize:9,color:"#999",letterSpacing:1,textTransform:"uppercase",fontWeight:700}}>{label}</div></div>;};
const Tag=({t,type})=>{const m={g:{bg:"#E8F5E9",c:"#2E7D32"},r:{bg:"#FFEBEE",c:"#C62828"},y:{bg:"#FFF8E1",c:"#F57F17"},b:{bg:"#E3F2FD",c:"#1565C0"},n:{bg:"#F5F5F5",c:"#616161"}}[type]||{bg:"#F5F5F5",c:"#616161"};return<span style={{display:"inline-flex",padding:"3px 10px",borderRadius:20,background:m.bg,color:m.c,fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{t}</span>;};

// ═══ APP ═══
export default function App(){
  const[view,setView]=useState("c");
  const[step,setStep]=useState("land");
  const[prof,setProf]=useState(null);
  const[ans,setAns]=useState({});
  const[qi,setQi]=useState(0);
  const[showExtra,setShowExtra]=useState(false);
  const[selCar,setSelCar]=useState(null);
  const[v,setV]=useState({marca:"",modelo:"",año:"",km:"",precio:"",combustible:"Bencina",trans:"Automática",desc:"",fotos:""});
  const[res,setRes]=useState(null);
  const[err,setErr]=useState("");
  const[vis,setVis]=useState(false);
  const[lead,setLead]=useState({nombre:"",email:"",tel:"",notas:""});
  const[sid,setSid]=useState(null);
  const[reqs,setReqs]=useState([]);
  const[selReq,setSelReq]=useState(null);
  const[aNote,setANote]=useState("");
  const[aVeh,setAVeh]=useState("");
  const[aFilt,setAFilt]=useState("all");
  const[aSearch,setASearch]=useState("");
  const[ld,setLd]=useState(false);
  const top=useRef(null);const rr=useRef(null);
  const go=()=>setTimeout(()=>top.current?.scrollIntoView({behavior:"smooth"}),80);
  const reset=()=>{setStep("land");setProf(null);setRes(null);setVis(false);setAns({});setQi(0);setSelCar(null);setV({marca:"",modelo:"",año:"",km:"",precio:"",combustible:"Bencina",trans:"Automática",desc:"",fotos:""});setErr("");setLead({nombre:"",email:"",tel:"",notas:""});setSid(null);go();};

  const analyze=async()=>{setErr("");if(!v.marca||!v.modelo||!v.año||!v.km||!v.precio){setErr("Complete los campos obligatorios.");return;}setLd(true);setStep("load");go();const{sys,usr}=sP(prof,ans,v);try{const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1500,system:sys,messages:[{role:"user",content:usr}]})});const d=await r.json();setRes(JSON.parse((d.content?.map(b=>b.text||"").join("")||"").replace(/```json|```/g,"").trim()));setStep("result");setVis(false);setTimeout(()=>setVis(true),80);setTimeout(()=>rr.current?.scrollIntoView({behavior:"smooth",block:"start"}),200);}catch{setErr("Error. Intente nuevamente.");setStep("form");}setLd(false);};

  const submitLead=async()=>{if(!lead.nombre||!lead.tel){setErr("Nombre y teléfono requeridos.");return;}setErr("");const id=await saveR({cliente:lead,perfil:{id:prof.id,frase:prof.frase,icon:prof.icon},resp:ans,recs:prof.match,eval:res?{...v,res}:null,selCar});setSid(id);setStep("done");go();};

  useEffect(()=>{if(view==="a")(async()=>setReqs(await loadR()))();},[view]);
  const stC={pending:{bg:"#FFF8E1",c:"#F57F17",l:"Pendiente"},searching:{bg:"#E3F2FD",c:"#1565C0",l:"Buscando"},found:{bg:"#E8F5E9",c:"#2E7D32",l:"Encontrado"},contacted:{bg:"#F3E5F5",c:"#7B1FA2",l:"Contactado"},closed:{bg:"#F5F5F5",c:"#757575",l:"Cerrado"}};
  const fR=reqs.filter(r=>(aFilt==="all"||r.status===aFilt)&&(!aSearch||(r.cliente?.nombre||"").toLowerCase().includes(aSearch.toLowerCase())));

  const IS={width:"100%",padding:"12px 16px",background:"#FAFAFA",border:"1.5px solid #E0E0E0",borderRadius:10,color:"#111",fontSize:14,fontFamily:"'Montserrat',sans-serif",outline:"none",boxSizing:"border-box"};
  const LB={display:"block",fontSize:11,color:"#999",fontWeight:700,letterSpacing:1,textTransform:"uppercase",marginBottom:6};
  const brands=Object.keys(BR).sort();

  return(
  <div style={{minHeight:"100vh",background:"#FFF",fontFamily:"'Montserrat',sans-serif",color:"#111"}}>
    <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');input:focus,select:focus,textarea:focus{border-color:${BL}!important}input::placeholder,textarea::placeholder{color:#CCC}@keyframes fu{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@keyframes spin{to{transform:rotate(360deg)}}::selection{background:#BBDEFB}option{background:#FFF}`}</style>
    <div ref={top}/>

    {/* NAV */}
    <nav style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 32px",maxWidth:1060,margin:"0 auto",borderBottom:"1.5px solid #F5F5F5"}}>
      <div onClick={()=>{if(view==="a")setSelReq(null);else reset();}} style={{cursor:"pointer",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:32,height:32,borderRadius:10,background:BL,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#FFF",fontSize:15,fontWeight:900}}>F</span></div>
        <span style={{fontSize:18,fontWeight:900,letterSpacing:-0.5}}>LA FORESTA<span style={{color:BL}}>.ia</span></span>
      </div>
      <div style={{display:"flex",gap:6}}>
        {view==="c"&&step!=="land"&&<button onClick={reset} style={{all:"unset",cursor:"pointer",fontSize:12,color:"#999",fontWeight:600,padding:"6px 14px",borderRadius:8,border:"1.5px solid #E8E8E8"}}>← Inicio</button>}
        <button onClick={()=>{if(view==="c"){setView("a");setSelReq(null);}else{setView("c");reset();}}} style={{all:"unset",cursor:"pointer",fontSize:10,color:"#AAA",padding:"6px 12px",borderRadius:8,border:"1.5px solid #E8E8E8",fontWeight:800,letterSpacing:.5}}>{view==="c"?"ADMIN":"PÚBLICO"}</button>
      </div>
    </nav>

    {view==="c"&&(
    <div style={{maxWidth:840,margin:"0 auto",padding:"0 24px 60px"}}>

      {/* ═══ LANDING ═══ */}
      {step==="land"&&(
        <div style={{animation:"fu .5s"}}>
          <div style={{textAlign:"center",padding:"52px 0 36px"}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 14px 4px 8px",borderRadius:20,border:`1.5px solid ${BL}20`,marginBottom:18}}>
              <span style={{width:8,height:8,borderRadius:"50%",background:GR}}/><span style={{fontSize:10,color:BL,fontWeight:800,letterSpacing:1,textTransform:"uppercase"}}>Confidence Score™ — 3 motores de análisis</span>
            </div>
            <h1 style={{fontSize:"clamp(32px,5vw,50px)",fontWeight:900,margin:"0 0 14px",lineHeight:1.08,letterSpacing:-2}}>Más que su auto,<br/><span style={{color:BL}}>su confianza.</span></h1>
            <p style={{fontSize:15,color:"#888",maxWidth:480,margin:"0 auto",lineHeight:1.65}}>Cuéntenos quién es usted. Le diremos exactamente qué comprar, qué evitar y por qué.</p>
          </div>

          {/* PROFILE BUTTONS */}
          <p style={{fontSize:10,color:"#BBB",fontWeight:800,letterSpacing:2,textTransform:"uppercase",marginBottom:14}}>¿Cuál es su situación?</p>
          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
            {PROFILES.map((p,i)=>(
              <button key={p.id} onClick={()=>{setProf(p);setAns({});setQi(0);setStep("qs");go();}} style={{all:"unset",cursor:"pointer",display:"flex",alignItems:"center",gap:16,padding:"20px 22px",borderRadius:16,background:"#FFF",border:"1.5px solid #F0F0F0",transition:"all .3s",boxSizing:"border-box",animation:`fu .4s ${i*.06}s ease both`}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=p.color;e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 12px 32px ${p.color}12`}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="#F0F0F0";e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none"}}
              >
                <div style={{width:48,height:48,borderRadius:14,background:`${p.color}10`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><span style={{fontSize:24}}>{p.icon}</span></div>
                <div style={{flex:1,textAlign:"left"}}>
                  <p style={{margin:"0 0 3px",fontSize:15,fontWeight:800,letterSpacing:-0.3,lineHeight:1.3}}>"{p.frase}"</p>
                  <p style={{margin:0,fontSize:12,color:"#AAA"}}>{p.objetivo}</p>
                </div>
                <span style={{color:"#DDD",fontSize:18}}>→</span>
              </button>
            ))}
          </div>

          {!showExtra?<button onClick={()=>setShowExtra(true)} style={{all:"unset",cursor:"pointer",display:"block",width:"100%",textAlign:"center",padding:12,borderRadius:12,border:"1.5px dashed #E0E0E0",color:"#CCC",fontSize:12,fontWeight:700}} onMouseEnter={e=>{e.target.style.color=BL;e.target.style.borderColor=BL}} onMouseLeave={e=>{e.target.style.color="#CCC";e.target.style.borderColor="#E0E0E0"}}>25 perfiles adicionales (próximamente) →</button>:
          <div style={{animation:"fu .3s",display:"flex",flexWrap:"wrap",gap:6}}>{EXTRA.map((e,i)=><span key={i} style={{padding:"6px 12px",borderRadius:10,border:"1.5px solid #F0F0F0",fontSize:11,fontWeight:600,color:"#999"}}>{e}</span>)}</div>}

          {/* 3 Engines + Gold Standard */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginTop:32,marginBottom:12}}>
            {[["👁️","Evidencia Visual","Fotos, desgaste, entorno","30 pts"],["📝","Análisis NLP","Red flags, green flags","30 pts"],["📈","Mercado","Precio, KM/año, liquidez","40 pts"]].map(([ic,t,d,pts])=>(
              <div key={t} style={{padding:"18px",borderRadius:12,border:"1.5px solid #F0F0F0"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{fontSize:18}}>{ic}</span><span style={{fontSize:9,fontWeight:800,color:BL,background:`${BL}08`,padding:"2px 8px",borderRadius:8}}>{pts}</span></div>
                <p style={{margin:"0 0 2px",fontSize:13,fontWeight:800}}>{t}</p><p style={{margin:0,fontSize:11,color:"#AAA",lineHeight:1.4}}>{d}</p>
              </div>
            ))}
          </div>
          <div style={{padding:"18px 22px",borderRadius:12,background:"#111",color:"#FFF"}}>
            <p style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",color:GR,fontWeight:900,margin:"0 0 8px"}}>Estándar de Oro — Publicación de 100 puntos</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
              {[["Patente visible","Historial de multas y revisiones"],["Fotos detalle","DOT neumáticos, motor, libro mantenciones"],["Descripción técnica","KM exacto, servicios, procedencia"]].map(([t,d])=>(
                <div key={t}><p style={{margin:"0 0 2px",fontSize:12,fontWeight:800}}>{t}</p><p style={{margin:0,fontSize:10,color:"#888",lineHeight:1.4}}>{d}</p></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* QUESTIONS */}
      {step==="qs"&&prof&&(
        <div style={{maxWidth:520,margin:"0 auto",animation:"fu .4s",paddingTop:28}}>
          <div style={{padding:"14px 18px",borderRadius:12,background:`${prof.color}06`,border:`1.5px solid ${prof.color}18`,marginBottom:20}}>
            <p style={{margin:0,fontSize:14,fontWeight:800,color:prof.color}}>"{prof.frase}"</p>
            <p style={{margin:"4px 0 0",fontSize:12,color:"#AAA"}}>Objetivo: {prof.objetivo}</p>
          </div>
          <div style={{display:"flex",gap:4,marginBottom:20}}>{prof.qs.map((_,i)=><div key={i} style={{flex:1,height:4,borderRadius:2,background:i<=qi?BL:"#F0F0F0",transition:"background .3s"}}/>)}</div>
          <div key={qi} style={{animation:"fu .25s"}}>
            <p style={{fontSize:10,color:"#BBB",fontWeight:800,letterSpacing:1.5,textTransform:"uppercase",marginBottom:6}}>Pregunta {qi+1} de {prof.qs.length}</p>
            <h3 style={{fontSize:19,fontWeight:800,margin:"0 0 18px",letterSpacing:-0.3}}>{prof.qs[qi].q}</h3>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {prof.qs[qi].o.map(o=>(
                <button key={o} onClick={()=>{const n={...ans,[prof.qs[qi].k]:o};setAns(n);if(qi<prof.qs.length-1)setQi(qi+1);else{setAns(n);setStep("match");go();}}} style={{all:"unset",cursor:"pointer",padding:"14px 18px",borderRadius:12,background:"#FFF",border:"1.5px solid #F0F0F0",fontSize:14,fontWeight:500,transition:"all .2s"}}
                  onMouseEnter={e=>{e.target.style.borderColor=BL;e.target.style.background="#F8FBFF"}}
                  onMouseLeave={e=>{e.target.style.borderColor="#F0F0F0";e.target.style.background="#FFF"}}
                >{o}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MATCHES (pre-built) */}
      {step==="match"&&prof&&(
        <div style={{maxWidth:660,margin:"0 auto",paddingTop:24,animation:"fu .4s"}}>
          <div style={{padding:"10px 14px",borderRadius:8,background:`${prof.color}06`,border:`1.5px solid ${prof.color}15`,marginBottom:16,display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:18}}>{prof.icon}</span>
            <span style={{fontSize:12,fontWeight:800,color:prof.color}}>"{prof.frase}"</span>
          </div>

          <h2 style={{fontSize:22,fontWeight:900,margin:"0 0 4px",letterSpacing:-0.5}}>El Match — Vehículos recomendados</h2>
          <p style={{fontSize:13,color:"#999",margin:"0 0 20px"}}>Seleccione uno para calcular su Confidence Score con datos reales del aviso.</p>

          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:16}}>
            {prof.match.map((c,i)=>(
              <button key={i} onClick={()=>{setSelCar(c);setV(p=>({...p,marca:c.marca,modelo:c.modelo}));setStep("form");go();}} style={{all:"unset",cursor:"pointer",padding:"18px 20px",borderRadius:14,background:"#FFF",border:"1.5px solid #F0F0F0",transition:"all .25s",width:"100%",boxSizing:"border-box",animation:`fu .3s ${i*.05}s ease both`}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=BL;e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,.06)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="#F0F0F0";e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none"}}
              >
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                  <div>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}>
                      <span style={{fontSize:16,fontWeight:900}}>{c.marca} {c.modelo}</span>
                      <span style={{padding:"2px 8px",borderRadius:8,background:c.score>=90?"#E8F5E9":c.score>=80?"#FFF8E1":"#F5F5F5",color:c.score>=90?"#2E7D32":c.score>=80?"#F57F17":"#757575",fontSize:10,fontWeight:800}}>Match {c.score}%</span>
                    </div>
                    <p style={{margin:0,fontSize:11,color:"#BBB"}}>{c.años} · {c.tipo} · Ref: {$(c.precio)}</p>
                  </div>
                  <span style={{color:"#DDD",fontSize:16}}>→</span>
                </div>
                <p style={{margin:0,fontSize:12,color:"#666",lineHeight:1.55}}>{c.veredicto}</p>
              </button>
            ))}
          </div>

          {/* EL CACHO */}
          <div style={{padding:"16px 20px",borderRadius:14,background:"#FFF5F5",border:"1.5px solid #FFCDD2",marginBottom:16}}>
            <p style={{fontSize:10,fontWeight:900,letterSpacing:1.5,textTransform:"uppercase",color:"#C62828",margin:"0 0 6px"}}>⚠ El Cacho — Lo que debe evitar</p>
            <p style={{margin:"0 0 4px",fontSize:14,fontWeight:800,color:"#C62828"}}>{prof.cacho.marca}</p>
            <p style={{margin:0,fontSize:12,color:"#888",lineHeight:1.5}}>{prof.cacho.razon}</p>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            <button onClick={()=>setStep("lead")} style={{padding:12,borderRadius:10,border:"none",background:BL,color:"#FFF",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>Solicitar búsqueda personalizada</button>
            <button onClick={()=>{setSelCar(null);setV({marca:"",modelo:"",año:"",km:"",precio:"",combustible:"Bencina",trans:"Automática",desc:"",fotos:""});setStep("form");go();}} style={{padding:12,borderRadius:10,border:"1.5px solid #E0E0E0",background:"#FFF",color:"#111",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>Evaluar otro vehículo</button>
          </div>
        </div>
      )}

      {/* VEHICLE FORM */}
      {step==="form"&&(
        <div style={{maxWidth:580,margin:"0 auto",paddingTop:20,animation:"fu .3s"}}>
          {selCar&&<div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:8,background:`${BL}08`,border:`1.5px solid ${BL}20`,marginBottom:12,fontSize:12,fontWeight:700,color:BL}}>Evaluando: {selCar.marca} {selCar.modelo} · Ref: {$(selCar.precio)}</div>}
          <h2 style={{fontSize:22,fontWeight:900,margin:"0 0 4px",letterSpacing:-0.5}}>Datos del aviso</h2>
          <p style={{fontSize:12,color:"#999",margin:"0 0 18px"}}>Ingrese los datos exactos de la publicación que encontró.</p>
          <div style={{borderRadius:14,border:"1.5px solid #F0F0F0",padding:22}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
              <div><label style={LB}>Marca *</label><select value={v.marca} onChange={e=>setV(p=>({...p,marca:e.target.value}))} style={{...IS,appearance:"none",cursor:"pointer"}}><option value="">Seleccionar</option>{brands.map(b=><option key={b} value={b}>{b} — T{BR[b]}</option>)}</select></div>
              <div><label style={LB}>Modelo *</label><input value={v.modelo} onChange={e=>setV(p=>({...p,modelo:e.target.value}))} placeholder="Ej: Tucson" style={IS}/></div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:12}}>
              <div><label style={LB}>Año *</label><input type="number" value={v.año} onChange={e=>setV(p=>({...p,año:e.target.value}))} placeholder={`${Y}`} style={IS}/></div>
              <div><label style={LB}>KM *</label><input value={v.km} onChange={e=>setV(p=>({...p,km:e.target.value}))} placeholder="45000" style={IS}/></div>
              <div><label style={LB}>Precio *</label><input value={v.precio} onChange={e=>setV(p=>({...p,precio:e.target.value}))} placeholder="15900000" style={IS}/></div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:12}}>
              <div><label style={LB}>Combustible</label><select value={v.combustible} onChange={e=>setV(p=>({...p,combustible:e.target.value}))} style={{...IS,appearance:"none"}}>{["Bencina","Diésel","Híbrido","Eléctrico"].map(c=><option key={c}>{c}</option>)}</select></div>
              <div><label style={LB}>Transmisión</label><select value={v.trans} onChange={e=>setV(p=>({...p,trans:e.target.value}))} style={{...IS,appearance:"none"}}>{["Automática","Manual","CVT"].map(t=><option key={t}>{t}</option>)}</select></div>
              <div><label style={LB}>N° Fotos</label><input value={v.fotos} onChange={e=>setV(p=>({...p,fotos:e.target.value}))} placeholder="Ej: 15" style={IS}/></div>
            </div>
            <div style={{marginBottom:16}}><label style={LB}>Descripción del aviso</label><textarea value={v.desc} onChange={e=>setV(p=>({...p,desc:e.target.value}))} placeholder="Pegue el texto del aviso para análisis NLP de red/green flags..." rows={3} style={{...IS,resize:"vertical",lineHeight:1.5}}/></div>
            {err&&<div style={{background:"#FFEBEE",borderRadius:8,padding:"8px 12px",marginBottom:12,color:"#C62828",fontSize:12,fontWeight:600}}>{err}</div>}
            <button onClick={analyze} style={{width:"100%",padding:13,borderRadius:10,border:"none",background:BL,color:"#FFF",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>Calcular Confidence Score</button>
          </div>
          <button onClick={()=>{setStep("match");go()}} style={{all:"unset",cursor:"pointer",fontSize:12,color:"#BBB",fontWeight:600,marginTop:14,display:"block"}}>← Volver a recomendaciones</button>
        </div>
      )}

      {/* LOADING */}
      {step==="load"&&<div style={{textAlign:"center",padding:"80px 0",animation:"fu .3s"}}><div style={{width:48,height:48,borderRadius:"50%",border:"4px solid #F0F0F0",borderTopColor:BL,animation:"spin .7s linear infinite",margin:"0 auto 18px"}}/><p style={{fontSize:16,fontWeight:800}}>Ejecutando algoritmo de integridad</p><p style={{fontSize:12,color:"#BBB"}}>Evidencia Visual · NLP · Mercado</p></div>}

      {/* RESULT */}
      {step==="result"&&res&&(
        <div ref={rr} style={{paddingTop:20,opacity:vis?1:0,transform:vis?"translateY(0)":"translateY(14px)",transition:"all .5s"}}>
          <div style={{borderRadius:16,border:"1.5px solid #F0F0F0",padding:"26px 30px",marginBottom:12,textAlign:"center"}}>
            <p style={{fontSize:10,letterSpacing:2,textTransform:"uppercase",fontWeight:900,color:"#BBB",margin:"0 0 12px"}}>Confidence Score</p>
            <div style={{display:"flex",justifyContent:"center",marginBottom:16}}><ScoreRing val={res.confidence||0}/></div>
            <p style={{fontSize:17,fontWeight:800,margin:"0 0 10px",maxWidth:480,marginLeft:"auto",marginRight:"auto",lineHeight:1.35,letterSpacing:-0.3}}>{res.veredicto}</p>
            <div style={{display:"flex",justifyContent:"center",gap:6,flexWrap:"wrap"}}>
              <Tag t={res.calif} type={res.calif==="Excelente"||res.calif==="Buena"?"g":res.calif==="Aceptable"?"y":"r"}/><Tag t={res.rec} type={res.rec==="Avanzar"?"g":res.rec?.includes("Negociar")?"y":"r"}/><Tag t={`Fit: ${res.fit}%`} type={res.fit>=70?"g":res.fit>=45?"y":"r"}/>
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:12}}>
            <div style={{borderRadius:12,border:"1.5px solid #F0F0F0",padding:14,textAlign:"center"}}><Arc val={res.vision?.score||0} max={30} color="#2196F3" label="Evidencia"/><div style={{display:"flex",flexWrap:"wrap",gap:3,justifyContent:"center",marginTop:6}}>{res.vision?.obs?.slice(0,2).map((d,i)=><Tag key={i} t={d} type="b"/>)}</div></div>
            <div style={{borderRadius:12,border:"1.5px solid #F0F0F0",padding:14,textAlign:"center"}}><Arc val={res.nlp?.score||0} max={30} color="#9C27B0" label="NLP"/><div style={{display:"flex",flexWrap:"wrap",gap:3,justifyContent:"center",marginTop:6}}>{res.nlp?.green?.slice(0,2).map((f,i)=><Tag key={"g"+i} t={f} type="g"/>)}{res.nlp?.red?.slice(0,2).map((f,i)=><Tag key={"r"+i} t={f} type="r"/>)}</div></div>
            <div style={{borderRadius:12,border:"1.5px solid #F0F0F0",padding:14,textAlign:"center"}}><Arc val={res.market?.score||0} max={40} color={GR} label="Mercado"/><p style={{fontSize:18,fontWeight:900,margin:"4px 0 0"}}>{$(res.market?.precio)}</p><p style={{fontSize:10,color:"#BBB",margin:0}}>{res.market?.km_año?.toLocaleString()} km/año</p></div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
            <div style={{borderRadius:12,background:"#111",padding:"14px 18px",color:"#FFF"}}><p style={{fontSize:10,letterSpacing:1,color:GR,fontWeight:900,margin:"0 0 2px"}}>ESTÁNDAR ORO</p><p style={{fontSize:28,fontWeight:900,margin:"0 0 4px"}}>{res.gold?.score||0}<span style={{fontSize:12,color:"#777"}}>/100</span></p><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{res.gold?.falta?.map((f,i)=><span key={i} style={{padding:"2px 7px",borderRadius:8,background:"rgba(255,255,255,.06)",color:"#AAA",fontSize:9,fontWeight:600}}>⚠ {f}</span>)}</div></div>
            <div style={{borderRadius:12,border:"1.5px solid #F0F0F0",padding:"14px 18px"}}><p style={LB}>Negociación</p><div style={{display:"flex",gap:8,alignItems:"baseline",marginBottom:4}}><span style={{fontSize:14,fontWeight:800,color:GR}}>{$(res.market?.rango?.min)}</span><span style={{color:"#DDD"}}>—</span><span style={{fontSize:14,fontWeight:800,color:"#F44336"}}>{$(res.market?.rango?.max)}</span></div>{v.precio&&(()=>{const p=parseInt(v.precio.replace(/\D/g,"")),d=p-(res.market?.precio||0),pct=((d/(res.market?.precio||1))*100).toFixed(1);return<Tag t={d>0?`+${pct}% sobre mercado`:`${pct}% bajo mercado`} type={d>0?"r":"g"}/>})()}<p style={{fontSize:10,color:"#BBB",marginTop:4}}>{res.tier} · Dep. {res.dep}/año · Mant: {$(res.mant)}/año</p></div>
          </div>

          {res.versus&&<div style={{borderRadius:12,border:`1.5px solid ${BL}25`,padding:"16px 20px",marginBottom:12,background:`${BL}03`}}><p style={{fontSize:10,letterSpacing:1.5,textTransform:"uppercase",fontWeight:900,color:BL,margin:"0 0 10px"}}>Versus — Este activo vs el ideal</p><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}><div><p style={{margin:"0 0 2px",fontSize:10,fontWeight:800,color:"#BBB"}}>EVALUADO</p><p style={{margin:"0 0 4px",fontSize:12,color:"#666",lineHeight:1.4}}>{res.versus.evaluado}</p>{res.versus.pro_eval&&<Tag t={res.versus.pro_eval} type="n"/>}</div><div style={{borderLeft:`2px solid ${BL}20`,paddingLeft:14}}><p style={{margin:"0 0 2px",fontSize:10,fontWeight:800,color:BL}}>IDEAL PARA SU PERFIL</p><p style={{margin:"0 0 4px",fontSize:12,color:"#666",lineHeight:1.4}}>{res.versus.ideal}</p>{res.versus.pro_ideal&&<Tag t={res.versus.pro_ideal} type="g"/>}</div></div></div>}

          {(res.compat?.length>0||res.incompat?.length>0)&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>{res.compat?.length>0&&<div style={{borderRadius:12,border:"1.5px solid #F0F0F0",padding:14}}><p style={{...LB,marginBottom:6}}>Compatible</p><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{res.compat.map((f,i)=><Tag key={i} t={f} type="g"/>)}</div></div>}{res.incompat?.length>0&&<div style={{borderRadius:12,border:"1.5px solid #F0F0F0",padding:14}}><p style={{...LB,marginBottom:6}}>Incompatible</p><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{res.incompat.map((f,i)=><Tag key={i} t={f} type="r"/>)}</div></div>}</div>}
          {res.revisar?.length>0&&<div style={{borderRadius:12,background:"#FFF8E1",border:"1.5px solid #FFE082",padding:14,marginBottom:12}}><p style={{...LB,color:"#F57F17",marginBottom:6}}>Verificar en persona</p><div style={{display:"flex",flexWrap:"wrap",gap:3}}>{res.revisar.map((f,i)=><Tag key={i} t={f} type="y"/>)}</div></div>}
          {res.analisis&&<div style={{borderRadius:12,border:"1.5px solid #F0F0F0",padding:18,marginBottom:12}}><p style={{...LB,marginBottom:6}}>Veredicto del Experto</p><p style={{fontSize:14,color:"#444",lineHeight:1.75,margin:0}}>{res.analisis}</p></div>}

          <div style={{borderRadius:14,background:"#111",padding:22,marginBottom:12,color:"#FFF"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8,marginBottom:14}}>
              <div><p style={{margin:0,fontSize:10,letterSpacing:1.5,color:GR,fontWeight:900}}>COMPRA INTELIGENTE LA FORESTA</p><p style={{margin:"2px 0 0",fontSize:10,color:"#777"}}>48 cuotas · Pie 20% · Tasa ref. 1,2%</p></div>
              <p style={{margin:0,fontSize:24,fontWeight:900}}>{$(res.cuota48)}<span style={{fontSize:11,color:"#777"}}>/mes</span></p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {["💳 Solicitar Crédito","🔧 Revisión Mecánica","📞 Contactar Asesor","📅 Agendar Visita"].map(t=><button key={t} onClick={()=>setStep("lead")} style={{padding:11,borderRadius:8,border:t.includes("Crédito")?"none":"1px solid rgba(255,255,255,.15)",background:t.includes("Crédito")?BL:"transparent",color:"#FFF",fontSize:12,fontWeight:t.includes("Crédito")?800:600,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>{t}</button>)}
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            <button onClick={()=>{setStep("match");go()}} style={{padding:11,borderRadius:10,border:"1.5px solid #E0E0E0",background:"#FFF",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>← Recomendaciones</button>
            <button onClick={reset} style={{padding:11,borderRadius:10,border:"1.5px solid #E0E0E0",background:"#FFF",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>Nuevo perfil</button>
          </div>
        </div>
      )}

      {/* LEAD */}
      {step==="lead"&&(
        <div style={{maxWidth:440,margin:"0 auto",paddingTop:28,animation:"fu .4s"}}>
          <h2 style={{fontSize:22,fontWeight:900,margin:"0 0 4px",letterSpacing:-0.5}}>Déjenos sus datos</h2>
          <p style={{fontSize:12,color:"#999",margin:"0 0 18px"}}>Un asesor de La Foresta analizará su perfil y en <strong style={{color:"#111"}}>máximo 2 semanas</strong> le contactará con opciones verificadas del mercado.</p>
          <div style={{borderRadius:14,border:"1.5px solid #F0F0F0",padding:20,display:"flex",flexDirection:"column",gap:12}}>
            <div><label style={LB}>Nombre *</label><input value={lead.nombre} onChange={e=>setLead(p=>({...p,nombre:e.target.value}))} style={IS} placeholder="Su nombre completo"/></div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div><label style={LB}>Teléfono *</label><input value={lead.tel} onChange={e=>setLead(p=>({...p,tel:e.target.value}))} style={IS} placeholder="+56 9 1234 5678"/></div>
              <div><label style={LB}>Email</label><input value={lead.email} onChange={e=>setLead(p=>({...p,email:e.target.value}))} style={IS} placeholder="correo@mail.cl"/></div>
            </div>
            <div><label style={LB}>Notas adicionales</label><textarea value={lead.notas} onChange={e=>setLead(p=>({...p,notas:e.target.value}))} rows={2} style={{...IS,resize:"vertical"}} placeholder="¿Algo que nos ayude a buscar mejor?"/></div>
            {err&&<div style={{background:"#FFEBEE",borderRadius:8,padding:"6px 10px",color:"#C62828",fontSize:11}}>{err}</div>}
            <button onClick={submitLead} style={{width:"100%",padding:13,borderRadius:10,border:"none",background:BL,color:"#FFF",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>Enviar solicitud</button>
          </div>
        </div>
      )}
      {step==="done"&&(
        <div style={{maxWidth:400,margin:"0 auto",paddingTop:48,textAlign:"center",animation:"fu .4s"}}>
          <div style={{width:52,height:52,borderRadius:"50%",background:"#E8F5E9",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}><span style={{fontSize:22,color:"#2E7D32"}}>✓</span></div>
          <h2 style={{fontSize:24,fontWeight:900,margin:"0 0 6px"}}>Solicitud registrada</h2>
          <p style={{fontSize:13,color:"#999",margin:"0 0 20px"}}>Le contactaremos en máximo 2 semanas con opciones verificadas para su perfil.</p>
          <button onClick={reset} style={{padding:"10px 24px",borderRadius:10,border:"1.5px solid #E0E0E0",background:"#FFF",cursor:"pointer",fontSize:12,fontWeight:700,fontFamily:"'Montserrat',sans-serif"}}>Volver al inicio</button>
        </div>
      )}
    </div>)}

    {/* ═══ ADMIN ═══ */}
    {view==="a"&&!selReq&&(
      <div style={{maxWidth:860,margin:"0 auto",padding:"0 24px 60px"}}>
        <div style={{paddingTop:18,marginBottom:14}}><h2 style={{fontSize:22,fontWeight:900,letterSpacing:-0.5,margin:"0 0 2px"}}>Panel de Gestión</h2><p style={{fontSize:12,color:"#999"}}>Solicitudes · Búsqueda · Seguimiento</p></div>
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
          <input placeholder="Buscar cliente..." value={aSearch} onChange={e=>setASearch(e.target.value)} style={{...IS,flex:1,minWidth:180,fontSize:12,padding:"8px 14px"}}/>
          {["all","pending","searching","found","contacted","closed"].map(f=><button key={f} onClick={()=>setAFilt(f)} style={{all:"unset",cursor:"pointer",padding:"5px 10px",borderRadius:8,fontSize:10,fontWeight:800,background:aFilt===f?"#111":"#FFF",color:aFilt===f?"#FFF":"#999",border:"1.5px solid "+(aFilt===f?"#111":"#E0E0E0")}}>{f==="all"?"Todos":stC[f]?.l}</button>)}
          <button onClick={async()=>setReqs(await loadR())} style={{all:"unset",cursor:"pointer",padding:"5px 10px",borderRadius:8,fontSize:10,fontWeight:800,color:BL,border:`1.5px solid ${BL}`}}>↻</button>
        </div>
        {fR.length===0?<p style={{textAlign:"center",padding:30,color:"#CCC"}}>Sin solicitudes</p>:
        <div style={{display:"flex",flexDirection:"column",gap:6}}>{fR.map(r=>{const sc=stC[r.status]||stC.pending;return(
          <button key={r.id} onClick={()=>{setSelReq(r);setANote("");setAVeh("")}} style={{all:"unset",cursor:"pointer",display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:12,background:"#FFF",border:"1.5px solid #F0F0F0",transition:"all .2s",width:"100%",boxSizing:"border-box"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=BL}} onMouseLeave={e=>{e.currentTarget.style.borderColor="#F0F0F0"}}>
            <span style={{fontSize:18}}>{r.perfil?.icon}</span>
            <div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:13,fontWeight:800}}>{r.cliente?.nombre}</span><span style={{padding:"2px 8px",borderRadius:8,background:sc.bg,color:sc.c,fontSize:9,fontWeight:800}}>{sc.l}</span></div><p style={{margin:0,fontSize:10,color:"#BBB"}}>{(r.perfil?.frase||"").slice(0,60)}... · {r.cliente?.tel}</p></div>
            <span style={{fontSize:10,color:"#BBB"}}>{r.found?.length||0} enc.</span><span style={{color:"#DDD"}}>→</span>
          </button>);})}</div>}
      </div>
    )}
    {view==="a"&&selReq&&(
      <div style={{maxWidth:720,margin:"0 auto",padding:"0 24px 60px",animation:"fu .3s"}}>
        <button onClick={()=>setSelReq(null)} style={{all:"unset",cursor:"pointer",fontSize:11,color:"#999",fontWeight:700,marginTop:12,display:"block"}}>← Listado</button>
        <div style={{marginTop:10}}>
          <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,marginBottom:12}}>
            <div><h2 style={{fontSize:20,fontWeight:900,margin:"0 0 2px"}}>{selReq.perfil?.icon} {selReq.cliente?.nombre}</h2><p style={{fontSize:11,color:"#BBB",margin:0}}>"{(selReq.perfil?.frase||"").slice(0,80)}"</p><p style={{fontSize:10,color:"#CCC",margin:"2px 0 0"}}>{selReq.cliente?.tel} · {selReq.cliente?.email||""}</p></div>
            <div style={{display:"flex",gap:3,flexWrap:"wrap"}}>{Object.keys(stC).map(s=><button key={s} onClick={async()=>{await updR(selReq.id,{status:s});setSelReq(p=>({...p,status:s}));setReqs(await loadR());}} style={{all:"unset",cursor:"pointer",padding:"3px 8px",borderRadius:6,fontSize:9,fontWeight:800,background:selReq.status===s?stC[s].c:"#FFF",color:selReq.status===s?"#FFF":stC[s].c,border:`1.5px solid ${stC[s].c}40`}}>{stC[s].l}</button>)}</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
            <div style={{borderRadius:10,border:"1.5px solid #F0F0F0",padding:12}}><p style={LB}>Respuestas</p>{selReq.resp&&Object.entries(selReq.resp).map(([k,vl])=><p key={k} style={{margin:"2px 0",fontSize:11}}><strong>{k}:</strong> {vl}</p>)}</div>
            <div style={{borderRadius:10,border:"1.5px solid #F0F0F0",padding:12}}><p style={LB}>Match recomendados</p>{selReq.recs?.map((c,i)=><p key={i} style={{margin:"2px 0",fontSize:11}}><strong>{c.marca} {c.modelo}</strong> · {$(c.precio)} · {c.score}%</p>)}</div>
          </div>
          {selReq.eval?.res&&<div style={{borderRadius:10,border:"1.5px solid #F0F0F0",padding:12,marginBottom:10}}><p style={LB}>Confidence Score</p><p style={{margin:0,fontSize:13,fontWeight:800}}>{selReq.eval.marca} {selReq.eval.modelo} → Score: {selReq.eval.res.confidence} · {$(selReq.eval.res.market?.precio)} · {selReq.eval.res.calif}</p></div>}
          <div style={{borderRadius:10,border:"1.5px solid #F0F0F0",padding:12,marginBottom:10}}>
            <p style={LB}>Notas asesor</p>
            {selReq.notes&&<pre style={{fontSize:11,whiteSpace:"pre-wrap",margin:"0 0 8px",fontFamily:"'Montserrat',sans-serif",lineHeight:1.5,color:"#555"}}>{selReq.notes.trim()}</pre>}
            <div style={{display:"flex",gap:6}}><input value={aNote} onChange={e=>setANote(e.target.value)} placeholder="Nota..." style={{...IS,fontSize:11,flex:1,padding:"8px 12px"}} onKeyDown={async e=>{if(e.key==="Enter"&&aNote.trim()){const n=(selReq.notes||"")+"\n["+new Date().toLocaleDateString("es-CL")+"] "+aNote;await updR(selReq.id,{notes:n});setSelReq(p=>({...p,notes:n}));setANote("");setReqs(await loadR());}}}/><button onClick={async()=>{if(!aNote.trim())return;const n=(selReq.notes||"")+"\n["+new Date().toLocaleDateString("es-CL")+"] "+aNote;await updR(selReq.id,{notes:n});setSelReq(p=>({...p,notes:n}));setANote("");setReqs(await loadR());}} style={{padding:"8px 14px",borderRadius:8,border:"none",background:"#111",color:"#FFF",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>+</button></div>
          </div>
          <div style={{borderRadius:10,background:"#E8F5E9",border:"1.5px solid #A5D6A7",padding:12}}>
            <p style={{...LB,color:"#2E7D32"}}>Vehículos encontrados</p>
            {selReq.found?.map((fv,i)=><div key={i} style={{padding:"6px 10px",borderRadius:6,background:"#FFF",marginBottom:4,fontSize:11}}><strong>{fv.date}:</strong> {fv.desc}</div>)}
            <div style={{display:"flex",gap:6,marginTop:6}}><input value={aVeh} onChange={e=>setAVeh(e.target.value)} placeholder="RAV4 2022, 35k km, $18.5M — Link..." style={{...IS,fontSize:11,flex:1,background:"#FFF",padding:"8px 12px"}} onKeyDown={async e=>{if(e.key==="Enter"&&aVeh.trim()){const f=[...(selReq.found||[]),{desc:aVeh,date:new Date().toLocaleDateString("es-CL")}];await updR(selReq.id,{found:f});setSelReq(p=>({...p,found:f}));setAVeh("");setReqs(await loadR());}}}/><button onClick={async()=>{if(!aVeh.trim())return;const f=[...(selReq.found||[]),{desc:aVeh,date:new Date().toLocaleDateString("es-CL")}];await updR(selReq.id,{found:f});setSelReq(p=>({...p,found:f}));setAVeh("");setReqs(await loadR());}} style={{padding:"8px 14px",borderRadius:8,border:"none",background:"#2E7D32",color:"#FFF",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"'Montserrat',sans-serif"}}>+ Agregar</button></div>
          </div>
        </div>
      </div>
    )}

    <footer style={{borderTop:"1.5px solid #F5F5F5",padding:"16px 28px",textAlign:"center"}}><p style={{fontSize:10,color:"#DDD",margin:0,fontWeight:600}}>LA FORESTA.ia · Confidence Score™ · laforesta.cl · {Y}</p></footer>
  </div>);
}
