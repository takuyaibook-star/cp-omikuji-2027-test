const fortunes=[
['大吉','今年はキミのひと声が、みんなを笑顔にするよ。まずは「あけおめ！」を届けよう♪','ずっと温めてきた夢に、追い風が吹くよ。今日が最初の一歩！','大好きな人と笑い合える一年に。とっておきの予定を入れちゃおう！'],
['中吉','得意なことを誰かに教えてみて。キミにも新しい発見があるよ。','いつもの帰り道に小さな冒険を。気になるお店をのぞいてみよう。','久しぶりの友だちに連絡してみて。うれしいお誘いがあるかも！'],
['吉','新しい靴で出かけよう。お気に入りの場所がひとつ増えそう♪','好きな歌を口ずさむと、今日のリズムが整うよ。','「ありがとう」のひとことで、笑顔の連鎖が始まるよ！'],
['小吉','あったかい飲み物でひと休み。いいアイデアが浮かびそう。','小さな目標をひとつクリア。今日はそれで花まるだよ！','お正月の空を写真に残そう。あとで素敵な思い出になるよ。'],
['末吉','ゆっくり育てた夢ほど、きれいに花開くよ。焦らずいこう。','今は力をためるとき。ふわふわのお布団でいい初夢を！','ひとつずつ片づけていくと、探していたものに出会えるかも。']
];
const songs='大好きなこの街で|カラフルパレット|カレン|夏・海・恋|エール|あなたと約束|きみと声あわせれば|にじ|パレード|ともだちになるために|はじめの一歩|世界中のこどもたちが|夢花火|パラダイス☆パラダイム|HAPPY WEATHER|ありのままのきみでいい|サヨナラ|プラスマイナス|あしたも、その先も。|ありがとう〜100万回の約束〜|いつかの涙|SA・MU・RAI|キラキラキラリ|生きてるだけで幸せって言える日がやってくるからな|大丈夫|握手をしようよ|哀セレナーデ|あんたなんか大嫌い|ただいま、おかえり|ららばい|うたかたの街|江ノ電ものがたり|終電車|恋のマトリョシカ|月が綺麗だね|ギフト|恋文|Call my name|Best Friend|Massachusetts|Crush on you|Jewelry|花になれ|夕焼け蜃気楼|愛さずいれるはずがない|もしもしふるさと|カナシミプロローグ|あなたにマティーニ|DNA'.split('|');
function roll(misses,rng=Math.random){
 const n=rng(),rank=misses===14||n<.1?0:n<.3?1:n<.6?2:n<.85?3:4;
 return {rank,misses:rank===0?0:misses+1,forced:misses===14,msg:1+Math.floor(rng()*3),song:Math.floor(rng()*songs.length)};
}
const $=s=>document.querySelector(s),key='cp-omikuji-preview-2027-v1';
let state={misses:0},busy=false;
try{const s=JSON.parse(sessionStorage.getItem(key));if(s&&Number.isInteger(s.misses)&&s.misses>=0&&s.misses<=14&&(s.rank===undefined||(fortunes[s.rank]?.[s.msg]&&songs[s.song])))state=s}catch{}
function display(s){
 state=s;try{sessionStorage.setItem(key,JSON.stringify(s))}catch{}
 const won=s.rank===0,result=s.rank!==undefined;
 $('article').className=result?(won?'result win':'result'):'';
 $('h1').textContent=result?fortunes[s.rank][0]:'今年の運だめし';
 $('h2').textContent=won?(s.forced?'15回目の大吉！壁紙をゲット！':'大吉限定壁紙をゲット！'):result?'カラくまちゃんからひとこと':'大吉で限定壁紙をゲット！';
 $('#msg').textContent=result?fortunes[s.rank][s.msg]:'今年のあなたへのメッセージと、\nおすすめの一曲をお届けするよ。';
 $('#song').hidden=!result;$('strong').textContent=result?'♫　'+songs[s.song]:'';
 $('#view').hidden=!won;
 $('#meter').textContent=s.misses===14?'次は15回目！ 大吉確定！':won?'次は1回目からスタート':'次は'+(s.misses+1)+'回目　あと'+(15-s.misses)+'回以内に大吉';
 $('#dots').replaceChildren(...Array.from({length:15},(_,i)=>{const dot=document.createElement('span');if(i<s.misses)dot.className='on';return dot}));
 $('#draw').textContent=result?'もう一度お参りする':'お賽銭を投げる（無料）';
}
const card=$('article'),draw=$('#draw'),bell=$('#bell'),paper=$('#paper'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let phase='',ctx,sound=true;
function audio(){
 if(!sound)return;
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
}
function chime(freq,delay,volume,life){
 if(!ctx||!sound)return;
 const t=ctx.currentTime+delay;
 for(const [m,g] of [[1,1],[1.48,.5],[2.71,.24],[3.83,.13],[5.16,.09]]){
  const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=freq*m;
  a.gain.setValueAtTime(.00001,t);a.gain.exponentialRampToValueAtTime(volume*g,t+.004);a.gain.exponentialRampToValueAtTime(.00001,t+life);
  o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+life+.01);
 }
}
$('#sound').onclick=()=>{sound=!sound;$('#sound').textContent=sound?'音 ON':'音 OFF';if(!sound&&ctx){ctx.close().catch(()=>{});ctx=null}else audio()};
function sprinkle(n,snow=false){
 for(let i=0;i<n;i++){let e=document.createElement('em');
 if(snow){e.style.left=Math.random()*100+'%';e.style.animationDelay=-Math.random()*10+'s';e.style.animationDuration=(4+Math.random()*7)+'s';$('#snow').append(e)}
 else{e.style.background=['#ffce44','#fff2ad','#ff7689','#fff'][i%4];e.style.setProperty('--x',Math.random()*100-50+'cqw');e.style.setProperty('--y',-Math.random()*65-7+'cqw');$('#burst').append(e);setTimeout(()=>e.remove(),900)}}
}
sprinkle(18,true);
function mode(name,title,msg,button,lock=false){
 phase=name;card.className=name;busy=lock;paper.hidden=!['ready','opening'].includes(name);bell.disabled=name!=='wait';
 $('h2').textContent=title;$('#msg').textContent=msg;draw.disabled=lock;draw.textContent=button;
 $('#pity').disabled=$('#reset').disabled=lock;
}
function start(misses){
 display({misses});mode('idle','新春おみくじ 2027','大吉が出たら、未年の限定壁紙をゲット！','お賽銭を投げる（無料）');window.scrollTo(0,0);
}
function later(fn,ms){setTimeout(fn,motion.matches?60:ms)}
function advance(){
 if(busy)return;
 if(phase==='result'){start(state.misses);return}
 audio();
 if(phase==='idle'){
  mode('toss','願いを込めて…','お賽銭が入ったら鈴を鳴らそう。','お賽銭を投げています',true);
  chime(1240,0,.045,.28);later(()=>{chime(930,0,.07,.45);chime(595,.082,.065,.32);sprinkle(12);
  mode('wait','鈴緒をタップ！','カラくまちゃんと一緒にお参りしよう。','鈴を鳴らす')},840)
 }else if(phase==='wait'){
  mode('ring','からん、からん♪','今年もいいことがありますように。','お参り中…',true);
  for(const [d,v] of [[.14,.085],[.46,.085],[.74,.044],[.98,.022]]){chime(695,d,v,1.19);chime(1054,d+.036,v*.45,.73)}
  later(()=>{mode('ready','おみくじが出たよ！','おみくじをタップして、今年の運だめし。','おみくじを開く');sprinkle(30);chime(1490,0,.04,.43)},1250)
 }else if(phase==='ready'){
  mode('opening','どんな一年になるかな？','　','開いています…',true);
  const s=roll(state.misses);later(()=>{phase='result';busy=false;paper.hidden=true;
  $('#pity').disabled=$('#reset').disabled=draw.disabled=false;display(s);card.classList.add('reveal');window.scrollTo(0,0);
  chime(1110,0,.05,.95);if(!s.rank){chime(1672,.09,.04,1.6);chime(2190,.18,.024,1.1)}
  },340)
 }
}
draw.onclick=advance;bell.onclick=advance;paper.onclick=advance;
$('#reset').onclick=()=>start(0);$('#pity').onclick=()=>start(14);
$('#view').onclick=()=>$('dialog').showModal();$('#close').onclick=()=>$('dialog').close();
for(const id of ['sheep','flat'])$('#'+id).onclick=()=>{for(const i of document.querySelectorAll('#art img,#bear img'))i.src=id+'.png';$('#note').textContent='見守りを'+(id==='flat'?'2D':'3D')+'にしました';if(state.rank!==0)window.scrollTo(0,0)};
if(state.rank===undefined)start(state.misses);else{display(state);phase='result'}
