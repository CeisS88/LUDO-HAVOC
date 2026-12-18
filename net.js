let seat=0,lob=[];
const err=k=>{if(G)endGame();show('st');$('#ov').hidden=false;$('#er').textContent=t(k)};
const code=()=>[...Array(5)].map(()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random()*23|0]).join('');
const lobbyView=s=>{const a=ACT(s.length);$('#ls').innerHTML=s.map((x,i)=>`<span class="chip" style="${i==seat?'outline:3px solid #ffd54a':''}"><i style="background:${CC[a[i]]};opacity:${x?1:.3}"></i>P${i+1}</span>`).join('')};
const sync=()=>{lobbyView(lob);bc({k:'lob',s:lob})};
function host(){if(!window.Peer)return err('err');$('#er').textContent='';const rm=code();peer=new Peer('ludohavoc-'+rm);
 peer.on('error',e=>e.type=='unavailable-id'?(peer.destroy(),host()):err('err'));
 peer.on('open',()=>{seat=0;lob=Array(N).fill(0);lob[0]=1;$('#rc').textContent=rm;$('#gs').hidden=false;show('lobby');lobbyView(lob)});
 peer.on('connection',c=>{
  c.on('open',()=>{const i=lob.findIndex((s,k)=>k&&!s);if(i<0||G){c.send({k:'full'});return setTimeout(()=>c.close(),300)}
   lob[i]=1;c.seat=i;conns.push(c);c.send({k:'seat',i});sync()});
  c.on('data',d=>{if(!G)return;if(d.k=='req'&&G.cur==c.seat&&!isBot())req(d.a);if(d.k=='qreq')hostQuit(c.seat);if(d.k=='qans')tally(c.seat,d.ok)});
  c.on('close',()=>drop(c))})}
function drop(c){conns=conns.filter(x=>x!=c);if(!G){lob[c.seat]=0;return sync()}
 if(G.bots.includes(c.seat))return;G.bots.push(c.seat);bc({k:'bot',i:c.seat});   
 if(G.cur==c.seat&&!G.busy)G.ph=='roll'?bot():G.ph=='move'&&botMove();
 if(qv){qv.need=qv.need.filter(x=>x!=c.seat);tally(-1,true)}}
function join(rm){if(!window.Peer)return err('err');$('#er').textContent='';rm=rm.toUpperCase();peer=new Peer();peer.on('error',()=>err('err'));
 peer.on('open',()=>{hc=peer.connect('ludohavoc-'+rm,{reliable:true});const to=setTimeout(()=>err('err'),9000);
  hc.on('open',()=>{clearTimeout(to);$('#gs').hidden=true;$('#rc').textContent=rm;show('lobby')});
  hc.on('data',m=>{if(m.k=='seat')seat=m.i;
   if(m.k=='lob')lobbyView(m.s);
   if(m.k=='go')start({...m.f,me:[seat],host:0});
   if(m.k=='a')run(m.a);
   if(m.k=='bot')G.bots.push(m.i);
   if(m.k=='qask'&&seat!=m.from)ask(t('qreq'),m.from).then(v=>hc&&hc.send({k:'qans',ok:v}));
   if(m.k=='qno'){qdone(false);toast(t('qdeny'))}
   if(m.k=='qend')endGame();
   if(m.k=='full')err('err')});
  hc.on('close',()=>err('err'))})}
$('#bh').onclick=host;
$('#bj').onclick=()=>{$('#jn').hidden=false;$('#ji').focus()};
$('#jg').onclick=()=>{const v=$('#ji').value.trim();if(v.length>=4)join(v)};
$('#gs').onclick=()=>{const f={n:N,bots:lob.map((s,i)=>s?-1:i).filter(i=>i>=0),online:1};bc({k:'go',f});start({...f,me:[0],host:1})};
$('#cp').onclick=()=>{const u=location.href.split(/[?#]/)[0]+'?room='+$('#rc').textContent;navigator.share?navigator.share({url:u}).catch(()=>0):navigator.clipboard&&navigator.clipboard.writeText(u)};
const rq=new URLSearchParams(location.search).get('room');if(rq)join(rq.slice(0,5));

function hostQuit(from){if(qv)return;const need=G.act.map((_,i)=>i).filter(i=>i!=from&&!G.bots.includes(i));qv={need,ok:[]};
 if(!need.length)return fin();bc({k:'qask',from});if(need.includes(0))ask(t('qreq'),from).then(v=>tally(0,v))}
function tally(i,v){if(!qv)return;if(!v){qv=null;qdone(false);bc({k:'qno'});return toast(t('qdeny'))}
 qv.ok.push(i);if(qv.need.every(x=>qv.ok.includes(x)))fin()}
const fin=()=>{qv=null;bc({k:'qend'});endGame()};
