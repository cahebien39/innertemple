const ROOMS={
phat:{n:"Đức Phật",s:"Tĩnh tâm, tỉnh thức",call:"Nam mô Bổn Sư Thích Ca Mâu Ni Phật.",hint:"Con xin giữ tâm an tĩnh, nói lời lành, làm việc thiện…"},
"quan-am":{n:"Quan Âm Bồ Tát",s:"Từ bi, lắng nghe",call:"Nam mô Đại Bi Quán Thế Âm Bồ Tát.",hint:"Con xin được lắng dịu nỗi lo, biết thương mình và thương người…"},
"vu-tru":{n:"Vũ Trụ",s:"Biết ơn, gửi gắm",call:"Tôi mở lòng đón nhận điều lành và biết ơn điều đang có.",hint:"Tôi biết ơn… Tôi mong… Tôi sẵn sàng buông…"}};
const app=document.getElementById("app");
let data={};try{data=JSON.parse(localStorage.getItem("gocnguyen"))||{}}catch(e){}
const save=()=>{try{localStorage.setItem("gocnguyen",JSON.stringify(data))}catch(e){}};
const st=k=>data[k]=data[k]||{flower:"",inc:0,lamp:0,clean:Date.now()};
for(const k of ["phat","quan-am"])if(data[k]){data[k].flower="";data[k].offer=[]}

function statue(k){
if(k==="phat")return `<defs><radialGradient id="su" cx=".4" cy=".3" r=".8"><stop stop-color="#fffdf7"/><stop offset=".65" stop-color="#f1eadc"/><stop offset="1" stop-color="#cfc4b0"/></radialGradient></defs>
<path d="M118 190V100C118 55 145 28 180 28S242 55 242 100V190Z" fill="#b9a88c" opacity=".38"/><g transform="translate(180 192) scale(1.12) translate(-180 -192)"><g fill="url(#su)" stroke="#aa9d86" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round">
<path d="M170 92V102Q150 104 143 118Q134 140 138 160L222 160Q226 140 217 118Q210 104 190 102V92Z"/>
<path d="M136 190Q124 182 138 170Q147 156 180 158Q213 156 222 170Q236 182 224 190Q180 197 136 190Z"/>
<path fill="none" d="M166 103Q166 134 180 140Q194 134 194 103M150 114Q146 140 160 156M145 122Q142 142 148 158M210 114Q214 140 200 156M140 184Q160 170 180 182Q200 170 220 184M148 190Q166 180 178 188M212 190Q196 180 182 188"/>
<path d="M145 124Q140 156 165 162M215 124Q220 156 195 162" fill="none" stroke="#e9e1d0" stroke-width="9"/>
<path d="M158 156Q157 171 180 172Q203 171 202 156Q196 162 191 150Q186 160 180 147Q174 160 169 150Q164 162 158 156Z"/>
<path d="M160 168Q170 178 180 172Q190 178 200 168" />
<path d="M163 68Q155 72 160 92Q164 98 167 90L167 70ZM197 68Q205 72 200 92Q196 98 193 90L193 70Z"/>
<path d="M164.500 69Q164 54 180 54Q196 54 195.500 69Q196 87 188 94Q180 100 172 94Q164 87 164.500 69Z"/>
<path d="M163 71Q159 52 172 49Q172 39 180 38Q188 39 188 49Q201 52 197 71Q190 60 180 63Q170 60 163 71Z" fill="#e6ddcb"/>
<g fill="#f4efe2" stroke-width=".6">${[[180,41],[175,46],[185,46],[170,52],[178,52],[186,52],[193,55],[166,58],[173,57],[182,58],[190,60],[196,63],[164,65]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.8"/>`).join("")}</g>
<g stroke="none" fill="#e9b9a4" opacity=".14"><ellipse cx="171" cy="82" rx="4" ry="2.800"/><ellipse cx="189" cy="82" rx="4" ry="2.800"/></g>
<g fill="none" stroke="#a8977e" stroke-width=".7"><path d="M168 70q5-5 10-1.500q1.500 3 .800 9q-.200 2.500 1.200 2.500t1.200-2.500M192 70q-5-5-10-1.500"/><path d="M169.500 73.2q4-2.200 8 0M182.500 73.2q4-2.200 8 0" opacity=".5"/></g>
<path fill="none" stroke="#85755f" stroke-width="1" d="M170 74q4 1.900 8 .300M190 74q-4 1.900-8 .300"/>
<path fill="#e3c3b4" stroke="none" d="M176 87q2-1.600 4-.500q2-1.100 4 .500q-1.500 2.400-4 2.400t-4-2.400Z"/><path fill="none" stroke="#9c8270" stroke-width=".7" stroke-linecap="round" d="M175.500 87H184.500"/>
<circle cx="180" cy="66" r="1.500" fill="#d8b96a" stroke="none"/></g></g>`;
if(k==="quan-am")return `<defs><radialGradient id="su" cx=".4" cy=".3" r=".8"><stop stop-color="#fffdf7"/><stop offset=".65" stop-color="#f1eadc"/><stop offset="1" stop-color="#cfc4b0"/></radialGradient></defs>
<path d="M118 190V100C118 55 145 28 180 28S242 55 242 100V190Z" fill="#b9a88c" opacity=".38"/><g transform="translate(180 192) scale(1.12) translate(-180 -192)"><g fill="url(#su)" stroke="#aa9d86" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round">
<path d="M180 38C155 40 160 66 156 86Q140 104 142 140L136 180H224L218 140Q220 104 204 86C200 66 205 40 180 38Z"/>
<path d="M165 66Q165 52 180 52Q195 52 195 66Q196 82 188 89Q180 95 172 89Q164 82 165 66Z"/>
<path d="M167 66Q166 50 180 54Q194 50 193 66Q188 58 180 58Q172 58 167 66Z" fill="#e3d9c6"/>
<path d="M173 52Q174 44 180 42Q186 44 187 52Q180 49 173 52Z"/>
<path fill="none" d="M160 90Q180 118 200 90M156 112Q152 150 146 178M204 112Q208 150 214 178M170 140Q166 160 166 179M190 140Q196 160 193 179M180 146V180"/>
<path d="M150 112Q146 140 176 142L178 132Q164 132 163 116ZM210 112Q214 140 184 142L182 132Q196 132 197 116Z"/>
<path d="M173 114h14v5q11 10 3 22h-20q-8-12 3-22Z"/>
<path fill="none" stroke="#8c9c7c" stroke-width="1.400" d="M180 114Q182 98 197 103Q205 110 201 122M192 102q2 8-2 14"/>
<g stroke="none" fill="#e9b9a4" opacity=".14"><ellipse cx="171" cy="78" rx="4" ry="2.800"/><ellipse cx="189" cy="78" rx="4" ry="2.800"/></g>
<g fill="none" stroke="#a8977e" stroke-width=".7"><path d="M168 66q5-5 10-1.500q1.500 3 .800 9q-.200 2.500 1.200 2.500t1.200-2.500M192 66q-5-5-10-1.500"/><path d="M169.500 69.2q4-2.200 8 0M182.500 69.2q4-2.200 8 0" opacity=".5"/></g>
<path fill="none" stroke="#85755f" stroke-width="1" d="M170 70q4 1.900 8 .300M190 70q-4 1.900-8 .300"/>
<path fill="#e3c3b4" stroke="none" d="M176 82q2-1.600 4-.500q2-1.100 4 .500q-1.500 2.400-4 2.400t-4-2.400Z"/><path fill="none" stroke="#9c8270" stroke-width=".7" stroke-linecap="round" d="M175.500 82H184.500"/>
<circle cx="180" cy="61.500" r="1.500" fill="#d8b96a" stroke="none"/>
${[146,163,180,197,214].map(x=>`<path d="M${x-9} 188Q${x-9} 176 ${x} 170Q${x+9} 176 ${x+9} 188Z"/>`).join("")}
<path d="M135 187H225L216 194H144Z"/></g></g>`;
return `<g fill="none" stroke="#a88c52" stroke-width="1.2"><circle cx="180" cy="102" r="58"/><ellipse cx="180" cy="102" rx="72" ry="22" transform="rotate(-18 180 102)"/><circle cx="180" cy="102" r="30" fill="#aab3ae"/><path fill="#d8dcd4" d="M190 74a30 30 0 1 0 0 56a38 38 0 0 1 0-56"/><path d="M165 178l15-46 15 46Z" fill="#b9b6ad"/><path d="M121 57v10m-5-5h10M240 130v10m-5-5h10M232 42v8m-4-4h8"/></g>`}

function flowers(t){
if(!t)return "";
const P=(x,y,a,w,l,f)=>`<path d="M${x} ${y}C${x-w} ${y-l*.3} ${x-w*.8} ${y-l*.8} ${x} ${y-l}C${x+w*.8} ${y-l*.8} ${x+w} ${y-l*.3} ${x} ${y}Z" fill="url(#${f})" stroke="#9a7f6a" stroke-width=".35" transform="rotate(${a} ${x} ${y})"/>`;
return `<defs><linearGradient id="sen" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e87f9e"/><stop offset="1" stop-color="#fdeef0"/></linearGradient><linearGradient id="sung" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8f79c4"/><stop offset="1" stop-color="#eee9fb"/></linearGradient><linearGradient id="cuc" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe06a"/><stop offset="1" stop-color="#e0a012"/></linearGradient></defs><ellipse cx="55" cy="184" rx="17" ry="7" fill="#6f9465" transform="rotate(20 55 184)"/><ellipse cx="106" cy="185" rx="15" ry="6" fill="#80a374" transform="rotate(-22 106 185)"/>`+[[60,152],[83,132],[101,158]].map(([x,y])=>{
let h=`<path d="M80 200Q${x} 190 ${x} ${y}" stroke="#5f7d52" stroke-width="2.2" fill="none"/>`;
if(t==="cuc"){for(const [n,l,o] of [[22,15,0],[16,11,11],[10,7,0]])for(let i=0;i<n;i++)h+=P(x,y,i*360/n+o,2.4,l,"cuc");h+=`<circle cx="${x}" cy="${y}" r="2.8" fill="#b97d10"/>`}
else if(t==="sung"){for(let a=-99;a<=99;a+=22)h+=P(x,y+4,a,3.6,19,"sung");for(let a=-60;a<=60;a+=30)h+=P(x,y+4,a,3,13,"sung");h+=[-4,0,4].map(d=>`<circle cx="${x+d}" cy="${y}" r="2" fill="#f0c43c"/>`).join("")}
else{for(const a of [-82,82,-55,55,-22,22,0])h+=P(x,y+6,a,7.5,a*a>5000?17:22,"sen");for(const a of [-38,38,0])h+=P(x,y+6,a,6,a?14:16,"sen")}
return h}).join("")}

const FOODS={cam:["Cam",100],chuoi:["Chuối",100],tao:["Táo",100],sua:["Sữa tươi",264],bo:["Bơ",264],chay:["Cơm chay",264]};
function offerings(l=[]){
const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const el=(x,y,rx,ry,f,e="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const art={
cam:x=>[[-9,269],[9,269],[0,257]].map(([d,y])=>{const a=x+d;return el(a,y,9.5,9.2,"url(#cam)",'stroke="#a8560c" stroke-width=".4"')+Array.from({length:16},(_,n)=>el(a+Math.cos(n*2.4)*(n%5+2),y+Math.sin(n*2.4)*(n%5+2),.45,.45,n%2?"#a9550b":"#ffe0a0",'opacity=".6"')).join("")+el(a-3.5,y-4,2.6,1.6,"#fff",'opacity=".55"')+el(a+1,y-7.5,1.4,.9,"#5d6b2c")}).join("")+`<path d="M${x+1} 249Q${x+9} 237 ${x+19} 244Q${x+10} 253 ${x+1} 249Z" fill="#4f7d3a"/><path d="M${x+2} 249l14-5" stroke="#a9cc88" stroke-width=".6"/>`,
chuoi:x=>[0,1,2,3].map(n=>`<path d="M${x-15} ${255+n*3}C${x-9} ${268+n*4} ${x+6} ${273+n*3} ${x+19-n} ${260+n*4}l1 3C${x+10} ${284+n} ${x-14} ${278+n*2} ${x-18} ${257+n*3}Z" fill="url(#chuoiG)" stroke="#9b7418" stroke-width=".6"/><path d="M${x-13} ${262+n*3}Q${x-2} ${277+n*2} ${x+15} ${266+n*3}" fill="none" stroke="#b8901f" stroke-width=".5"/><circle cx="${x+19.5-n}" cy="${262+n*4}" r="1.3" fill="#4a3510"/>`).join("")+`<path d="M${x-12} 260Q${x-19} 256 ${x-18} 247l5-1Q${x-13} 253 ${x-9} 256Z" fill="#8c7a2a" stroke="#5d4a14" stroke-width=".6"/>`,
tao:x=>[[-9,269],[9,269],[0,258]].map(([d,y])=>{const a=x+d;return `<path d="M${a} ${y-6}C${a+6} ${y-11} ${a+12} ${y-6} ${a+10} ${y+2}C${a+8} ${y+11} ${a+3} ${y+11} ${a} ${y+9}C${a-3} ${y+11} ${a-8} ${y+11} ${a-10} ${y+2}C${a-12} ${y-6} ${a-6} ${y-11} ${a} ${y-6}Z" fill="url(#do)" stroke="#7c1d18" stroke-width=".4"/><path d="M${a-6} ${y-3}q0 8 3 10M${a+5} ${y-4}q3 5 0 10" fill="none" stroke="#f4b25c" stroke-width=".8" opacity=".55"/>${el(a-4.5,y-4,2.4,1.5,"#fff",'opacity=".6"')}<path d="M${a} ${y-5.5}q0-5 3-7" stroke="#5a3d1c" stroke-width="1.2" fill="none"/>`}).join(""),
sua:x=>`<path d="M${x-12} 251L${x-9} 275Q${x} 279 ${x+9} 275L${x+12} 251Z" fill="#e4f3f8" fill-opacity=".55" stroke="#6f929b" stroke-width=".8"/><path d="M${x-11} 257L${x-8.5} 273Q${x} 276 ${x+8.5} 273L${x+11} 257Z" fill="url(#suaG)"/>${el(x,257,11,2.6,"#fffef8",'stroke="#ddd4bd" stroke-width=".5"')}${el(x,251,12,2.8,"none",'stroke="#6f929b"')}<path d="M${x-8} 255l2 16" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>`,
bo:x=>el(x,275,19,5,"url(#men)",'stroke="#557568" stroke-width=".6"')+`<path d="M${x-15} 262l8-7h22l-8 7Z" fill="#fff3ac"/><path d="M${x-15} 262h22v12h-22Z" fill="url(#boG)"/><path d="M${x+7} 262l8-7v12l-8 7Z" fill="#dcb23c"/><path d="M${x-15} 262h22l8-7M${x+7} 262v12" fill="none" stroke="#fff8cf" stroke-width=".7"/><path d="M${x-9} 259q4-6 9-2q-3 4-9 2Z" fill="#ffee95" stroke="#d9b844" stroke-width=".5"/>`,
chay:x=>`<path d="M${x-22} 262Q${x-20} 279 ${x-9} 279H${x+9}Q${x+20} 279 ${x+22} 262Z" fill="url(#men)" stroke="#557568" stroke-width=".7"/><path d="M${x-18} 269q18 6 36 0" fill="none" stroke="#e8f3ec" stroke-width=".8"/>${el(x,262,22,5.5,"#e9e2d0",'stroke="#557568" stroke-width=".8"')}<path d="M${x-19} 262Q${x-12} 244 ${x+1} 248Q${x+15} 246 ${x+19} 262Q${x} 268 ${x-19} 262Z" fill="#fffdf4"/>`+Array.from({length:22},(_,n)=>el(x-14+n*11%29,253+n*7%11,1.3,.7,"#e6dfc9",`transform="rotate(${n*47%180} ${x-14+n*11%29} ${253+n*7%11})"`)).join("")+[[-13,255],[-9,250],[-6,256]].map(([d,y])=>el(x+d,y,4.2,3.8,"#4f8a3a")+el(x+d-1,y-1,2,1.6,"#86bb5a")).join("")+[[5,252],[12,258]].map(([d,y])=>`<path d="M${x+d-5} ${y-2}l6-3l5 3v6l-5 3l-6-3Z" fill="#dc9a3a"/><path d="M${x+d-5} ${y-2}l6-3l5 3l-5 3Z" fill="#f7cd73"/>`).join("")+el(x-1,262,4.5,3,"#ee7d24")+el(x-1,262,2,1.3,"#ffb45c")+`<path d="M${x-2} 249q6-9 12 0q-6 3-12 0Z" fill="#8a5a38"/><path d="M${x+2} 249h4v4h-4Z" fill="#e8d5b5"/><path d="M${x+7} 263q6-6 11-4q-4 6-11 4Z" fill="#5f9a48"/>`};
return `<defs><radialGradient id="do" cx=".35" cy=".3" r=".8"><stop stop-color="#ffb09a"/><stop offset=".45" stop-color="#d9382f"/><stop offset="1" stop-color="#7f1c1a"/></radialGradient><linearGradient id="chuoiG" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe873"/><stop offset="1" stop-color="#dfa51f"/></linearGradient><linearGradient id="suaG" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffef9"/><stop offset="1" stop-color="#efe8d6"/></linearGradient><linearGradient id="boG" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe67c"/><stop offset="1" stop-color="#f0c944"/></linearGradient></defs>`+l.filter(k=>art[k]).map(k=>{const x=["sua","bo","chay"].includes(k)?[180,260][l.filter(f=>["sua","bo","chay"].includes(f)).indexOf(k)%2]:FOODS[k][1];return el(x+3,281,25,5,"#2a1608",'opacity=".28"')+`<g transform="translate(${x} 280) scale(1.08) translate(${-x} -280)">`+el(x,277,23,5.5,"#f6f3ea",'stroke="#a79d88" stroke-width=".8"')+el(x,276.5,17,3.5,"none",'stroke="#d3cbb8" stroke-width=".7"')+art[k](x)+`</g>`}).join("")}
function refill(){
const s=document.querySelector("#app svg[role=img]");if(!s||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const el=h=>{const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.innerHTML=h;s.append(g);return g};
s.querySelectorAll(".nuoc").forEach((w,i)=>{const x=+w.getAttribute("cx"),t=i*600;
w.animate([{opacity:0},{opacity:0,offset:.4},{opacity:1}],{duration:1100,delay:t,fill:"backwards"});
const jug=el(`<g transform="translate(${x} 213)"><path d="M6-12Q-2-10 4 6H20Q28-8 18-12Z" fill="#dcece2" stroke="#557568"/><path d="M7-10L-1-13L5-4M20-9q10 1 0 10" fill="none" stroke="#557568" stroke-width="1.6"/><path d="M-1-12Q-4 2 0 20" fill="none" stroke="#8cc8dc" stroke-width="2.200" stroke-dasharray="6 3"><animate attributeName="stroke-dashoffset" from="18" to="0" dur=".4s" repeatCount="indefinite"/></path></g>`);
jug.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}],{duration:800,delay:t,fill:"both"}).onfinish=()=>jug.remove()})}
const pic=(a,n,vb,art,on)=>`<button class="item${on?" on":""}" data-a="${a}" aria-label="${n}" title="${n}" aria-pressed="${!!on}"><svg viewBox="${vb}" aria-hidden="true">${art}</svg><span>${n}</span></button>`;
function room(k){const w=k==="phat"?["#efe3cd","#dccbab"]:["#e2ece8","#c6d9d4"];
const leaf=(x,y,a)=>`<path d="M${x} ${y}q9-7 19 0q-10 6-19 0Z" fill="#6f8f68" transform="rotate(${a} ${x} ${y})"/>`;
const bamboo=[[96,0],[110,30],[254,14]].map(([x,d])=>`<path d="M${x} 205V${50+d}" stroke="#8aa57f" stroke-width="3" stroke-dasharray="30 2"/>`+[0,1,2,3].map(n=>leaf(x,64+d+n*26,n%2?150:-30)).join("")).join("");
return `<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${w[0]}"/><stop offset="1" stop-color="${w[1]}"/></linearGradient><linearGradient id="out" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#cfe6ee"/><stop offset="1" stop-color="#f6efd9"/></linearGradient><clipPath id="moon"><circle cx="180" cy="112" r="103"/></clipPath></defs>
<rect x="-800" y="-900" width="1960" height="1800" fill="url(#wall)"/><circle cx="180" cy="112" r="103" fill="url(#out)"/><g clip-path="url(#moon)" opacity=".65"><path d="M70 190q55-45 105-12t118-20V230H70Z" fill="#b7cbb3"/>${bamboo}</g><circle cx="180" cy="112" r="106" fill="none" stroke="#8a6445" stroke-width="7"/>
<rect x="-800" y="256" width="1960" height="900" fill="#cfb28d"/><path d="M-800 256H1160M-800 278H1160M-800 306H1160M-800 338H1160M-800 380H1160M-800 430H1160M90 338L20 480M270 338L340 480M90 256L40 348M180 256V348M270 256L320 348" stroke="#a98a66" fill="none" opacity=".6"/><rect x="-800" y="250" width="1960" height="6" fill="#8a6445"/>
<path d="M52 298h10v36H52ZM298 298h10v36h-10Z" fill="#6b4429"/>
<path d="M10 0V46" stroke="#8a6445"/><path d="M0 52q10-12 20 0l-3 24H3Z" fill="#f8d98c" stroke="#8a6445"/>
<g>${[-70,-35,0,30,60].map((a,n)=>leaf(342,300-n*5,a-90)).join("")}<path d="M330 306h24l-4 30h-16Z" fill="#b0704a"/></g>`}
function stage(k){const r=st(k),dirty=Date.now()-r.clean>6048e5;
const screen=x=>`<g transform="translate(${x} 0)"><path d="M0 0H54Q46 174 56 348H0Z" fill="#b7c2bb" opacity=".55"/><path d="M13 0Q8 150 14 300M28 0Q34 150 27 300M42 0Q37 150 44 300" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/></g>`;
const candle=x=>`${r.lamp?`<circle cx="${x}" cy="196" r="24" fill="#ffc75a" opacity=".28"/>`:""}<path d="M${x-12} 202Q${x-17} 220 ${x-7} 225H${x+7}Q${x+17} 220 ${x+12} 202Z" fill="#fff8e6" fill-opacity=".55" stroke="#b9a46e"/><path d="M${x-12} 208Q${x-14} 219 ${x-6} 222H${x+6}Q${x+14} 219 ${x+12} 208Z" fill="#f0bd45"/><ellipse cx="${x}" cy="202" rx="12" ry="3" fill="none" stroke="#b9a46e" stroke-width="1.5"/><path d="M${x} 208v-10" stroke="#6b5530" stroke-width="1.5"/><path d="M${x-7} 225h14l3 4h-20Z" fill="#a88c52"/>${r.lamp?`<path class="flame" d="M${x} 180q9 12 0 19q-9-7 0-19" fill="#f39a2b"/><path d="M${x} 188q4 6 0 10q-4-4 0-10" fill="#fff0a8"/>`:""}`;
let inc="";if(r.inc)[170,180,190].forEach((x,i)=>inc+=`<path d="M180 202L${x} 168" stroke="#8a5a45" stroke-width="2"/><circle cx="${x}" cy="168" r="2" fill="#e8743b"/>${i<2?`<path class="smoke" style="animation-delay:-${i*3}s" d="M${x} 165C${x-9} 145 ${x+10} 128 ${x} 108S${x-8} 74 ${x+5+i*6} 48"/>`:""}`);
return `<svg viewBox="0 0 360 348" role="img" aria-label="Bàn thờ ${ROOMS[k].n}">
<defs><radialGradient id="halo"><stop stop-color="#f6e7bd" stop-opacity=".8"/><stop offset="1" stop-color="#f6e7bd" stop-opacity="0"/></radialGradient></defs>${room(k)}<circle cx="180" cy="105" r="125" fill="url(#halo)"/>${statue(k)}
<defs><radialGradient id="men" cx=".35" cy=".3" r=".8"><stop stop-color="#dcece2"/><stop offset=".55" stop-color="#93b5a5"/><stop offset="1" stop-color="#557568"/></radialGradient><radialGradient id="dong" cx=".35" cy=".3" r=".8"><stop stop-color="#f0d58c"/><stop offset=".55" stop-color="#b08a3c"/><stop offset="1" stop-color="#6b4f1e"/></radialGradient><radialGradient id="cam" cx=".35" cy=".3" r=".8"><stop stop-color="#ffd27a"/><stop offset=".55" stop-color="#ee9526"/><stop offset="1" stop-color="#b85f10"/></radialGradient><radialGradient id="tao" cx=".35" cy=".3" r=".8"><stop stop-color="#d9e58a"/><stop offset=".55" stop-color="#98ad45"/><stop offset="1" stop-color="#5c7328"/></radialGradient><linearGradient id="go" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c99a66"/><stop offset="1" stop-color="#8a5f3a"/></linearGradient></defs>
<path d="M52 218H308L322 288H38Z" fill="url(#go)"/><rect x="38" y="288" width="284" height="12" rx="3" fill="#7d5232"/><path d="M52 236q70-3 130 0t126 0M46 262q80 3 140-1t128 1" stroke="#6f4a2c" stroke-width=".6" fill="none" opacity=".5"/><path d="M40 288h280" stroke="#f0d2a8" opacity=".8"/>
<g transform="translate(-8 0)"><g id="hoa">${flowers(r.flower)}</g><g fill="url(#men)" stroke="#557568" stroke-width=".7"><path d="M70 191Q75 199 67 205Q55 218 70 228H90Q105 218 93 205Q85 199 90 191Z"/><ellipse cx="80" cy="191" rx="10" ry="2.500"/></g><path d="M68 209q-5 8 3 15" stroke="#fff" stroke-width="2.500" fill="none" opacity=".6"/></g>
<g transform="translate(368 0) scale(-1 1)">${flowers(r.flower)}<g fill="url(#men)" stroke="#557568" stroke-width=".7"><path d="M70 191Q75 199 67 205Q55 218 70 228H90Q105 218 93 205Q85 199 90 191Z"/><ellipse cx="80" cy="191" rx="10" ry="2.500"/></g><path d="M68 209q-5 8 3 15" stroke="#fff" stroke-width="2.500" fill="none" opacity=".6"/></g>
<linearGradient id="khoi" gradientUnits="userSpaceOnUse" x1="0" y1="168" x2="0" y2="45"><stop stop-color="#8d928c"/><stop offset="1" stop-color="#8d928c" stop-opacity="0"/></linearGradient>
${candle(124)}${candle(236)}${inc}
<g fill="url(#dong)" stroke="#6b4f1e" stroke-width=".7"><path d="M164 205q-12-1-8 10q2 5 8 4M196 205q12-1 8 10q-2 5-8 4" fill="none" stroke="#8d6d2c" stroke-width="3"/><path d="M167 222l-4 7h7l2-5M193 222l4 7h-7l-2-5"/><path d="M162 202Q158 222 174 226H186Q202 222 198 202Z"/><ellipse cx="180" cy="202" rx="19" ry="4"/></g><ellipse cx="180" cy="202" rx="15" ry="2.400" fill="#b9b2a4"/><path d="M165 211q15 4 30 0" stroke="#f6dfa0" fill="none"/>
<g transform="translate(0 15)">${[150,180,210].map(x=>`<path d="M${x-12} 216Q${x-10} 228 ${x-5} 229H${x+5}Q${x+10} 228 ${x+12} 216Z" fill="#e8f6f8" fill-opacity=".45" stroke="#7f9ea4"/><ellipse class="nuoc" cx="${x}" cy="219" rx="10.5" ry="2.4" fill="#bfe4ee" fill-opacity=".8"/><ellipse cx="${x}" cy="216" rx="12" ry="3" fill="none" stroke="#7f9ea4"/><path d="M${x-8} 221q1 4 4 6" stroke="#fff" stroke-width="1.5" fill="none"/>`).join("")}</g><g transform="translate(0 2)">${offerings(r.offer)}</g>
<g transform="translate(0 48)"><ellipse cx="180" cy="278" rx="52" ry="15" fill="#8d9a96"/><ellipse cx="180" cy="272" rx="52" ry="14" fill="#a5b1ab"/></g>
${dirty?`<g id="bui" fill="#8a8578" opacity=".55">${Array.from({length:70},(_,i)=>`<circle cx="${50+i*97%262}" cy="${195+i*37%45}" r="${1+i%3}"/>`).join("")}</g>`:""}
</svg>`}

let ac;function bell(f=420){try{ac=ac||new AudioContext();ac.resume();[1,2.7].forEach((m,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=f*m;g.gain.setValueAtTime(i?.15:.6,t);g.gain.exponentialRampToValueAtTime(.001,t+4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+4)})}catch(e){}}

const btn=(a,t,on)=>`<button data-a="${a}" class="${on?"on":""}">${t}</button>`;
let out;
const calm=matchMedia("(prefers-reduced-motion:reduce)");
function noise(dur,freq,delay=0,vol=.2){try{tone([],0);const n=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=n;f.type="bandpass";f.frequency.value=freq;g.gain.value=vol;s.connect(f).connect(g).connect(out);s.start(ac.currentTime+delay)}catch(e){}}
function part(svg,html,frames,duration,delay=0){const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.innerHTML=html;svg.append(g);g.animate(frames,{duration,delay,fill:"both",easing:"ease-in-out"}).onfinish=()=>g.remove()}
const at=(x,y,o=1)=>({transform:`translate(${x}px,${y}px)`,opacity:o});
const rnd=n=>Math.random()*n;
function rings(svg,x,y){[0,350,700].forEach(d=>part(svg,`<circle cx="${x}" cy="${y}" r="40" fill="none" stroke="#c8ab6c" stroke-width="1.5"/>`,[{transform:"scale(.3)",transformOrigin:`${x}px ${y}px`,opacity:.9},{transform:"scale(3)",transformOrigin:`${x}px ${y}px`,opacity:0}],2200,d))}
function match(s,x,y,delay=0){noise(.35,3500,delay/1000,.5);part(s,`<path d="M0 0l26 22" stroke="#a9825a" stroke-width="3"/><path d="M0-12q7 9 0 14q-7-5 0-14" fill="#f2a63c"/>`,[at(300,262,0),{...at(x,y),offset:.5},{...at(x,y),offset:.75},at(300,262,0)],1500,delay)}
function deep(){const k=location.hash.slice(1),r=st(k);Object.assign(r,{flower:"",offer:[],inc:0,lamp:0});render();
const s=document.querySelector("#app svg[role=img]");s.scrollIntoView({block:"center"});
const dust=Array.from({length:80},(_,i)=>{const c=document.createElementNS("http://www.w3.org/2000/svg","circle"),y=42+rnd(128);[["cx",145+rnd(70)],["cy",y],["r",.8+rnd(1.6)],["fill","#6f6650"]].forEach(([a,v])=>c.setAttribute(a,v));s.append(c);return{c,y,i}});
const gone=(e,delay)=>e.animate([{opacity:0}],{duration:400,delay,fill:"forwards"});
const wipe=n=>dust.filter(d=>d.i%2===n).forEach(d=>gone(d.c,(d.y-42)*17));
const move=(h,p)=>part(s,h,p.map(([x,y])=>at(x,y)),2600);
const down=[[180,45],[165,62],[196,78],[166,92],[200,108],[152,125],[210,138],[145,155],[215,164],[160,174],[200,174]];
const cloth=c=>`<path d="M-16-9Q-4-16 14-10Q20 2 12 12Q-4 16-15 8Z" fill="${c}" stroke="#8b9590"/><path d="M-10-2q10 6 20 0" fill="none" stroke="#8b9590"/>`;
const orb=k==="vu-tru";
const steps=[
["Hạ hoa cũ, dọn tàn nhang và bơ đèn cũ.",()=>{for(let i=0;i<30;i++){const x=80+rnd(200);part(s,`<circle cx="${x}" cy="${200+rnd(25)}" r="2" fill="#77726a"/>`,[at(0,0),at(340-x,20,0)],1800,rnd(700))}noise(1.2,900,0,.3)}],
["Phủi bụi bằng chổi lông mềm, từ đỉnh xuống đế.",()=>{wipe(0);move(`<path d="M10 6l30 24" stroke="#8a6a48" stroke-width="4"/><path d="M12 8Q-20 6-16-14Q4-18 12 8ZM12 8Q-12 22-24 6Q-10-6 12 8Z" fill="#d8cbb0"/>`,down);[0,.6,1.2,1.8].forEach(d=>noise(.35,3000,d,.2))}],
[orb?"Lau khăn ẩm: vầng trăng, vòng quỹ đạo, tinh thể.":"Lau khăn ẩm thật nhẹ: đỉnh, khuôn mặt, vai, tay, toà sen.",()=>{wipe(1);move(cloth("#a9c4c8"),down);[0,.6,1.2,1.8].forEach(d=>noise(.5,800,d,.25))}],
["Thấm khô từng nếp khắc bằng khăn sạch.",()=>{move(cloth("#f4f2ea"),down);[0,.7,1.4].forEach(d=>noise(.4,1800,d,.15))}],
["Lau kệ, hũ đèn bơ, bát hương và bình hoa.",()=>{const b=s.querySelector("#bui");b&&gone(b,1800);move(cloth("#a9c4c8"),[[55,232],[80,205],[116,210],[140,232],[180,218],[215,232],[244,208],[280,215],[305,232]]);[0,.8,1.6].forEach(d=>noise(.6,700,d,.25))}],
["Rửa chén và thay nước mới.",()=>{[150,180,210].forEach((x,j)=>{for(let i=0;i<8;i++)part(s,`<ellipse cx="${x}" cy="180" rx="1.8" ry="4" fill="#8fb8c4"/>`,[at(0,0),at(0,51,.3)],450,j*700+i*80);tone([1500+j*200],.5,.01,j*.7+.4,.08)})}],
["Xông trầm quanh góc để hoàn tất.",()=>fx("smoke",r)]];
let i=0;const next=()=>{if(!s.isConnected)return;if(i===steps.length){r.clean=Date.now();save();document.querySelector(".fab").classList.remove("due");tone([660,1320],5);for(let j=0;j<18;j++)part(s,`<path d="M${110+rnd(140)} ${40+rnd(150)}l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#e8c56a"/>`,[{opacity:0},{opacity:1},{opacity:0}],1500,rnd(1200));return say("Góc nguyện đã sạch.")}const[t,f]=steps[i++];say(`Bước ${i}/${steps.length}: ${t}`);f();setTimeout(next,2900)};next()}
function fx(t,r){const s=document.querySelector("#app svg[role=img]");if(!s)return;navigator.vibrate&&navigator.vibrate(25);s.scrollIntoView({behavior:calm.matches?"auto":"smooth",block:"center"});if(calm.matches)return;
const fade=(q,delay)=>s.querySelectorAll(q).forEach(e=>e.animate([{opacity:0},{opacity:e.classList.contains("smoke")?.62:1}],{duration:700,delay,fill:"backwards"}));
const broom=()=>{[0,.55,1.1].forEach(d=>noise(.45,1400,d,.45));part(s,`<path d="M0 0L34-80" stroke="#8a6a48" stroke-width="5"/><path d="M-4-6L-22 26M0-4L-8 30M4-4L6 30M8-6L18 24" stroke="#cfc4a8" stroke-width="4" stroke-linecap="round"/>`,[at(50,200,0),at(130,215),at(90,205),at(220,218),at(180,205),at(310,212,0)],2000);for(let i=0;i<30;i++){const x=60+rnd(240),y=200+rnd(35);part(s,`<circle cx="${x}" cy="${y}" r="${1+rnd(2)}" fill="#8a8578"/>`,[at(0,0,.8),at(rnd(40)-10,-rnd(30),0)],900,rnd(1500))}};
const water=d=>{for(let i=0;i<36;i++){const x=50+rnd(260),w=d+rnd(1400);part(s,`<ellipse cx="${x}" cy="60" rx="1.8" ry="4" fill="#8fb8c4"/>`,[at(0,0,0),{...at(0,40),offset:.2},at(0,170,.2)],800,w);if(i%3==0)tone([1400+rnd(900)],.18,.005,w/1000+.7,.05)}};
if(t==="f"){s.querySelector("#hoa").animate([at(0,-70,0),at(0,4),at(0,0)],{duration:1300,easing:"ease-out"});tone([880],2.5,.3,.6,.06);for(let i=0;i<10;i++)part(s,`<ellipse cx="${60+rnd(45)}" cy="110" rx="3" ry="5" fill="#dcb5b8"/>`,[at(0,0,0),{...at(rnd(20)-10,40),offset:.4},at(rnd(30)-15,110,0)],2200,rnd(900))}
if(t==="inc"&&r.inc){match(s,180,168);fade(".smoke",900);fade("circle[fill='#e8743b']",800)}
if(t==="lamp"&&r.lamp){match(s,124,188);match(s,236,188,900);const f=s.querySelectorAll(".flame");[800,1700].forEach((d,i)=>f[i].animate([{opacity:0},{opacity:1}],{duration:400,delay:d,fill:"backwards"}))}
if(t==="bell")rings(s,180,170);
if(t==="broom"||t==="all")broom();
if(t==="water")water(0);
if(t==="all")water(1900);
if(t==="smoke"){noise(2.5,500,0,.15);for(let i=0;i<22;i++)part(s,`<circle cx="${70+rnd(220)}" cy="235" r="${10+rnd(16)}" fill="#cfd2cc"/>`,[at(0,0,0),{...at(rnd(30)-15,-70,.45),offset:.4},at(rnd(60)-30,-200,0)],3200,rnd(1500))}
if(t==="send"||t==="sound")for(let i=0;i<28;i++){const x=110+rnd(140);part(s,`<circle cx="${x}" cy="250" r="${1.5+rnd(2)}" fill="#e8c56a"/>`,[at(0,0,0),{...at(rnd(40)-20,-60),offset:.3},at(180-x,-145,0)],2400,rnd(1200))}}
function hush(){if(out){const o=out;out=null;o.gain.setTargetAtTime(0,ac.currentTime,.08);setTimeout(()=>o.disconnect(),600)}}
function tone(freqs,dur,attack=.01,delay=0,vol=.16){try{ac=ac||new AudioContext();ac.resume();if(!out){out=ac.createGain();out.gain.value=3.5;const c=ac.createDynamicsCompressor();c.threshold.value=-8;c.knee.value=6;c.ratio.value=12;c.attack.value=.003;out.connect(c);c.connect(ac.destination);const n=ac.sampleRate*3.2|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let h=0;h<2;h++){const d=ir.getChannelData(h);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}const rv=ac.createConvolver(),wet=ac.createGain();rv.buffer=ir;wet.gain.value=.3;out.connect(rv).connect(wet).connect(c)}const t=ac.currentTime+delay;if(attack<.05)[freqs[0]*5.4,freqs[0]*8.9].forEach(f=>{if(f>12000)return;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(vol*.3,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(g).connect(out);o.start(t);o.stop(t+.2)});
freqs.forEach((f,i)=>{[0,1.3].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain(),end=t+dur/(1+i*.5);o.frequency.value=f+d;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol/(i+1)/2,t+attack);if(attack>1)g.gain.setValueAtTime(vol/(i+1)/2,t+(end-t)*.65);g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g).connect(out);o.start(t);o.stop(end)})})}catch(e){}}
const SOUNDS={
bh:[()=>tone([220,604,1145],9,.04),"Gõ nhẹ vào thành chuông, rồi lắng nghe đến khi tan."],
br:[()=>tone([220,604],14,4),"Dùi da lộn xoa quanh miệng chuông, tiếng ngân dâng dần."],
gh:[()=>tone([587,1568,2930],7),"Dùi gỗ gõ ghanta: tiếng trong, rõ."],
gr:[()=>tone([587,1568],11,3,0,.12),"Dùi gỗ miết quanh vành ghanta."],
gs:[()=>[0,.22,.44,.66,.9,1.2].forEach(d=>tone([784,1760,3100],2.5,.005,d,.09)),"Lắc chuông ghanta từng hồi."],
ti:[()=>tone([2350,2362,5200],6,.003,0,.12),"Hai chũm chọe tingsha chạm nhau: tiếng cao, vang xa."],
t3:[()=>[0,3.5,7].forEach(d=>tone([2350,2362,5200],5,.003,d,.12)),"Ba tiếng tingsha, mỗi tiếng một hơi thở."]};
const art=s=>`<svg class="ic" viewBox="0 0 160 90" aria-hidden="true"><defs><linearGradient id="br" x1="0" x2="1"><stop stop-color="#5c4013"/><stop offset=".3" stop-color="#f6dc8e"/><stop offset=".55" stop-color="#b8893a"/><stop offset=".8" stop-color="#e3bd66"/><stop offset="1" stop-color="#4f360f"/></linearGradient><linearGradient id="wd" x1="0" x2="1"><stop stop-color="#c99a66"/><stop offset="1" stop-color="#5d3a20"/></linearGradient></defs>${s}</svg>`;
const dots=(y,a,b)=>Array.from({length:13},(_,n)=>`<circle cx="${a+n*(b-a)/12}" cy="${y+Math.sin(n/12*3.14)*5}" r="1.1" fill="#fbe9ae"/>`).join("");
const disc=(x,y)=>`<circle cx="${x}" cy="${y}" r="27" fill="url(#br)" stroke="#4f360f"/>`+[22,17,12].map(r=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#6b4c18" stroke-width=".8"/>`).join("")+`<circle cx="${x}" cy="${y}" r="8" fill="url(#br)" stroke="#4f360f"/><circle cx="${x-2}" cy="${y-2}" r="2" fill="#fff6cf"/><path d="M${x-20} ${y-6}a21 21 0 0 1 14-15" stroke="#fff3c0" stroke-width="2" fill="none" opacity=".8"/>`;
const TOOLS=[
["Chuông xoay (singing bowl)","",art(`<ellipse cx="66" cy="76" rx="48" ry="11" fill="#8c2f35"/><ellipse cx="66" cy="72" rx="42" ry="8" fill="#b6474a"/><path d="M24 30C24 60 36 74 66 74S108 60 108 30Z" fill="url(#br)" stroke="#4f360f"/><ellipse cx="66" cy="30" rx="42" ry="9" fill="#5c4013" stroke="#f2d888" stroke-width="3"/><ellipse cx="66" cy="32" rx="34" ry="5" fill="#8a6424"/><path d="M27 42q39 13 78 0M32 56q34 14 68 0" fill="none" stroke="#6b4c18"/>${dots(44,30,102)}<path d="M120 80L146 24" stroke="url(#wd)" stroke-width="9" stroke-linecap="round"/><path d="M135 48L146 24" stroke="#7a2e2e" stroke-width="12" stroke-linecap="round"/>`),[["bh","Gõ chuông"],["br","Xoa miệng chuông"]]],
["Pháp khí ghanta","",art(`<path d="M48 80C62 70 58 54 62 44Q65 34 75 34T88 44C92 54 88 70 102 80Z" fill="url(#br)" stroke="#4f360f"/><ellipse cx="75" cy="80" rx="28" ry="5" fill="#6b4c18" stroke="#f2d888" stroke-width="2"/><path d="M57 68q18 7 36 0M63 46q12 5 24 0" fill="none" stroke="#5c4013" stroke-width="2"/>${dots(68,59,91)}<path d="M71 35V24h8v11Z" fill="url(#br)"/><circle cx="75" cy="21" r="6.500" fill="url(#br)" stroke="#4f360f"/><path d="M75 15V3M69 17C57 14 62 3 72 6M81 17C93 14 88 3 78 6" fill="none" stroke="url(#br)" stroke-width="2.500"/><path d="M115 82L136 26" stroke="url(#wd)" stroke-width="8" stroke-linecap="round"/>`),[["gh","Gõ"],["gr","Miết vành"],["gs","Lắc chuông"]]],
["Chuông tingsha Tây Tạng","",art(`<path d="M45 52C52 0 108 0 115 52" fill="none" stroke="#6d4024" stroke-width="3.500"/><path d="M45 52C52 0 108 0 115 52" fill="none" stroke="#c99a66" stroke-width="1" stroke-dasharray="3 3"/>${disc(45,55)}${disc(115,55)}`),[["ti","Chạm một tiếng"],["t3","Ba tiếng"]]]];
const tools=()=>`<section><details class="tools-fold"><summary>Pháp cụ <span style="font:300 .78rem 'Be Vietnam Pro',sans-serif;color:var(--soft)">3 loại chuông · chạm để mở</span></summary><div class="tool-list"><div class="row">${btn("hush","Dừng âm thanh")}</div>${TOOLS.map(([n,d,a,b])=>`<div class="tool">${a}<b>${n}</b><div class="row">${b.map(([i,t])=>btn("p:"+i,t)).join("")}</div></div>`).join("")}</div></details></section>`;
const SKY={full:["#1c2a52","#5a6f9c","Đêm trăng tròn","Trăng tròn đầy, lòng biết ơn trọn vẹn."],new:["#121a33","#3d4f6e","Đêm trăng non","Trăng non vừa nhú, gửi một ý nguyện mới."],old:["#191428","#5b4a5e","Đêm trăng tàn","Trăng tàn dần, nhẹ lòng buông điều cũ."]};
const skyNow=()=>{const a=((Date.now()-Date.UTC(2000,0,6,18,14))/864e5)%29.53;return a<11?"new":a<19?"full":"old"};
function sky(m,full){const[a,b]=SKY[m],id="sky"+m+(full?1:0);
const stars=Array.from({length:m==="full"?35:90},(_,i)=>`<circle cx="${i*137%360}" cy="${i*89%290}" r="${.5+i%3*.45}" fill="#fff"><animate attributeName="opacity" values="1;.25;1" dur="${2+i%5}s" repeatCount="indefinite"/></circle>`).join("");
const orb=m==="full"?`<circle cx="260" cy="90" r="60" fill="#fdf3c8" opacity=".18"/><circle cx="260" cy="90" r="38" fill="#fbf3d0"/><g fill="#d9d0ab" opacity=".55"><circle cx="248" cy="80" r="9"/><circle cx="272" cy="98" r="7"/><circle cx="256" cy="108" r="4"/></g>`:m==="new"?`<path d="M258 56a36 36 0 1 1-12 68a42 42 0 0 0 12-68Z" fill="#f4efd6"/>`:`<path d="M112 90a36 36 0 1 0 12 68a42 42 0 0 1-12-68Z" fill="#e3b98a" opacity=".8"/>`;
const cloud=(y,s,d)=>`<g fill="#fff" opacity=".09"><g transform="translate(0 ${y}) scale(${s})"><ellipse rx="45" ry="13"/><ellipse cx="8" cy="-10" rx="24" ry="15"/></g><animateTransform attributeName="transform" type="translate" values="-70 0;430 0" dur="${d}s" begin="-${d/2}s" repeatCount="indefinite"/></g>`;
return `<svg viewBox="0 0 360 420" ${full?'preserveAspectRatio="xMidYMax slice" style="height:100%;border:0;border-radius:0"':'role="img" aria-label="Bầu trời"'}><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="neb"><stop stop-color="#9a86e0" stop-opacity=".5"/><stop offset="1" stop-color="#9a86e0" stop-opacity="0"/></radialGradient><radialGradient id="neb2"><stop stop-color="#4fb6c4" stop-opacity=".35"/><stop offset="1" stop-color="#4fb6c4" stop-opacity="0"/></radialGradient></defs><rect width="360" height="420" fill="url(#${id})"/><ellipse cx="170" cy="170" rx="250" ry="62" fill="url(#neb)" transform="rotate(-32 170 170)"/><ellipse cx="80" cy="90" rx="110" ry="80" fill="url(#neb2)"/><ellipse cx="290" cy="250" rx="120" ry="90" fill="url(#neb2)"/>${Array.from({length:130},(_,i)=>{const t=i*7.3%360,o=(i*53%41)-20;return `<circle cx="${t}" cy="${290-t*.66+o}" r="${.3+i%3*.25}" fill="#dcd6ff" opacity=".7"/>`}).join("")}${[60,95,135].map((r,n)=>`<circle cx="180" cy="190" r="${r}" fill="none" stroke="#cfc4ff" stroke-width=".6" opacity=".18"><animate attributeName="opacity" values=".05;.3;.05" dur="8s" begin="${n}s" repeatCount="indefinite"/></circle>`).join("")}${stars}${orb}${cloud(110,1,70)}${cloud(200,.7,100)}<path d="M0 360Q90 320 190 355T360 335V420H0Z" fill="#3f5248"/><path d="M0 395Q120 360 240 390T360 380V420H0Z" fill="#2c3b34"/><g fill="#1d2622"><circle cx="105" cy="337" r="8"/><path d="M96 368q0-25 12-23q9 3 8 16l14 9Z"/></g></svg>`}
function skyRoom(){const m=SKY[data.sky]?data.sky:skyNow();return `<div class="row">${btn("go:chon","Đổi góc cầu nguyện")}</div><h2>Dưới bầu trời</h2><p>${ROOMS["vu-tru"].call}</p><button class="skybtn" data-a="gaze" aria-label="Ngước nhìn bầu trời">${sky(m)}</button><div class="row">${Object.entries(SKY).map(([i,v])=>btn("sky:"+i,v[2],i===m)).join("")}</div><p id="msg" aria-live="polite">${SKY[m][3]}</p><section><h2>Viết giữa trời</h2><textarea id="pray" aria-label="Lời cầu nguyện" placeholder="Lời nguyện…"></textarea><div class="row">${btn("send","Thả lời nguyện lên trời")}</div></section>`}
function gaze(){const d=document.createElement("div");d.id="gaze";d.innerHTML=sky(SKY[data.sky]?data.sky:skyNow(),true)+`<button>Trở về</button>`;d.onclick=()=>d.remove();document.body.append(d)}
const mstate=k=>{data.mala=data.mala||{};return data.mala[k]=data.mala[k]||{n:0,v:0}};
const mtext=m=>`Vòng này: ${m.n}/108 hạt. Đã trọn ${m.v} vòng.`;
function mala(){const m=mstate(location.hash.slice(1));return `<section><details class="tools-fold compact-fold"><summary>Chuỗi hạt 108 <span class="fold-hint">${m.n}/108 hạt · ${m.v} vòng</span></summary><div class="fold-body"><button class="mala" data-a="bead" aria-label="Lần một hạt"><svg viewBox="0 0 360 360" aria-hidden="true">${Array.from({length:108},(_,i)=>{const t=i/108*2*Math.PI-Math.PI/2;return `<circle class="${i<m.n?"done":""}" cx="${180+165*Math.cos(t)}" cy="${180+165*Math.sin(t)}" r="4.3"/>`}).join("")}<text id="count" x="180" y="200">${m.n}</text></svg></button><p id="mtext" aria-live="polite">${mtext(m)}</p><div class="row">${btn("reset","Đếm lại từ đầu")}</div></div></details></section>`}
function bead(reset){const m=mstate(location.hash.slice(1));if(reset){m.n=0;m.v=0}else{if(m.n===108)m.n=0;m.n++;navigator.vibrate&&navigator.vibrate(m.n===108?200:20);if(m.n===108){m.v++;bell()}else tone([1500],.12,.004,0,.08)}save();
document.querySelectorAll(".mala circle").forEach((c,i)=>c.classList.toggle("done",i<m.n));document.getElementById("count").textContent=m.n;document.getElementById("mtext").textContent=m.n===108?`Trọn một chuỗi 108. Đã trọn ${m.v} vòng.`:mtext(m)}
const ico=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TABS=[["cung","Dâng cúng",ico('<path d="M12 4q4 5 0 11q-4-6 0-11ZM12 15Q4 16 3 9q7 0 9 6q2-6 9-6q-1 7-9 6M6 20h12"/>')],["cu","Pháp cụ",ico('<path d="M6 17q2-2 2-7a4 4 0 0 1 8 0q0 5 2 7ZM10 20h4M12 6V3"/>')],["chuoi","Chuỗi hạt",ico([0,1,2,3,4,5,6,7].map(i=>`<circle cx="${12+7*Math.cos(i*.785)}" cy="${11+7*Math.sin(i*.785)}" r="2"/>`).join("")+'<path d="M12 20v3"/>')]];
let tab="";
function showTab(){app.querySelectorAll(".pane").forEach(p=>p.hidden=p.dataset.p!==tab);app.querySelectorAll(".tabs button").forEach(b=>{const on=b.dataset.a==="tab:"+tab;b.classList.toggle("on",on);b.setAttribute("aria-expanded",on)});view()}
function group(){const d=[...app.querySelectorAll("details:not(.info)")];if(!d.length)return;const nav=document.createElement("div");nav.className="tabs";nav.innerHTML=TABS.map(([i,n,c])=>`<button data-a="tab:${i}">${c}<span>${n}</span></button>`).join("");d[0].before(nav);
d.forEach((e,j)=>{e.open=true;let w=e.closest("section");if(!w){w=document.createElement("section");e.before(w);w.append(e)}w.className="pane";w.dataset.p=["cung","chuoi","cu"][j]});showTab()}
function view(){const svg=app.querySelector(".scene svg");if(!svg||app.querySelector(".scene.sky"))return;
const open=!!tab;document.body.classList.toggle("sheet",open);if(open)scrollTo(0,0);svg.setAttribute("viewBox",open?"0 -8 360 356":"0 -90 360 500")}
function immersive(){const k=location.hash.slice(1),on=!!ROOMS[k];document.body.classList.toggle("full",on);document.body.classList.remove("sheet");if(!on)return;
const sky=k==="vu-tru",svg=app.querySelector(sky?".skybtn svg":'svg[role=img]');if(!svg)return;
const scene=document.createElement("div");scene.className="scene"+(sky?" sky":"");
const h=app.querySelector("h2"),call=h.nextElementSibling,node=sky?svg.parentElement:svg;node.before(scene);
const head=document.createElement("div");head.className="head";head.append(h,call);scene.append(head,node);
const foot=document.createElement("div");foot.className="foot";
if(sky){const r=app.querySelector('[data-a="sky:new"]').parentElement;foot.append(r);
svg.setAttribute("viewBox","0 -120 360 580");svg.insertAdjacentHTML("beforeend",'<rect x="-10" y="418" width="380" height="44" fill="#2b3b34"/>');svg.setAttribute("preserveAspectRatio","xMidYMax slice");const bg=svg.querySelector("rect");bg.setAttribute("y",-120);bg.setAttribute("height",540)}
const msg=app.querySelector("#msg");if(msg)foot.append(msg);scene.append(foot);
const top=app.querySelector(".theme-wrap");app.prepend(scene);app.prepend(top);
scene.style.marginTop="0px";scene.style.marginTop=-(scene.getBoundingClientRect().top+scrollY)+"px";view()}
function render(){
document.documentElement.classList.toggle("cosmos",location.hash==="#vu-tru");
document.getElementById("gaze")?.remove();
const k=location.hash.slice(1),R=ROOMS[k];
if(k==="vu-tru")app.innerHTML=skyRoom();
else if(R){const r=st(k),days=Math.floor((Date.now()-r.clean)/864e5);
app.innerHTML=`<div class="row">${btn("go:chon","Đổi góc cầu nguyện")}</div><h2>${R.n}</h2><p>${R.call}</p>${stage(k)}
<p id="msg" aria-live="polite"></p>
<details class="tools-fold offering-fold"><summary>Dâng cúng <span class="fold-hint">${r.flower?"Đã dâng hoa":"Chọn hoa"} · ${r.inc?"Đã thắp nhang":"Nhang tắt"} · ${r.lamp?"Đèn sáng":"Đèn tắt"}</span></summary><div class="fold-body"><p class="fold-label">Chọn hoa dâng cúng</p><div class="row offer-row">${[["sen","Hoa sen"],["sung","Hoa súng"],["cuc","Cúc vàng"]].map(([f,n])=>pic("f:"+f,n,"40 106 82 88",flowers(f),r.flower===f)).join("")}</div>${[["cam","chuoi","tao"],["sua","bo","chay"]].map(g=>`<div class="row offer-row">${g.map(f=>pic("o:"+f,FOODS[f][0],`${["sua","bo","chay"].includes(f)?154:74} 234 52 52`,offerings([f]),(r.offer||[]).includes(f))).join("")}</div>`).join("")}<p class="fold-label">Nghi thức</p><div class="row offer-row">${pic("inc",r.inc?"Tắt nhang":"Thắp nhang","0 0 60 60",'<path d="M22 40L18 10M30 40V7M38 40l4-30" stroke="#8a4f35" stroke-width="2"/><g fill="#f0702c"><circle cx="18" cy="10" r="2.5"/><circle cx="30" cy="7" r="2.5"/><circle cx="42" cy="10" r="2.5"/></g><path d="M14 38q0 18 16 18t16-18Z" fill="#b08a3c"/><ellipse cx="30" cy="38" rx="17" ry="4" fill="#d9bb6c"/>',r.inc)}${pic("lamp",r.lamp?"Tắt đèn":"Thắp đèn","0 0 60 60",'<path d="M16 28q-6 20 8 24h12q14-4 8-24Z" fill="#fff6dc" stroke="#b9a46e"/><path d="M15 36q-1 13 10 14h10q11-1 10-14Z" fill="#f0bd45"/><path d="M30 5q11 14 0 23q-11-9 0-23Z" fill="#f39a2b"/><path d="M30 14q5 8 0 13q-5-5 0-13Z" fill="#fff0a8"/>',r.lamp)}${pic("bell","Thỉnh chuông","0 0 60 60",'<ellipse cx="30" cy="51" rx="23" ry="6" fill="#8d5f5a"/><path d="M9 25q2 26 21 26t21-26Z" fill="#b08a3c"/><ellipse cx="30" cy="25" rx="21" ry="6" fill="#6b4f1e" stroke="#e8cd84" stroke-width="2.5"/><path d="M36 23L53 6" stroke="#8a6a48" stroke-width="5" stroke-linecap="round"/>')}</div><div class="row offer-row">${pic("thay","Thay nước mới","0 0 60 60",'<path d="M20 9q-12 2 2 24h20q12-20 0-23Z" fill="#dcece2" stroke="#557568"/><path d="M20 10l-9-3 8 11" fill="#dcece2" stroke="#557568"/><path d="M11 9q-4 16 6 30" fill="none" stroke="#4aa6c8" stroke-width="3" stroke-dasharray="7 4"/><path d="M8 41q2 14 10 14h8q8 0 10-14Z" fill="#cdeaf2" stroke="#5f8791"/>')}</div></div></details>
${mala()}${tools()}
<section><h2>Lời cầu nguyện</h2><textarea id="pray" aria-label="Lời cầu nguyện" placeholder="Lời nguyện…"></textarea><div class="row">${btn("send","Gửi lời nguyện")}</div></section>
<div class="dock"><div id="clean" class="panel" hidden><b>Thanh tẩy góc nguyện</b><p>Lần gần nhất: ${days?days+" ngày trước":"hôm nay"}</p><div class="row">${btn("deep",k==="vu-tru"?"Lau dọn chi tiết":"Lau tượng và dọn chi tiết")}${btn("c:smoke","Xông trầm")}${btn("c:all","Dọn mới toàn bộ")}</div></div><button class="fab${days>=7?" due":""}" data-a="fab" aria-label="Thanh tẩy góc nguyện" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M10 4q7 8 7 11.500a7 6.500 0 0 1-14 0Q3 12 10 4ZM19 2v7M15.500 5.500h7"/></svg></button></div>`}
else if(k==="chon")app.innerHTML=`<h2>Bạn muốn cầu nguyện ở đâu?</h2><p>Inner temple là góc tĩnh lặng trên điện thoại. Chọn một không gian, dành vài phút thở chậm, dâng hoa, lần chuỗi và gửi lời nguyện.</p>${Object.entries(ROOMS).map(([i,v])=>`<button class="choice" data-a="go:${i}"><b>${v.n}</b>${v.s}</button>`).join("")}<details class="tools-fold info"><summary>Hướng dẫn cầu nguyện</summary><ol><li>Ngồi thoải mái, hít thở chậm 3 lần.</li><li>Chọn không gian. Nếu muốn, dâng hoa, thắp đèn, thắp nhang.</li><li>Niệm danh hiệu hoặc lần chuỗi, giữ tâm vào từng tiếng.</li><li>Nói lời biết ơn, điều sám hối và điều mong lành.</li><li>Hồi hướng: nguyện cho mình và mọi người được bình an.</li></ol></details>
<details class="tools-fold info"><summary>Đọc kinh, tìm hiểu Phật giáo</summary><ul>${[["kinhnikaya.org","Kinh Nikaya tiếng Việt"],["suttacentral.net","Kinh tạng đối chiếu nhiều ngôn ngữ"],["budsas.net","BuddhaSasana: kinh và bài học Phật"]].map(([u,d])=>`<li><a href="https://${u}" target="_blank" rel="noopener noreferrer"><b>${u}</b><span>${d}</span></a></li>`).join("")}</ul></details>
<div class="row">${btn("go:","Trở ra cửa")}</div>`;
else app.innerHTML=`<h1>Inner temple</h1><div class="door" id="door"><div class="leaf l"></div><div class="leaf r"></div></div><div class="row">${btn("enter","Mở cửa bước vào")}</div>`;
const saved=localStorage.getItem("innerTheme"),theme=["yellow","green"].includes(saved)?saved:"blue";
document.documentElement.dataset.theme=theme;
app.insertAdjacentHTML("afterbegin",`<div class="theme-wrap"><button data-a="themes" aria-label="Chọn màu" aria-expanded="false">${ico('<path d="M12 3a9 9 0 1 0 0 18q3 0 1.500-3t2.500-3h2q3 0 3-3a9 9 0 0 0-9-9Z"/><path d="M7.500 11h.01M10 7h.01M15 7.500h.01"/>')}</button><div class="theme-pop" hidden>${[["blue","Xanh lam"],["yellow","Vàng"],["green","Xanh lá"]].map(([v,n])=>btn("theme:"+v,n,theme===v)).join("")}</div></div>`);
group();
const doi=app.querySelector('[data-a="go:chon"]');if(doi){const row=doi.parentElement;app.querySelector(".theme-wrap").prepend(doi);doi.innerHTML=ico('<path d="M3 11l9-8 9 8M5 9.500V20h5v-6h4v6h5V9.500"/>');doi.setAttribute("aria-label","Trang chọn góc cầu nguyện");row.remove()}
immersive();
}

const say=t=>document.getElementById("msg").textContent=t;
app.onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;
const [a,v]=b.dataset.a.split(":"),k=location.hash.slice(1);
if(a==="theme"){document.documentElement.dataset.theme=v;localStorage.setItem("innerTheme",v);app.querySelectorAll(".theme-pop button").forEach(x=>x.classList.toggle("on",x.dataset.a==="theme:"+v));app.querySelector(".theme-pop").hidden=true;app.querySelector("[data-a=themes]").setAttribute("aria-expanded",false);return}
if(a==="themes"){const p=app.querySelector(".theme-pop");p.hidden=!p.hidden;b.setAttribute("aria-expanded",!p.hidden);return}
if(a==="tab"){tab=tab===v?"":v;return showTab()}
if(a==="go"){if(v)location.hash=v;else{history.length;location.hash="cua"}return scrollTo(0,0)}
if(a==="enter"){bell(300);b.disabled=true;document.getElementById("door").classList.add("open");return setTimeout(()=>location.hash="chon",1500)}
if(a==="fab"){const p=document.getElementById("clean");p.hidden=!p.hidden;b.setAttribute("aria-expanded",!p.hidden);return}
if(a==="deep")return deep();
if(a==="gaze")return gaze();
if(a==="sky")data.sky=v;
if(a==="bead"||a==="reset")return bead(a==="reset");
if(a==="hush")return hush();
if(a==="p"){hush();SOUNDS[v][0]();st(location.hash.slice(1)).clean=Date.now();save();document.querySelector(".fab")?.classList.remove("due");navigator.vibrate&&navigator.vibrate(25);if(!calm.matches){const ic=b.closest(".tool").querySelector("svg.ic");rings(ic,80,45);ic.animate([0,-5,5,-3,2,0].map(d=>({transform:`rotate(${d}deg)`})),{duration:700})}return}
const r=st(k),box=document.getElementById("pray"),text=box.value;let m="";
if(a==="f"){r.flower=r.flower===v?"":v;m=r.flower?"Hoa đã dâng lên với lòng thành.":"Đã cất hoa."}
if(a==="o"){const l=r.offer||[];const chay=k=>["sua","bo","chay"].includes(k),same=l.filter(x=>chay(x)===chay(v));r.offer=l.includes(v)?l.filter(x=>x!==v):[...l.filter(x=>chay(x)!==chay(v)),...(chay(v)?same.slice(-1):[]),v];m=r.offer.includes(v)?"Lễ vật đã dâng lên.":"Đã cất lễ vật."}
if(a==="thay")m="Đã thay nước mới.";
if(a==="inc"){r.inc^=1;m=r.inc?"Nén hương đã thắp.":"Nhang đã tắt."}
if(a==="lamp"){r.lamp^=1;m=r.lamp?"Đèn sáng, lòng cũng sáng.":"Đèn đã tắt."}
if(a==="bell"){bell();fx("bell");return say("")}
if(a==="send"){if(!text.trim())return say("Bạn hãy viết đôi lời trước khi gửi.");bell();box.classList.add("gone");fx("send",r);say("Lời nguyện đã được gửi đi. Nguyện bạn bình an.");return setTimeout(()=>{box.value="";box.classList.remove("gone")},2500)}
if(a==="c"){
if(v==="bell")bell(660);
if(v==="all"){r.flower="";r.offer=[];r.inc=0;r.lamp=0}
r.clean=Date.now();
m={broom:"Bụi đã được phất sạch.",water:"Nước trong đã rảy, góc nguyện tươi mát.",smoke:"Hương trầm lan nhẹ, không gian thanh khiết.",bell:"Tiếng chuông trong xua đi nặng nề.",all:"Đã dọn mới.",sound:"Âm thanh đã lắng, góc nguyện được thanh tẩy."}[v]}
save();const y=scrollY;render();const n=document.getElementById("pray");n.value=text;scrollTo(0,y);const dang=(a==="f"&&r.flower)||(a==="o"&&r.offer.includes(v));
say(dang?m+" Nước đã thay mới.":m);if(a!=="thay")fx(a==="c"?v:a,r);
if(dang||a==="thay"){if(a==="thay")document.querySelector("#app svg[role=img]").scrollIntoView({block:"center"});refill()}};
addEventListener("hashchange",()=>{hush();render()});render();
