let GEN=0;const $=s=>document.querySelector(s),sleep=ms=>{const g=GEN;return new Promise((r,j)=>setTimeout(()=>g==GEN?r():j('x'),ms))};
const P=[1,6,2,6,3,6,4,6,5,6,6,5,6,4,6,3,6,2,6,1,6,0,7,0,8,0,8,1,8,2,8,3,8,4,8,5,9,6,10,6,11,6,12,6,13,6,14,6,14,7,14,8,13,8,12,8,11,8,10,8,9,8,8,9,8,10,8,11,8,12,8,13,8,14,7,14,6,14,6,13,6,12,6,11,6,10,6,9,5,8,4,8,3,8,2,8,1,8,0,8,0,7,0,6];
const S=[0,13,26,39],CC=['var(--red)','var(--grn)','var(--yel)','var(--blu)'],Y0=[[0,0],[9,0],[9,9],[0,9]],CO=[[-.7,0],[0,-.7],[.7,0],[0,.7]],IC=Object.fromEntries(['r','d','j'].map(k=>[k,'<svg class="ic"><use href="#i-'+k+'"/></svg>']));
const H=(k,i)=>[[1+i,7],[7,1+i],[13-i,7],[7,13-i]][k];
const K=['sub','pl','m1','m2','go','turn','roll','r','d','j','hr','hd','hj','pick','none','win','again','jc'];
const T={
id:['Ludo dengan skill gila','Pemain','Lawan Bot','Main Bareng','Mulai','Giliran','Lempar','Roket','Limbo','Penjara','Pilih bidak musuh untuk dihantam roket','Pilih bidak musuh untuk dibuang ke Limbo','Pilih bidak musuh di kandang untuk dipenjara','Pilih bidak','Tidak ada langkah','Menang!','Main lagi','Rantai retak! Butuh 6 lagi'],
en:['Ludo with wild powers','Players','Vs Bot','Pass & Play','Start','Turn','Roll','Rocket','Limbo','Prison','Pick an enemy pawn to strike with a rocket','Pick an enemy pawn to banish to Limbo','Pick an enemy pawn in its yard to jail','Pick a pawn','No moves','Wins!','Play again','Chain cracked! One more 6'],
ja:['とんでもない能力つきルドー','人数','CPUと対戦','みんなで','スタート','手番','サイコロ','ロケット','リンボ','牢獄','ロケットで攻撃する相手の駒を選択','リンボに飛ばす相手の駒を選択','ホームにいる相手の駒を投獄','駒を選択','動かせる駒なし','勝利!','もう一度','鎖にヒビ!あと6を1回'],
zh:['带超能力的飞行棋','人数','对战电脑','本地对战','开始','回合','掷骰','火箭','灵薄狱','监牢','选择要用火箭击中的敌方棋子','选择要放逐到灵薄狱的敌方棋子','选择停机坪中的敌方棋子关押','选择棋子','无法移动','获胜!','再来一局','锁链裂开!还需再掷一次6'],
th:['ลูโดสุดป่วนพร้อมสกิล','ผู้เล่น','เล่นกับบอท','เล่นด้วยกัน','เริ่ม','ตา','ทอย','จรวด','ลิมโบ','คุก','เลือกหมากศัตรูที่จะยิงด้วยจรวด','เลือกหมากศัตรูที่จะส่งไปลิมโบ','เลือกหมากศัตรูในคอกเพื่อขังคุก','เลือกหมาก','เดินไม่ได้','ชนะ!','เล่นอีกครั้ง','โซ่ร้าว! ต้องทอย 6 อีกครั้ง'],
hi:['जबरदस्त पावर वाला लूडो','खिलाड़ी','बॉट से खेलें','साथ खेलें','शुरू','बारी','पासा','रॉकेट','लिम्बो','जेल','रॉकेट से मारने के लिए दुश्मन की गोटी चुनें','लिम्बो में भेजने के लिए दुश्मन की गोटी चुनें','घर में बैठी दुश्मन की गोटी को जेल में डालें','गोटी चुनें','कोई चाल नहीं','जीत!','फिर खेलें','ज़ंजीर टूटी! एक और 6 चाहिए']};
const LN=[['id','Indonesia'],['en','English'],['ja','日本語'],['zh','中文'],['th','ไทย'],['hi','हिन्दी']];
K.push('online','host','join','code','wait','err','share','quit','qask','qreq','yes','no','qwait','qdeny','you','hr1');
const X={id:['Main online','Buat room','Gabung','Kode room','Menunggu pemain…','Gagal terhubung. Cek kode room.','Bagikan link','Keluar','Keluar dari game?','ingin mengakhiri game. Setuju?','Ya','Batal','Menunggu konfirmasi pemain lain…','Ada pemain yang menolak keluar','Kamu','Pilih bidakmu yang mau diterbangkan roket'],
en:['Play online','Create room','Join','Room code','Waiting for players…','Connection failed. Check the room code.','Share link','Quit','Quit the game?','wants to end the game. Agree?','Yes','Cancel','Waiting for other players to confirm…','A player declined to quit','You','Pick your pawn to launch'],
ja:['オンライン対戦','ルーム作成','参加','ルームコード','プレイヤーを待っています…','接続に失敗しました。コードを確認してください。','リンクを共有','終了','ゲームを終了しますか?','がゲーム終了を希望しています。同意しますか?','はい','キャンセル','他のプレイヤーの確認を待っています…','終了が拒否されました','あなた','発射する自分の駒を選択'],
zh:['在线对战','创建房间','加入','房间代码','等待玩家加入…','连接失败,请检查房间代码。','分享链接','退出','要退出游戏吗?','想结束游戏。是否同意?','是','取消','等待其他玩家确认…','有玩家拒绝退出','你','选择要发射的己方棋子'],
th:['เล่นออนไลน์','สร้างห้อง','เข้าร่วม','รหัสห้อง','กำลังรอผู้เล่น…','เชื่อมต่อไม่สำเร็จ ตรวจสอบรหัสห้อง','แชร์ลิงก์','ออก','ออกจากเกมหรือไม่?','ต้องการจบเกม คุณเห็นด้วยไหม?','ใช่','ยกเลิก','กำลังรอผู้เล่นคนอื่นยืนยัน…','มีผู้เล่นปฏิเสธการออก','คุณ','เลือกหมากของคุณที่จะส่งขึ้นจรวด'],
hi:['ऑनलाइन खेलें','रूम बनाएं','जुड़ें','रूम कोड','खिलाड़ियों का इंतज़ार…','कनेक्शन विफल। रूम कोड जांचें।','लिंक शेयर करें','बाहर','गेम से बाहर निकलें?','गेम खत्म करना चाहता है। सहमत हैं?','हां','रद्द करें','दूसरे खिलाड़ियों की पुष्टि का इंतज़ार…','किसी खिलाड़ी ने मना कर दिया','आप','रॉकेट से उड़ाने के लिए अपनी गोटी चुनें']};
for(const l in X)T[l].push(...X[l]);
let lang='id',G=null,N=4,BOT=1;const t=k=>T[lang][K.indexOf(k)];
const B=$('#b'),c=()=>B.offsetWidth/15,toast=m=>$('#ms').textContent=m||'';
const el=(cl,x,y,h,css)=>{const d=document.createElement('div');d.className=cl;d.style.cssText=`--x:${x};--y:${y};`+(css||'');d.innerHTML=h||'';B.append(d);return d};
const safe=i=>i%13==0||i%13==8,idx=q=>q.p>0&&q.p<52&&q.d<0?(S[q.c]+q.p-1)%52:-1;
const isBot=()=>G.bots.includes(G.cur),mine=()=>G.me.includes(G.cur),clr=()=>G.pcs.forEach(q=>q.can=0);
let conns=[],hc,peer,Q=Promise.resolve();
const bc=m=>conns.forEach(c=>c.open&&c.send(m)),R=(a,b)=>[...Array(b-a)].map((_,i)=>a+i),ACT=n=>[[0,2],[0,1,2],[0,1,2,3]][n-2];
function pos(q){const k=q.c,p=q.p;
 if(!p)return[Y0[k][0]+[1.3,3.7][q.i%2],Y0[k][1]+[1.3,3.7][q.i>>1]];
 if(p<52){const i=(S[k]+p-1)%52*2;return[P[i],P[i+1]]}
 if(p<57)return H(k,p-52);return[7+CO[k][0],7+CO[k][1]]}

for(let k=0;k<4;k++){el('yd',Y0[k][0],Y0[k][1],'','--k:'+CC[k]);for(let i=0;i<4;i++)el('sl',Y0[k][0]+[1.25,3.65][i%2],Y0[k][1]+[1.25,3.65][i>>1],'','--k:'+CC[k]);for(let i=0;i<5;i++)el('k',...H(k,i),'','background:'+CC[k])}
el('ctr',6,6,'<div class="lgc"><svg><use href="#em"/></svg></div>');for(let i=0;i<52;i++)el('k',P[2*i],P[2*i+1],safe(i)?'★':'',i%13==0?'background:'+CC[i/13]+';color:#fff':'');

const an=(q,kf,d,keep)=>{const A=q.el.firstChild.animate(kf.map(s=>({transform:'rotateX(-36deg) '+s})),{duration:d,fill:'forwards',easing:'ease-in-out'});A.onfinish=()=>keep||A.cancel();return A};
const hop=q=>an(q,['translateY(0)',`translateY(${-c()*.5}px)`,'translateY(0)'],190);
function fx(x,y,col){const r=el('rg',x,y,'','border-color:'+col);setTimeout(()=>r.remove(),700);
 for(let i=0;i<14;i++){const s=el('sp',x+.5,y+.5,'','background:'+col),a=i/14*6.28,d=c()*(1+Math.random()*1.5);
  s.animate([{transform:'translate3d(0,0,0)',opacity:1},{transform:`translate3d(${Math.cos(a)*d}px,${Math.sin(a)*d}px,${c()*(1+Math.random()*2.5)}px)`,opacity:0}],{duration:750,easing:'ease-out'}).onfinish=()=>s.remove()}}
const shake=()=>$('#stg').animate([{transform:'translate(0)'},{transform:'translate(-7px,4px)'},{transform:'translate(6px,-4px)'},{transform:'translate(0)'}],{duration:320});
async function hit(a,vs){if(!vs.length)return;fx(...pos(a),'#fff');shake();
 an(a,['translateY(0)',`translateY(${-c()}px) scale(1.2)`,'translateY(0) scaleY(.8)','translateY(0)'],420);
 vs.forEach(v=>{v.p=0;v.j=0;v.el.style.transition='transform .95s cubic-bezier(.3,.1,.3,1)';
  an(v,['translateY(0) rotateY(0)',`translateY(${-c()*5.5}px) rotateY(540deg) scale(1.6)`,'translateY(0) rotateY(1080deg)'],950)});
 render();await sleep(1000);vs.forEach(v=>v.el.style.transition='')}

const PP=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const pips=n=>$('#die').innerHTML=[...Array(9)].map((_,i)=>`<b${PP[n-1].includes(i)?' class=on':''}></b>`).join('');
const xy=i=>{const a=i/12*6.283-1.571;return`left:${50+39*Math.cos(a)}%;top:${50+39*Math.sin(a)}%`};
function render(){if(!G)return;const cnt={},k=G.act[G.cur],u=G.sk[k],hum=mine();
 const gr={};G.pcs.forEach(q=>{if(q.p>0&&q.d<0)(gr[pos(q)]=gr[pos(q)]||[]).push(q)});   
 G.pcs.forEach(q=>{let[x,y]=pos(q),s=1;const L=q.p>0&&q.d<0&&gr[pos(q)];
  if(L&&L.length>1){const m=L.length,j=L.indexOf(q),cl=m==4?2:Math.min(m,3),rw=Math.ceil(m/cl),r=Math.floor(j/cl),ci=r<rw-1?cl:m-(rw-1)*cl;x+=(j%cl-(ci-1)/2)*.4;y+=(r-(rw-1)/2)*.34;s=m==2?.9:m<=4?.8:.7}
  const e=q.el;e.style.setProperty('--s',s);e.style.setProperty('--x',x);e.style.setProperty('--y',y);e.classList.toggle('can',!!q.can);e.classList.toggle('dm',q.d>=0);e.classList.toggle('sel',G.ph=='target'&&G.rp===q);e.classList.toggle('jl',q.j>0);e.querySelector('.cg').dataset.j=q.j});
 $('#pl').innerHTML=G.act.map((k,i)=>{const u=G.sk[k],h=G.pcs.filter(q=>q.c==k&&q.p==57).length;return`<div class="pp${i==G.cur?' on':''}"><i style="background:${CC[k]}"></i><div><b>P${i+1}</b> <small>${G.bots.includes(i)?'CPU':G.online&&G.me.includes(i)?t('you'):''}</small><span>${IC.r}${u.r} ${IC.d}${u.d} ${IC.j}${u.j}</span></div><em>${h}/4</em></div>`}).join('');
 document.querySelectorAll('#sks button').forEach(b=>{const s=b.dataset.s;b.disabled=!hum||(G.ph!='roll'&&G.ph!='target')||!u[s];b.classList.toggle('on',G.ph=='target'&&G.s==s);b.innerHTML=`<span class="si">${IC[s]}</span><b>${t(s)}</b><small>×${u[s]}</small>`});
 $('#die').classList.toggle('rdy',G.ph=='roll'&&hum);
 const d=$('#dm');d.innerHTML=`<em>${t('d')}</em>`;for(let i=0;i<12;i++)d.insertAdjacentHTML('beforeend',`<u style="${xy(i)}"></u>`);
 const sl={};G.pcs.filter(q=>q.d>=0).forEach(q=>(sl[q.d]=sl[q.d]||[]).push(q));
 for(const s in sl){const L=sl[s],n=L.length;L.forEach((q,j)=>{const a=j/n*6.283,r=n>1?7+n*1.5:0,b=document.createElement('b');   
  b.style.cssText=xy(+s)+`;background:${CC[q.c]};translate:${Math.cos(a)*r}px ${Math.sin(a)*r}px`;if(q.can)b.className='can';b.onclick=()=>pick(q);d.append(b)})}}

function start(f){Q=Promise.resolve();B.querySelectorAll('.pc').forEach(e=>e.remove());
 G={act:ACT(f.n),bots:f.bots,me:f.me,host:f.host,online:f.online,cur:0,ph:'roll',busy:0,roll:1,s:'',sk:CC.map(()=>({r:2,d:1,j:2})),pcs:[]};
 G.act.forEach(k=>{for(let i=0;i<4;i++){const q={c:k,i,p:0,j:0,d:-1,can:0};q.el=el('pc',0,0,'<div class="pv"><s></s><u></u><i class="fl"></i><b class="cg"></b></div>','--k:'+CC[k]);G.pcs.push(q)}});
 $('#ov').hidden=true;$('#app').classList.remove('home');pips(1);begin()}
function begin(){G.ph='roll';G.busy=0;toast(t('turn')+' P'+(G.cur+1));render();if(isBot()&&G.host)bot()}
function next(){G.cur=(G.cur+1)%G.act.length;begin()}
const canMove=(q,n)=>q.d>=0||(q.p==0?n==6:q.p+n<=57);
function targets(s){const k=G.act[G.cur],ms=G.pcs.filter(q=>q.c==k);
 return G.pcs.filter(o=>{if(o.c==k)return 0;if(s=='j')return o.p==0&&!o.j;const i=idx(o);if(i<0||safe(i))return 0;if(s=='d')return 1;
  const p2=(i-S[k]+52)%52+1;return p2<52&&ms.some(q=>q.d<0&&q.p>0&&q.p<52&&q.p!=p2)})}
const best=(mv,n)=>mv.map(q=>{let s=Math.random();if(q.d>=0)s+=20;else if(!q.p)s+=q.j?5:30;else{s+=q.p/5;const p=q.p+n,i=p<52?(S[q.c]+p-1)%52:-1;
 if(p==57)s+=40;else if(i>=0){if(!safe(i)&&G.pcs.some(o=>o.c!=q.c&&idx(o)==i))s+=50;if(safe(i))s+=8}}return[s,q]}).sort((a,b)=>b[0]-a[0])[0][1];
async function bot(){await sleep(900);const k=G.act[G.cur],o=[];
 const rk=()=>{let b=0;G.pcs.filter(q=>q.c==k&&q.d<0&&q.p>0&&q.p<52).forEach(a=>targets('r').forEach(v=>{const g=(idx(v)-S[k]+52)%52+1-a.p;if(g>0&&(!b||g>b[2]))b=[a,v,g]}));return b};
 for(const[s,pr]of[['r',.5],['d',.35],['j',.4]])if(G.sk[k][s]&&Math.random()<pr&&(s=='r'?rk():targets(s).length))o.push(s);
 if(o[0]=='r'){const b=rk();return req({k:'skill',s:'r',c:b[1].c,i:b[1].i,a:b[0].i})}
 if(o.length){const tg=targets(o[0]),v=tg[Math.random()*tg.length|0];return req({k:'skill',s:o[0],c:v.c,i:v.i})}req({k:'roll'})}
async function doRoll(n){G.busy=1;G.ph='x';render();
 $('#die').animate([{transform:'perspective(300px) rotate3d(1,1,0,0)'},{transform:'perspective(300px) rotate3d(1,1,.3,540deg) translateY(-24px)'},{transform:'perspective(300px) rotate3d(1,1,0,720deg)'}],{duration:650,easing:'ease-out'});
 for(let i=0;i<8;i++){pips(1+Math.random()*6|0);await sleep(75)}
 G.roll=n;pips(n);G.busy=0;
 const mv=G.pcs.filter(q=>q.c==G.act[G.cur]&&canMove(q,n));
 if(!mv.length){toast(t('none'));await sleep(950);return n==6?begin():next()}
 if(mv.length==1){await sleep(380);mv[0].can=1;return doPick(mv[0])}
 G.ph='move';if(isBot()){if(G.host){await sleep(380);botMove()}return}
 if(mine()){mv.forEach(q=>q.can=1);toast(t('pick'))}render()}
function pick(q){if(!G||!q.can||G.busy||!mine())return;const mc=G.act[G.cur];
 if(G.ph=='target'&&G.s=='r'&&q.c==mc){G.rp=q;clr();G.pcs.filter(o=>o.c==mc&&o.d<0&&o.p>0&&o.p<52).forEach(o=>o.can=1);targets('r').forEach(o=>o.can=1);toast(t('hr'));render();return}  
 const s=G.ph=='target'&&G.s;clr();G.busy=1;render();req(s?{k:'skill',s,c:q.c,i:q.i,a:G.rp&&G.rp.i}:{k:'pick',c:q.c,i:q.i})}
async function doPick(q){clr();G.busy=1;toast('');const x=await move(q,G.roll);
 if(G.pcs.filter(o=>o.c==q.c&&o.p==57).length==4)return win(q.c);x?begin():next()}
async function move(q,n){
 if(q.d>=0){q.d+=n;let ex=n==6;
  if(q.d>=12){q.d=-1;render();fx(...pos(q),'#35c7b8');an(q,['scale(.1) rotateY(720deg)','scale(1)'],600);await sleep(600);
   const i=idx(q),vs=i>=0&&!safe(i)?G.pcs.filter(o=>o.c!=q.c&&idx(o)==i):[];if(vs.length){await hit(q,vs);ex=1}}
  else{render();await sleep(450)}return ex}
 if(!q.p){if(q.j&&--q.j){toast(t('jc'));render();await sleep(700);return 1}q.j=0;q.p=1;render();an(q,['translateY(0)',`translateY(${-c()}px)`,'translateY(0)'],350);await sleep(400);return 1}
 for(let s=0;s<n;s++){q.p++;render();hop(q);await sleep(190)}
 let ex=n==6;const i=idx(q);
 if(q.p==57){ex=1;fx(...pos(q),'#ffd54a');await sleep(300)}
 else if(i>=0&&!safe(i)){const vs=G.pcs.filter(o=>o.c!=q.c&&idx(o)==i);if(vs.length){await hit(q,vs);ex=1}}
 return ex}
function sk(s){if(!G||G.busy||!mine())return;if(G.ph=='target'){clr();G.ph='roll';G.rp=null;toast('');render();if(G.s==s)return}
 if(G.ph!='roll')return;const k=G.act[G.cur],tg=targets(s);if(!G.sk[k][s]||!tg.length){toast(t('none'));return}
 G.ph='target';G.s=s;G.rp=null;if(s=='r'){G.pcs.filter(q=>q.c==k&&q.d<0&&q.p>0&&q.p<52).forEach(q=>q.can=1);toast(t('hr1'))}else{tg.forEach(q=>q.can=1);toast(t('h'+s))}render()}
async function useSkill(s,v,ai){G.busy=1;G.ph='x';G.rp=null;clr();const k=G.act[G.cur];G.sk[k][s]--;render();
 if(s=='r'){const i=idx(v),p2=(i-S[k]+52)%52+1,a=G.pcs.find(q=>q.c==k&&q.i==ai),pv=a.el.firstChild;
  const vs=G.pcs.filter(o=>o.c!=k&&idx(o)==i);pv.classList.add('rk');a.el.style.transition='transform .8s cubic-bezier(.5,0,.3,1)';
  an(a,['translateY(0)',`translateY(${-c()*4}px) scale(.8)`,`translateY(${-c()*4}px) scale(.8)`,'translateY(0)'],900);
  a.p=p2;render();await sleep(900);a.el.style.transition='';pv.classList.remove('rk');await hit(a,vs)}
 if(s=='d'){fx(...pos(v),'#35c7b8');v.el.classList.add('pt');const A=an(v,['translateY(0) rotateY(0) scale(1)',`translateY(${-c()}px) rotateY(720deg) scale(.1)`],800,1);
  await sleep(820);v.d=0;render();A.cancel();v.el.classList.remove('pt');$('#dm').animate([{boxShadow:'0 0 0 0 #35c7b8'},{boxShadow:'0 0 0 16px #35c7b800'}],{duration:800})}
 if(s=='j'){fx(...pos(v),'#222');v.j=2;render();v.el.querySelector('.cg').animate([{transform:'translateY(-90px)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.3,1.6,.5,1)'});await sleep(600)}
 next()}
function win(k){G.ph='x';$('#wc').innerHTML=`<i style="background:${CC[k]}"></i>P${G.act.indexOf(k)+1}`;$('#st').hidden=true;$('#wn').hidden=false;$('#ov').hidden=false;$('#ov').classList.add('win')}

$('#lm').innerHTML=LN.map(([k,n])=>`<button data-l="${k}">${n}</button>`).join('');
$('#lm').onclick=e=>{const l=e.target.dataset.l;if(l)L(l)};$('#lb').onclick=()=>$('#lm').classList.toggle('o');
$('#sn').onclick=e=>{if(e.target.dataset.n){N=+e.target.dataset.n;[...$('#sn').children].forEach(b=>b.classList.toggle('on',b==e.target))}};
$('#sm').onclick=e=>{if(e.target.dataset.b){BOT=+e.target.dataset.b;[...$('#sm').children].forEach(b=>b.classList.toggle('on',b==e.target))}};
$('#go').onclick=()=>start({n:N,bots:BOT?R(1,N):[],me:BOT?[0]:R(0,N),host:1});$('#ag').onclick=endGame;
$('#die').onclick=()=>{if(G&&mine()&&G.ph=='roll'&&!G.busy){G.busy=1;req({k:'roll'})}};document.querySelectorAll('#sks button').forEach(b=>b.onclick=()=>sk(b.dataset.s));
function L(l){lang=l;document.documentElement.lang=l;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#lm').classList.remove('o');$('#ln').textContent=l.toUpperCase();document.querySelectorAll('#lm button').forEach(b=>b.classList.toggle('on',b.dataset.l==l));render()}
pips(1);L('id');

const show=id=>['st','wn','lobby'].forEach(x=>$('#'+x).hidden=x!=id);
function req(a){if(G.host){if(a.k=='skill'&&(!G.sk[G.act[G.cur]][a.s]||!targets(a.s).some(o=>o.c==a.c&&o.i==a.i)||a.s=='r'&&!G.pcs.some(q=>q.c==G.act[G.cur]&&q.i==a.a&&q.d<0&&q.p>0&&q.p<52)))return;   
 if(a.k=='roll')a.n=1+Math.random()*6|0;bc({k:'a',a});run(a)}else hc.send({k:'req',a})}
const run=a=>{Q=Q.then(()=>exec(a)).catch(e=>e!='x'&&console.error(e))};
async function exec(a){const q=G.pcs.find(p=>p.c==a.c&&p.i==a.i);
 if(a.k=='roll')return doRoll(a.n);
 if(a.k=='pick'){q.can=1;return doPick(q)}
 return useSkill(a.s,q,a.a)}
function botMove(){const mv=G.pcs.filter(q=>q.c==G.act[G.cur]&&canMove(q,G.roll)),q=best(mv,G.roll);req({k:'pick',c:q.c,i:q.i})}

let qres,qv=null;
const ask=(txt,s)=>new Promise(r=>{$('#qc').innerHTML=`<i style="background:${CC[G.act[s]]}"></i>P${s+1}`;$('#qt').textContent=txt;$('#qm').hidden=false;qres=r});
const qdone=v=>{$('#qm').hidden=true;const r=qres;qres=null;r&&r(v)};
async function quit(){if(!G||!$('#qm').hidden)return;
 if(!G.online){for(const i of G.me)if(!await ask(t('qask'),i))return;return endGame()}   
 if(!await ask(t('qask'),seat))return;toast(t('qwait'));G.host?hostQuit(seat):hc.send({k:'qreq'})}
function endGame(){GEN++;qdone(false);try{peer&&peer.destroy()}catch(e){}peer=hc=null;conns=[];qv=null;G=null;Q=Promise.resolve();
 B.querySelectorAll('.pc').forEach(e=>e.remove());history.replaceState(0,'',location.pathname);$('#er').textContent='';toast('');$('#pl').innerHTML='';
 $('#app').classList.add('home');$('#ov').classList.remove('win');$('#ov').hidden=false;show('st')}
$('#qb').onclick=quit;$('#qy').onclick=()=>qdone(true);$('#qn').onclick=()=>qdone(false);
document.addEventListener('click',e=>{if(!e.target.closest('#lm,#lb'))$('#lm').classList.remove('o')});

document.addEventListener('click',e=>{if(!G||e.target.closest('button,input,#ov,#qm,#dm,#sks,#lm,header'))return;
 const lim=Math.max(c()*1.9,38);let b=null,bd=1e9;
 G.pcs.forEach(q=>{if(!q.can||q.d>=0)return;const r=q.el.firstChild.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height*.6));if(d<bd){bd=d;b=q}});
 if(b&&bd<lim)pick(b)});
