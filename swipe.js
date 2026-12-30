const fortunes=[
['大吉','今年はキミのひと声が、みんなを笑顔にするよ。まずは「あけおめ！」を届けよう♪','ずっと温めてきた夢に、追い風が吹くよ。今日が最初の一歩！','大好きな人と笑い合える一年に。とっておきの予定を入れちゃおう！'],
['中吉','得意なことを誰かに教えてみて。キミにも新しい発見があるよ。','いつもの帰り道に小さな冒険を。気になるお店をのぞいてみよう。','久しぶりの友だちに連絡してみて。うれしいお誘いがあるかも！'],
['吉','新しい靴で出かけよう。お気に入りの場所がひとつ増えそう♪','好きな歌を口ずさむと、今日のリズムが整うよ。','「ありがとう」のひとことで、笑顔の連鎖が始まるよ！'],
['小吉','あったかい飲み物でひと休み。いいアイデアが浮かびそう。','小さな目標をひとつクリア。今日はそれで花まるだよ！','お正月の空を写真に残そう。あとで素敵な思い出になるよ。'],
['末吉','ゆっくり育てた夢ほど、きれいに花開くよ。焦らずいこう。','今は力をためるとき。ふわふわのお布団でいい初夢を！','ひとつずつ片づけていくと、探していたものに出会えるかも。']
];
// Each rank has three readings keyed by the saved message, without another draw.
const subjects=['恋愛運','仕事運','金運','健康運','推し運'];
const readings=[
 [ // 大吉
  ['年始の挨拶から恋が動く。初詣に誘うなら吉。','あなたの一声で仲間が集まり、大きな企画が動き出す。','人を喜ばせる出費に福あり。巡り巡って手元に戻る。','朝日を浴びて歩けば、足取りも心も軽やか。','待ち望んだあの曲を、生で聴ける予感。'],
  ['長く温めた想い、伝える好機。飾らぬ言葉が心に届く。','磨いてきた腕に光が当たる。大役は笑顔で引き受けよ。','こつこつ貯めたお金で、ひとつ夢がかなう年。','新しく始める運動に良縁あり。仲間にも恵まれる。','念願の遠征に追い風あり。旅先でもうれしい出会いが。'],
  ['二人で笑った思い出が次の約束に。写真を送ると吉。','得意な人と手を組めば、思いのほか早く実を結ぶ。','欲しかった品と納得のお値段で出会える兆し。','よく笑い、よく眠れる一年。休日は好きな人と外へ。','友と並んで見るステージに、一生ものの思い出あり。']
 ],
 [ // 中吉
  ['好きなものを教え合ううちに、ぐっと距離が縮まる。','後輩に教えたことが、自分の次の仕事につながる。','得意なことが思わぬ収入に。頼まれごとに耳を傾けよ。','体を動かすなら音楽と一緒に。楽しく長く続く。','初参加の友を誘うと、いつものライブが新鮮に。'],
  ['寄り道した先にご縁あり。行きつけのお店も吉。','いつもと違う手順を試せば、難所に抜け道あり。','買い物は二軒目に福あり。見比べてから決めよう。','ひと駅ぶんの散歩がよい気分転換に。','初めての会場に吉。終演後の街歩きも楽しんで。'],
  ['久しぶりの便りに心弾む。返事は素直に。','以前の仲間から新しい誘いあり。話を聞いてみよう。','眠っていたポイントが役立つ。期限を確かめて吉。','友と語らう時間が元気のもと。夜更かしだけはほどほどに。','懐かしい一曲が縁をつなぐ。昔のライブ仲間に連絡を。']
 ],
 [ // 吉
  ['歩く速さの合う人に注目。並んで歩けば会話も弾む。','初めての場所に学びあり。下見をしておくと安心。','長く使うものにお金をかけると吉。特に靴に福あり。','足元を温かく。出かける前に軽く伸びをしよう。','少し早めの会場入りが吉。記念の一枚を忘れずに。'],
  ['好きな歌を一曲贈ってみよう。歌詞が想いを運んでくれる。','朝一番に小さな仕事を済ませると、よい流れに乗れる。','毎週決まった額を貯めると吉。楽しみのための貯金を。','眠る前は静かな曲でひと息。明日に備えよう。','ふと口ずさんだ曲に注目。今年の応援歌になりそう。'],
  ['小さな気遣いに気づいたら、すぐに感謝を伝えて吉。','陰で支えてくれる人あり。お礼は顔を見て伝えよう。','贈り物は値段より相手の好みを大切に。','無理な日は人の手を借りよう。休み上手に福来たる。','ライブの感想を言葉に残すと吉。同じ曲を愛する仲間ができそう。']
 ],
 [ // 小吉
  ['温かい飲み物を囲んでゆっくりと。聞き役に回ると吉。','行き詰まったら席を立とう。ひと息ついた頃にひらめきあり。','小さな出費に気づく時。財布のレシートを整理しよう。','湯船で肩の力を抜く時間を大切に。','開演前にのどをいたわって。大好きなサビに声を取っておこう。'],
  ['短い挨拶の積み重ねに花が咲く。まずは笑顔から。','欲張らず一日ひとつ。月末には立派な成果に。','小銭を貯めると吉。春には小さなご褒美が。','一曲ぶんのストレッチから。続けやすさを大切に。','手拍子がぴたりと合う瞬間に、小さな幸せあり。'],
  ['同じ景色を見て心が動く人に縁あり。写真に一言添えて。','気づいたことは写真やメモに。後で役に立つ日が来る。','買う前に家にあるものを確認。重ね買いを防げる。','晴れた日は外へ。遠くの景色を眺めてひと休み。','昔の写真を見返すと吉。忘れていた宝物が見つかりそう。']
 ],
 [ // 末吉
  ['蕾が開くのはこれから。返事を急がず、いつも通りに。','今は種まきの時。春に向けてひとつ腕を磨こう。','大きな買い物は少し待て。必要なものが見えてくる。','頑張った翌日は余白を残して。ゆっくり過ごすと吉。','次に会える日を楽しみに。待つ間に覚えた歌が宝になる。'],
  ['気持ちが揺れる夜は、ひと晩寝かせて朝に返事を。','急ぎの時ほど見直しを。朝の確認が助けになる。','夜の衝動買いにご用心。朝も欲しければ改めて考えよう。','寝る前は画面を閉じて、ゆったり深呼吸。','予定を詰めすぎず、本命の一日に力を残して吉。'],
  ['昔の思い込みを手放せば、身近な人の魅力に気づく。','机の上を整えると、止まっていた仕事に道が開く。','引き出しの奥に福あり。しまい込んだ商品券を探してみよう。','予定をひとつ減らして、自分のための時間をつくろう。','チケットの半券に思い出あり。あの日の一曲をもう一度。']
 ]
];
function renderReading(s,list=document.querySelector('#reading')){
 list.replaceChildren();
 list.hidden=s.rank===undefined;
 if(list.hidden)return;
 readings[s.rank][s.msg-1].forEach((text,i)=>{
  const label=document.createElement('dt'),body=document.createElement('dd');
  label.textContent=subjects[i];body.textContent=text;
  list.append(label,body);
 });
}
const songs='大好きなこの街で|カラフルパレット|カレン|夏・海・恋|エール|あなたと約束|きみと声あわせれば|にじ|パレード|ともだちになるために|はじめの一歩|世界中のこどもたちが|夢花火|パラダイス☆パラダイム|HAPPY WEATHER|ありのままのきみでいい|サヨナラ|プラスマイナス|あしたも、その先も。|ありがとう〜100万回の約束〜|いつかの涙|SA・MU・RAI|キラキラキラリ|生きてるだけで幸せって言える日がやってくるからな|大丈夫|握手をしようよ|哀セレナーデ|あんたなんか大嫌い|ただいま、おかえり|ららばい|うたかたの街|江ノ電ものがたり|終電車|恋のマトリョシカ|月が綺麗だね|ギフト|恋文|Call my name|Best Friend|Massachusetts|Crush on you|Jewelry|花になれ|夕焼け蜃気楼|愛さずいれるはずがない|もしもしふるさと|カナシミプロローグ|あなたにマティーニ|DNA'.split('|');
function roll(misses,rng=Math.random){
 const n=rng(),rank=misses===14||n<.05?0:n<.3?1:n<.6?2:n<.85?3:4;
 return {rank,misses:rank===0?0:misses+1,forced:misses===14,msg:1+Math.floor(rng()*3),song:Math.floor(rng()*songs.length)};
}
function showChance(rank,rng=Math.random){
 return rank===0 || (rank===1 && rng()<.5);
}
function drawSet(misses,count,rng=Math.random){
 const tickets=[];
 for(let i=0;i<count;i++){
  const item=roll(misses,rng);tickets.push(item);misses=item.misses;
 }
 const best=Math.min(...tickets.map(t=>t.rank));
 return {tickets,chance:showChance(best,rng),rainbow:best===0 && rng()<1/3};
}
const $=s=>document.querySelector(s),key='cp-omikuji-preview-2027-v1';
let state={misses:0},busy=false,count=1;
try{const s=JSON.parse(sessionStorage.getItem(key));if(s&&Number.isInteger(s.misses)&&s.misses>=0&&s.misses<=14&&(s.rank===undefined||(fortunes[s.rank]?.[s.msg]&&songs[s.song])))state=s}catch{}
function display(s){
 const bar=$('#tickets');
 bar.replaceChildren();bar.hidden=!s.batch;
 if(s.batch){
  s.batch.forEach((item,index)=>{
   const btn=document.createElement('button'),label=document.createElement('small');
   label.textContent=(index+1)+'枚目';btn.append(label,fortunes[item.rank][0]);
   btn.setAttribute('aria-pressed',String(index===s.index));
   btn.onclick=()=>selectTicket(s.batch,index);bar.append(btn);
  });
 }
 state=s;try{sessionStorage.setItem(key,JSON.stringify(s))}catch{}
 const won=s.rank===0,result=s.rank!==undefined;
 $('article').className=result?(won?'result win':'result'):'';
 $('h1').textContent=result?fortunes[s.rank][0]:'今年の運だめし';
 $('h2').textContent=won?(s.forced?'15回目の大吉！壁紙をゲット！':'大吉限定壁紙をゲット！'):result?'カラくまちゃんからひとこと':'大吉で限定壁紙をゲット！';
 $('#msg').textContent=result?fortunes[s.rank][s.msg]:'今年のあなたへのメッセージと、\nおすすめの一曲をお届けするよ。';
 renderReading(s);
 $('#song').hidden=!result;$('strong').textContent=result?'♫　'+songs[s.song]:'';
 $('#view').hidden=!won;
 $('#meter').textContent=s.misses===14?'次は15回目！ 大吉確定！':won&&!s.misses?'次は1回目からスタート':'次は'+(s.misses+1)+'回目　あと'+(15-s.misses)+'回以内に大吉';
 $('#dots').replaceChildren(...Array.from({length:15},(_,i)=>{const dot=document.createElement('span');if(i<s.misses)dot.className='on';return dot}));
 $('#draw').textContent=result?'もう一度お参りする':'お賽銭を投げる（無料）';
}
const card=$('article'),draw=$('#draw'),paper=$('#paper'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let phase='',ctx,sound=true;
function audio(){
 if(!sound)return;
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
}
// Short non-musical transients. No samples or network requests.
let noiseSeed=12761;
function noiseSample(){
 noiseSeed=(Math.imul(1664525,noiseSeed)+1013904223)>>>0;
 return noiseSeed/2147483648-1;
}
function drum(delay,level,tail){
 if(!ctx||!sound)return;
 const t=ctx.currentTime+delay,body=ctx.createOscillator(),env=ctx.createGain();
 body.frequency.setValueAtTime(192,t);
 body.frequency.exponentialRampToValueAtTime(91,t+.055);
 body.frequency.exponentialRampToValueAtTime(75,t+tail);
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(level,t+.004);
 env.gain.exponentialRampToValueAtTime(.00001,t+tail);
 body.connect(env).connect(ctx.destination);body.start(t);body.stop(t+tail+.01);
 hit(delay,178,level*.46,tail*.78);
 hit(delay,305,level*.22,tail*.52);
 hit(delay,1400,level*.47,.085,1.4);
}
function suspense(paper){
 if(motion.matches||!sound)return;
 if(!paper){
  drum(.08,.21,.89);drum(.81,.17,.67);drum(1.34,.14,.58);drum(1.72,.12,.46);
  hit(.08,2600,.029,1.42,1.6);
 }else{
  [.01,.21,.37,.5,.61,.7].forEach((d,i)=>drum(d,.083+i*.016,.24-i*.018));
 }
}
function hit(delay,hz,gain,decay,noiseQ=0){
 if(!ctx||!sound)return;
 const t=ctx.currentTime+delay,amp=ctx.createGain();
 let src;
 if(noiseQ){
  src=ctx.createBufferSource();
  const data=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*decay),ctx.sampleRate);
  const samples=data.getChannelData(0);
  for(let k=0;k<samples.length;k++)samples[k]=noiseSample();
  src.buffer=data;
  const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=noiseQ;
  src.connect(filter).connect(amp);
 }else{
  src=ctx.createOscillator();src.frequency.value=hz;src.connect(amp);
 }
 amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(gain,t+.003);
 amp.gain.exponentialRampToValueAtTime(.00001,t+decay);
 amp.connect(ctx.destination);src.start(t);src.stop(t+decay+.005);
}
function chime(freq,delay,volume,life){
 for(const [m,g] of [[1,1],[1.48,.5],[2.71,.24],[3.83,.13],[5.16,.09]])hit(delay,freq*m,volume*g,life);
}
function wood(t,f,v){
 hit(t,f,v,.092);hit(t,f*2.32,v*.49,.067);hit(t,2300,v*1.8,.06,1.2);
}
function shrineBell(t,v){
 hit(t,3000,v,.09,1.3);
 for(const [hz,weight,life] of [[518,.6,1.22],[782,1,1.43],[788,.48,1.02],[1354,.56,.92],[2127,.3,.61],[3402,.17,.48]]){
  hit(t,hz,v*weight,life);hit(t+.046,hz*1.006,v*weight*.36,life*.71);hit(t+.113,hz*.998,v*weight*.14,life*1.14);
 }
}
function paperSound(){
 for(const [d,hz] of [[0,1350],[.056,2700],[.14,1900],[.24,3500],[.32,2200],[.43,3750],[.46,980]])hit(d,hz,.052,.28,.8);
}
$('#sound').onclick=()=>{sound=!sound;$('#sound').textContent=sound?'音 ON':'音 OFF';if(!sound&&ctx){ctx.close().catch(()=>{});ctx=null}else audio()};
function sprinkle(n,snow=false){
 for(let i=0;i<n;i++){let e=document.createElement('em');
 if(snow){e.style.left=Math.random()*100+'%';e.style.animationDelay=-Math.random()*10+'s';e.style.animationDuration=(4+Math.random()*7)+'s';$('#snow').append(e)}
 else{e.style.background=['#ffce44','#fff2ad','#ff7689','#fff'][i%4];e.style.setProperty('--x',Math.random()*100-50+'cqw');e.style.setProperty('--y',-Math.random()*65-7+'cqw');$('#burst').append(e);setTimeout(()=>e.remove(),900)}}
}
sprinkle(18,true);
const stage=$('#stage'),coin=$('#coin'),tube=$('#tube'),guide=$('#guide span');
const tips={idle:'コインを投げよう！'};
let drag=null;
function mode(name,title,msg,button,lock=false){
 phase=name;card.className=name;busy=lock;paper.hidden=!['ready','opening'].includes(name);
 coin.disabled=name!=='idle';tube.hidden=!['shaking','stick'].includes(name);
 guide.textContent=tips[name]||'';
 $('h2').textContent=title;$('#msg').textContent=msg;draw.disabled=lock;draw.textContent=button;
 $('#historyButton').disabled=$('#pity').disabled=$('#reset').disabled=lock;
}
function scene(name){
 mode(name,'新春おみくじ 2027','','',true);
}
function selectTicket(batch,index){
 display({...batch[index],batch,index,misses:batch[batch.length-1].misses});
 window.scrollTo(0,0);
}
function start(misses){
 cancel();display({misses});coin.replaceChildren();coin.hidden=true;
 mode('choose','新春おみくじ 2027','大吉で限定壁紙をゲット！','');window.scrollTo(0,0);
}
function choose(n){
 if(phase!=='choose'||busy)return;
 count=n;coin.hidden=false;coin.classList.toggle('multi',n===5);
 coin.setAttribute('aria-label',n+'枚のコインを上に弾く');
 for(let i=0;i<n;i++){const child=document.createElement('span');child.textContent='★';coin.append(child)}
 const misses=state.misses;
 cancel();display({misses});mode('idle','新春おみくじ 2027',n===5?'5枚まとめて上にスワイプしてね。':'左下のコインを上にスワイプしてね。','ボタンで投げる（無料）');window.scrollTo(0,0);
}
function later(fn,ms){setTimeout(fn,motion.matches?60:ms)}
// One independent visual roll per throw. Never use the fortune RNG here.
function rareBounce(){
 return !motion.matches && crypto.getRandomValues(new Uint32Array(1))[0] < 0x100000000*.05;
}
function bankShot(piece,r,slots,dx,dy,delay){
 const bear=$('#bear'),b=bear.getBoundingClientRect(),w=stage.clientWidth;
 const cx=r.left+r.width/2,cy=r.top+r.height/2;
 const rim=[slots.right-cx,slots.top-cy-w*.029];
 const head=[b.left+b.width*.52-cx,b.top+b.height*.023-cy-w*.039];
 const end=[slots.left+slots.width*.52-cx,slots.top+slots.height*.55-cy];
 const frames=[];
 // Piecewise ballistic arcs, with a velocity change at each impact.
 function arc(from,to,ms,duration,lift,spin,turns,size,target,finish=false){
  for(let j=ms?1:0;j<=30;j++){
   const t=j/30,u=1-t;
   const x=from[0]*u+to[0]*t,y=from[1]*u+to[1]*t-4*lift*t*u;
   const scale=size*u+target*t+.10*t*u;
   frames.push({offset:(ms+duration*t)/1740,transform:'translate('+x+'px,'+y+'px) rotateY('+(spin+turns*t)+'deg) scale('+scale+')',opacity:finish?Math.min(1,9*u):1});
  }
 }
 arc([dx,dy],rim,0,720,w*.22+Math.abs(dy-rim[1])*.24,0,1080,1,.42);
 arc(rim,head,720,500,w*.169,1080,360,.42,.46);
 arc(head,end,1220,520,w*.124,1440,-360,.46,.28,true);
 piece.animate(frames,{duration:1740,delay,fill:'both'});
 const impact=delay+1220;
 // Brief blink and three little spark lines, anchored to the palette.
 const blink={duration:180,delay:impact};
 $('#bow').animate([{visibility:'visible'},{visibility:'visible'}],blink);
 $('#bear img:first-child').animate([{visibility:'hidden'},{visibility:'hidden'}],blink);
 bear.animate([{transform:'translateY(0)'},{transform:'translateY(4%)',offset:.19},{transform:'translateY(-1.5%)',offset:.58},{transform:'translateY(0)'}],{duration:360,delay:impact,easing:'ease-out'});
 $('#bonk').animate([{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1)',offset:.19},{opacity:1,offset:.49},{opacity:0,transform:'scale(1.28)'}],{duration:300,delay:impact});
 const tap=impact/1000;
 wood((delay+720)/1000,410,.095);
 hit(tap,845,.115,.23);hit(tap,1268,.063,.18);hit(tap,3700,.054,.065,1.8);
 hit(tap+.06,2120,.027,.36);
}
function fly(dx,dy){
 const bounce=rareBounce();
 Array.from(coin.children).forEach((piece,i)=>{
 const r=piece.getBoundingClientRect(),s=$('#slots').getBoundingClientRect();
 if(bounce&&i===count-1){bankShot(piece,r,s,dx,dy,i*70);return}
 const x=s.left+s.width/2-r.left-r.width/2,y=s.top+s.height/2-r.top-r.height/2;
 const lift=Math.min(y,dy)-stage.clientWidth*.29;
 const frames=Array.from({length:37},(_,i)=>{
 const t=i/36,a=1-t,px=dx*a*a+2*a*t*(dx+.3*(x-dx))+t*t*x,py=dy*a*a+2*a*t*lift+t*t*y;
 return {transform:'translate('+px+'px,'+py+'px) rotateY('+t*1080+'deg) scale('+(1+.25*Math.sin(t*Math.PI)-.71*t*t)+')',opacity:Math.min(1,12*a)}
 });
 if(!motion.matches)piece.animate(frames,{duration:720,delay:i*70,fill:'both'});
 });
 return (bounce?1740:720)+(count-1)*70;
}
function advance(dx=0,dy=0){
 if(busy||drag)return;
 if(phase==='result'){start(state.misses);return}
 audio();
 if(phase==='idle'){
  scene('toss');
  const flight=fly(dx,dy);hit(0,1320,.074,.35,.75);chime(1980,.015,.029,.37);later(ring,flight)
 }
}
function ring(){
 wood(0,334,.13);hit(.015,2330,.045,.29);hit(.019,3860,.035,.24);hit(.035,610,.085,.14,1.4);wood(.093,237,.09);wood(.168,183,.046);sprinkle(12);
 scene('ring');
 for(const [d,v] of [[.19,.085],[.64,.085],[1,.044],[1.32,.022]])shrineBell(d,v);
 later(shake,1840)
}
function shake(){
 scene('shaking');
 if(!motion.matches)[.44,.57,.70,.84,1.01,1.45,1.61,1.78].forEach((d,i)=>{wood(d,525+i%3*80,.055);wood(d+.018+i*.002,812-i*16,.035);wood(d+.053,439+i*9,.022);hit(d,1600,.049,.18,1)});
 later(()=>{
  const {tickets,chance,rainbow}=drawSet(state.misses,count);
  function revealStep(name){
   scene(name);
   if(chance)card.classList.add('chance');
   if(rainbow&&name!=='stick')card.classList.add('rainbow');
  }
  revealStep('stick');wood(0,780,.055);wood(.38,1020,.042);
  if(chance)suspense(false);
  later(()=>{
   revealStep('ready');
   hit(0,1050,.078,.39,.8);if(chance)suspense(true);
   later(()=>{
    revealStep('opening');
    paperSound();openPaper(tickets);
   },1000)
  },2000)
 },2200)
}
function openPaper(tickets){
 later(()=>{phase='result';busy=false;paper.hidden=true;
 $('#historyButton').disabled=$('#pity').disabled=$('#reset').disabled=draw.disabled=false;
 remember(tickets);
 const best=tickets.findIndex(t=>t.rank===0);
 if(tickets.length===1)display(tickets[0]);else selectTicket(tickets,Math.max(0,best));
 card.classList.add('reveal');window.scrollTo(0,0);
 chime(1110,0,.05,.95);if(best>=0){chime(1672,.09,.04,1.6);chime(2190,.18,.024,1.1)}
 },680)
}
function cancel(){
 if(!drag)return;
 const {el,id}=drag;drag=null;
 if(el.hasPointerCapture(id))el.releasePointerCapture(id);
 stage.classList.remove('grab');el.style.transform='';
 guide.textContent=tips[phase]||'';
}
function track(e){
 if(!drag||e.pointerId!==drag.id)return;
 const d=drag,x=e.clientX-d.x,y=e.clientY-d.y,w=stage.clientWidth;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 if(phase==='idle'){
 d.dx=clamp(x,-w*.04,w*(count===5?.04:.72));d.dy=clamp(y,-w*.53,w*.04);
 d.ok=y<-Math.max(18,w*.065)&&-y>Math.abs(x)*.38;
 coin.style.transform='translate('+d.dx+'px,'+d.dy+'px)';
 }
 guide.textContent=d.ok?'指を離してね！':tips.idle;
}
{
 const el=coin,name='idle';
 el.onpointerdown=e=>{
 if(drag||phase!==name||busy||!e.isPrimary||e.button!==0)return;
 e.preventDefault();audio();el.setPointerCapture(e.pointerId);
 drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};stage.classList.add('grab')
 };
 el.onpointermove=track;
 el.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 track(e);const d=drag;cancel();
 if(d.ok)advance(d.dx,d.dy);
 else guide.textContent='上にスワイプ ↑';
 };
 el.onpointercancel=el.onlostpointercapture=e=>{if(drag?.id===e.pointerId)cancel()};
 el.onclick=e=>{if(e.detail===0&&phase===name)advance()};
}
window.addEventListener('blur',cancel);document.addEventListener('visibilitychange',cancel);
$('#one').onclick=()=>choose(1);$('#five').onclick=()=>choose(5);
draw.onclick=()=>advance();
$('#reset').onclick=()=>start(0);$('#pity').onclick=()=>start(14);
$('#view').onclick=()=>$('#wallpaper').showModal();$('#close').onclick=()=>$('#wallpaper').close();
for(const id of ['sheep','flat'])$('#'+id).onclick=()=>{for(const i of document.querySelectorAll('#art img'))i.src=id+'.png';$('#note').textContent='結果画面の見守りを'+(id==='flat'?'2D':'3D')+'にしました';if(state.rank!==0)window.scrollTo(0,0)};
// Test only: separate per-origin IndexedDB. Never import trial data into real rewards.
// Keep this edition's rank/message/song IDs stable. No writes on viewing or reload.
let database, lastWrite=Promise.resolve(), page=0, listScroll=0;
const book=$('#book'), pageSize=10;
const jst=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function historyStore(){
 if(!database)database=new Promise((resolve,reject)=>{
  const request=indexedDB.open('cp-omikuji-preview-history-2027-v1',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('tickets',{autoIncrement:true});
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>resolve(request.result);
 }).catch(error=>{database=null;throw error});
 return database;
}
function remember(tickets){
 const stamp=Date.now();
 lastWrite=historyStore().then(db=>new Promise((resolve,reject)=>{
  const tx=db.transaction('tickets','readwrite');
  tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error);
  const store=tx.objectStore('tickets');
  tickets.forEach(({rank,msg,song,forced},i)=>store.add({stamp,rank,msg,song,forced,slot:i+1,count:tickets.length}));
 })).catch(()=>{$('#storageNote').textContent='この回の履歴を保存できませんでした。'});
}
function readPage(db){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('tickets'),store=tx.objectStore('tickets'),rows=[];
  const total=store.count(),request=store.openCursor(null,'prev');
  let skip=page*pageSize;
  request.onsuccess=()=>{
   const c=request.result;if(!c)return;
   if(skip){c.advance(skip);skip=0;return}
   rows.push(c.value);if(rows.length<pageSize)c.continue();
  };
  tx.oncomplete=()=>resolve({rows,total:total.result});
  tx.onabort=()=>reject(tx.error);
 });
}
function stampLabel(row){
 return jst.format(row.stamp)+(row.count===5?'　'+row.slot+'枚目 / 5':'');
}
function pastTicket(row){
 listScroll=book.scrollTop;
 $('#pastDate').textContent=stampLabel(row);
 $('#bookDetail h3').textContent=fortunes[row.rank][0];
 $('#pastMessage').textContent=fortunes[row.rank][row.msg];
 renderReading(row,$('#pastReading'));
 $('#bookSong').textContent='♫　'+songs[row.song];
 $('#bookList').hidden=true;$('#bookDetail').hidden=false;
 book.scrollTop=0;
}
async function showHistory(next){
 page=next;
 $('#bookList').hidden=false;$('#bookDetail').hidden=true;$('#pages').hidden=true;
 const entries=$('#entries');entries.replaceChildren();$('#total').textContent='読み込み中…';
 book.scrollTop=0;
 try{
  await lastWrite;
  const {rows,total}=await readPage(await historyStore());
  $('#total').textContent=total?'全'+total+'枚　·　新しい順':'まだおみくじを引いていません。';
  for(const row of rows){
   const btn=document.createElement('button');
   btn.className='entry'+(row.rank===0?' winMark':'');
   btn.innerHTML='<b></b><span><small></small><span></span></span>›';
   btn.querySelector('b').textContent=fortunes[row.rank][0];
   btn.querySelector('small').textContent=stampLabel(row);
   btn.querySelector('span span').textContent='♫ '+songs[row.song];
   btn.onclick=()=>pastTicket(row);entries.append(btn);
  }
  $('#pages').hidden=total<=pageSize;
  $('#newer').disabled=page===0;$('#older').disabled=(page+1)*pageSize>=total;
  $('#pageNumber').textContent=(page+1)+' / '+Math.ceil(total/pageSize);
 }catch{$('#total').textContent='履歴を読み込めませんでした。もう一度開いてください。'}
}
$('#historyButton').onclick=()=>{if(!busy&&!drag){book.showModal();showHistory(0)}};
$('#bookClose').onclick=()=>book.close();
$('#backList').onclick=()=>{$('#bookDetail').hidden=true;$('#bookList').hidden=false;book.scrollTop=listScroll};
$('#older').onclick=()=>showHistory(page+1);
$('#newer').onclick=()=>showHistory(page-1);
if(state.rank===undefined)start(state.misses);else{display(state);phase='result'}
