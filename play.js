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
 $('article').className=won?'win':'';
 $('h1').textContent=result?fortunes[s.rank][0]:'今年の運だめし';
 $('h2').textContent=won?(s.forced?'15回目の大吉！壁紙をゲット！':'大吉限定壁紙をゲット！'):result?'カラくまちゃんからひとこと':'大吉で限定壁紙をゲット！';
 $('#msg').textContent=result?fortunes[s.rank][s.msg]:'今年のあなたへのメッセージと、\nおすすめの一曲をお届けするよ。';
 $('#song').hidden=!result;$('strong').textContent=result?'♫　'+songs[s.song]:'';
 $('#view').hidden=!won;
 $('#meter').textContent=s.misses===14?'次は15回目！ 大吉確定！':won?'次は1回目からスタート':'次は'+(s.misses+1)+'回目　あと'+(15-s.misses)+'回以内に大吉';
 $('#dots').replaceChildren(...Array.from({length:15},(_,i)=>{const dot=document.createElement('span');if(i<s.misses)dot.className='on';return dot}));
 $('#draw').textContent=result?'もう一度引く（無料）':'無料でおみくじを引く';
}
function action(s){if(busy)return;display(s);window.scrollTo(0,0)}
$('#draw').onclick=()=>{
 if(busy)return;busy=true;const s=roll(state.misses);
 $('article').classList.add('drawing');$('#draw').disabled=true;$('#draw').textContent='おみくじを引いています…';
 setTimeout(()=>{busy=false;$('#draw').disabled=false;action(s);$('article').classList.add('reveal')},620)
};
$('#reset').onclick=()=>action({misses:0});$('#pity').onclick=()=>action({misses:14});
$('#view').onclick=()=>{if(!busy)$('dialog').showModal()};$('#close').onclick=()=>$('dialog').close();
for(const id of ['sheep','flat'])$('#'+id).onclick=()=>{if(busy)return;$('#art img').src=id+'.png';$('#note').textContent='見守りを'+(id==='flat'?'2D':'3D')+'にしました';if(state.rank!==0)window.scrollTo(0,0)};
display(state);
