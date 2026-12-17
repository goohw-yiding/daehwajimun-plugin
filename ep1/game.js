(function(){
var Q=new URLSearchParams(location.search);
var A=Q.has('local')?'/ep1-assets/':'https://cdn.jsdelivr.net/gh/goohw-yiding/daehwajimun-plugin@game-assets/ep1/';
var VID={f:{open:1,village:1,map:1,end:1},m:{open:1,village:1,map:1,end:1}};
var T32=window.T32||{};
var S={g:null,code:null,step:0,ch:{},res:0};
function load(){try{var o=JSON.parse(localStorage.getItem('dj_ep1')||'null');if(o)S=Object.assign(S,o);}catch(e){}}
function save(){try{localStorage.setItem('dj_ep1',JSON.stringify(S));}catch(e){}}
load();
var qt=(Q.get('t')||'').toUpperCase(), qg=Q.get('g');
if(/^[SD][EA][VT][HL]-[CW]$/.test(qt)){ if(S.code!==qt){S.code=qt;S.step=0;S.ch={};S.res=0;} }
if(qg==='m'||qg==='f') S.g=qg;
if(!S.code){try{var lr=localStorage.getItem('dj_last_code');if(lr&&T32[lr])S.code=lr;}catch(e){}}
if(!S.g){try{S.g=localStorage.getItem('dj_gender')||'f';}catch(e){S.g='f';}}
var $=function(s){return document.querySelector(s)};
var T=S.code&&T32[S.code]||null;
function L(i){return S.code?S.code.charAt(i):''}
function sib(){return S.g==='m'?'형':'언니'}
var AX=[['S','자립','D','위임'],['E','탐구','A','실행'],['V','검증','T','신뢰'],['H','감성','L','이성']];
function NAR(t){return{w:'',t:t}}
var SC=[
{id:'open',bg:'s1',vid:'open',lines:function(){return[
NAR('매일 밤, 당신은 AI에게 말을 건넸다.'),
NAR('질문, 부탁, 고민… 그리고 누구에게도 하지 못한 말들까지.'),
NAR('그 말들이 어딘가에 <em>쌓이고 있다</em>는 걸, 당신은 몰랐다.')]}},
{id:'cliff',bg:'s2',lines:function(){var a=[
NAR('눈을 떴다. 발밑에 깔린 것은 풀이 아니라… <em>거대한 책</em>이었다.'),
NAR('하늘에는 글자들이 반딧불처럼 떠다닌다. 어디선가 본 듯한, 아니 분명히 <em>당신이 쓴</em> 글자들이다.')];
if(L(1)==='E')a.push(NAR('당신은 본능적으로 주위부터 살핀다. 모르는 곳에 오면 먼저 알아보는 것 — 늘 그래 왔듯이.'));
else if(L(1)==='A')a.push(NAR('당신은 오래 고민하지 않는다. 멀리 연기가 오르는 아래쪽 마을로 벌써 몸이 기울어 있다.'));
return a;},
choice:{q:'무엇부터 할까?',k:'cliff',o:[
{t:'떠다니는 글자 하나를 잡아 읽어 본다',s:'탐구',fit:'E',r:[NAR('손끝에 닿은 글자가 따뜻하게 풀린다. <em>“오늘도 고마워.”</em>'),NAR('언젠가 당신이 대화를 마치며 무심코 남긴 인사였다. 그 말이, 여기서는 빛이 되어 있었다.')]},
{t:'연기가 오르는 아래 마을로 곧장 내려간다',s:'실행',fit:'A',r:[NAR('책장처럼 층층이 쌓인 비탈길을 성큼성큼 내려간다. 발을 디딜 때마다 종이 넘기는 소리가 난다.')]}]}},
{id:'village',bg:'s3',vid:'village',lines:function(){return[
NAR('비탈 끝에 마을이 있었다. 분수에서는 물 대신 <em>문장</em>이 흘러나와 돌길 위로 번져 간다.'),
{w:'도담',t:'와, 새 손님이다! '+sib()+' 말소리가 아직 반짝반짝해요!'},
NAR('마을 사람들은 저마다 말풍선 모양의 등불을 들고 있다.'),
{w:'도담',t:'여긴 <em>메아리 마을</em>이에요. 새로 온 사람은 다 지도 할아버지한테 먼저 가야 해요!'}]},
choice:{q:'도담에게…',k:'village',o:[
{t:'“그 등불은 뭐야?” 하고 묻는다',s:'감성',fit:'H',r:[{w:'도담',t:'이거요? 말을 건넨 만큼 밝아지는 등불이에요. 근데… 거짓말을 많이 하면 금방 꺼진대요!'},NAR('도담이 작은 등불 하나를 당신 손에 쥐여 준다. 손바닥이 따뜻해진다.')]},
{t:'“지도 가게는 어디야?” 하고 바로 묻는다',s:'이성',fit:'L',r:[{w:'도담',t:'저기 나침반 잔뜩 걸린 집이요! 따라오세요!'},NAR('도담이 앞장서 달려간다. 등불이 흔들리며 골목을 비춘다.')]}]}},
{id:'map',bg:'s4',vid:'map',lines:function(){var a=[
{w:'온결 할아버지',t:'어서 오게, 메아리 손님. 이 대륙이 무엇으로 지어졌는지 아나?'},
{w:'온결 할아버지',t:'사람들이 AI에게 건넨 말들이라네. 그 말들의 메아리, <em>잔향</em>(남은 울림)으로 지어진 땅이지.'},
{w:'온결 할아버지',t:'그리고 말에는 <em>지문</em>이 있어. 똑같이 말하는 사람은 하나도 없거든. 자네 지문을 한번 볼까…'}];
if(T){a.push({w:'온결 할아버지',t:'허허, 그렇군. 자네는 <em>「'+T.name+'」</em>일세.',card:1});a.push({w:'온결 할아버지',t:T.tag});}
else a.push({w:'온결 할아버지',t:'음… 아직 지문이 흐릿하군. <em>대화 지문</em>을 한 번 찍고 오면 훨씬 선명해질 걸세. 오늘은 <em>여행자</em>로 다니게나.'});
a.push({w:'온결 할아버지',t:'이 지도는 자네 지문을 따라 길을 그려 준다네. 자, 받게.'});
return a;},
choice:{q:'지도를 받아 들고…',k:'map',o:[
{t:'지도가 그려 주는 길을 그대로 믿고 따른다',s:'신뢰',fit:'T',r:[NAR('지도는 기분 좋다는 듯 반짝이며, 마을 끝 갈림길까지 금빛 선을 한 줄 더 그어 준다.'),{w:'온결 할아버지',t:'믿어 주니 지도도 신이 났구먼.'}]},
{t:'지도를 뒤집고 구석구석 직접 확인해 본다',s:'검증',fit:'V',r:[NAR('뒷면 귀퉁이에 작은 글씨가 숨어 있다. <em>“숲 쪽 다리는 밤에만 건널 것.”</em>'),{w:'온결 할아버지',t:'껄껄, 눈이 밝구먼. 그건 아무한테나 안 보이는 글씨라네.'}]}]}},
{id:'cross',bg:'s5',lines:function(){var a=[
NAR('마을 끝에서 길이 둘로 갈라진다.'),
NAR('왼쪽은 <em>마음의 숲</em>. 등불이 사는 오래된 나무들 사이로, 누군가 훌쩍이는 소리가 들린다.'),
NAR('오른쪽은 <em>이성의 성채</em>. 구름 위 하얀 탑에서 커다란 망원경들이 하늘을 재고 있다.')];
if(L(3)==='H')a.push(NAR('손에 든 지도가 숲 쪽을 조금 더 밝게 비춘다.'));
else if(L(3)==='L')a.push(NAR('손에 든 지도가 성채 쪽을 조금 더 밝게 비춘다.'));
return a;},
choice:{q:'내일 아침, 어느 길로 떠날까? (2화로 이어집니다)',k:'cross',o:[
{t:'마음의 숲 — 우는 소리의 주인을 찾아간다',s:'감성',fit:'H',r:[NAR('당신은 숲 쪽 이정표에 등불을 걸어 둔다. 내일 이 길로 가겠다는 약속처럼.')]},
{t:'이성의 성채 — 망원경이 무엇을 재는지 알아본다',s:'이성',fit:'L',r:[NAR('당신은 성채로 가는 길을 지도에 꾹 눌러 표시한다. 금빛 선이 한 번 더 진해진다.')]}]}},
{id:'end',bg:'s6',vid:'end',lines:function(){return[
NAR('그날 밤, 당신은 마을 뒤 <em>거울 호수</em>에 들렀다.'),
NAR('물에 비친 것은 당신이 아니었다. 당신이 AI에게 건넨 모든 말로 빚어진 — <em>빛의 당신</em>이었다.'),
NAR('빛의 당신이 손을 내밀며 속삭인다.'),
{w:'빛의 당신',t:'나는 네가 남긴 말이야. 좋은 말도, 서툰 말도, 전부.'},
{w:'빛의 당신',t:'이제… 네가 나를 따라와.'}]},end:1}
];
var cur=0,lay=[$('#L0'),$('#L1')],muted=false,curVid=null,afterVid=null;
function img(k){return A+'img/'+k+'-'+S.g+'.webp'}
function showStill(k){var n=lay[1-cur];n.innerHTML='<img class="kb" alt="" src="'+img(k)+'">';swap();}
function swap(){lay[cur].classList.remove('on');cur=1-cur;lay[cur].classList.add('on');var old=lay[1-cur];setTimeout(function(){if(!old.classList.contains('on')){var v=old.querySelector('video');if(v)v.pause();old.innerHTML='';}},1200);}
function playVid(name,still,done){
if(!VID[S.g][name]){showStill(still);done&&done();return;}
var n=lay[1-cur];n.innerHTML='<video playsinline preload="auto" poster="'+img(still)+'"></video>';
var v=n.querySelector('video');v.src=A+'vid/'+name+'-'+S.g+'.mp4';v.muted=muted;curVid=v;afterVid=done;
$('#skip').style.display='block';$('#dlg').style.visibility='hidden';
var fin=function(){if(curVid!==v)return;curVid=null;$('#skip').style.display='none';$('#dlg').style.visibility='visible';var d=afterVid;afterVid=null;d&&d();};
v.addEventListener('ended',fin);v.addEventListener('error',function(){showStill(still);fin();});
swap();var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(fin);});
}
$('#skip').onclick=function(){if(curVid){var v=curVid;try{v.currentTime=Math.max(0,v.duration-0.3);}catch(e){}v.dispatchEvent(new Event('ended'));}};
$('#snd').onclick=function(){muted=!muted;if(curVid)curVid.muted=muted;$('#snd .w').style.opacity=muted?0:1;toast(muted?'소리 끔':'소리 켬');};
var q=[],typing=null,full='',onDone=null,pend=null;
function say(line,cb){
$('#who').textContent=line.w||'';full=line.t;var el=$('#say');el.innerHTML='';$('#next').style.display='none';
if(line.card)showCardPop();
var plain=full.replace(/<[^>]+>/g,''),i=0;clearInterval(typing);onDone=null;pend=cb;
typing=setInterval(function(){i+=2;if(i>=plain.length){clearInterval(typing);typing=null;el.innerHTML=full;$('#next').style.display='flex';onDone=cb;}else el.textContent=plain.slice(0,i);},28);
}
function advance(){if(typing){clearInterval(typing);typing=null;$('#say').innerHTML=full;$('#next').style.display='flex';onDone=pend;return;}if(onDone){var f=onDone;onDone=null;f();}}
$('.box').addEventListener('click',function(e){if(e.target.closest('.ch'))return;advance();});
document.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&$('#title').style.display==='none'&&!$('#choices').children.length){e.preventDefault();advance();}});
function run(lines,cb){var k=0;(function nx(){if(k<lines.length)say(lines[k++],nx);else cb&&cb();})();}
function ask(c,cb){
$('#who').textContent='';$('#say').innerHTML='<em>'+c.q+'</em>';$('#next').style.display='none';onDone=null;
var box=$('#choices');box.innerHTML='';
c.o.forEach(function(o,idx){var b=document.createElement('button');b.className='ch';
var fit=S.code&&S.code.indexOf(o.fit)===0||(S.code&&S.code.split('-')[0].indexOf(o.fit)>=0);
b.innerHTML=(fit?'<span class="tag">내 지문</span>':'')+o.t+'<small>'+o.s+'</small>';
b.onclick=function(){box.innerHTML='';S.ch[c.k]=idx;if(fit){S.res++;toast('지문 공명 +1 · 내 성향다운 선택');}save();drawMap();run(o.r,cb);};
box.appendChild(b);});
}
function scene(i){
S.step=i;save();drawMap();var s=SC[i];
var go=function(){run(s.lines(),function(){if(s.choice)ask(s.choice,function(){scene(i+1);});else if(s.end)ending();else scene(i+1);});};
if(s.vid){
if(s.id==='open'||s.id==='end'){playVid(s.vid,s.bg,function(){showStill(s.bg);});go();}
else{playVid(s.vid,s.bg,function(){showStill(s.bg);go();});}
} else {showStill(s.bg);go();}
}
SC[0].lines=(function(f){return f;})(SC[0].lines);
function startStory(){$('#title').style.display='none';$('#dlg').style.display='block';
if(S.step>0&&S.step<SC.length){scene(S.step);return;}
showStill('s1');run(SC[0].lines(),function(){playVid('open','s2',function(){showStill('s2');scene(1);});});
S.step=0;save();}
scene=(function(orig){return function(i){
if(SC[i].id==='end'){S.step=i;save();drawMap();showStill('s6');run(SC[i].lines().slice(0,2),function(){playVid('end','s6',function(){showStill('s6');run(SC[i].lines().slice(2),ending);});});return;}
if(SC[i].id==='open'){startStory();return;}
orig(i);};})(scene);
function ending(){
S.done=1;save();drawMap();var way=S.ch.cross===0?'마음의 숲':'이성의 성채';
$('#who').textContent='';$('#next').style.display='none';onDone=null;
$('#say').innerHTML='<em>1화 · 도착</em> — 끝<br><span style="font-size:15px;color:var(--dim)">지문 공명 '+S.res+'/4 · 다음 이야기: 2화 「'+way+'」</span>';
var box=$('#choices');box.innerHTML='';
[['▶ 2화 「'+way+'」 이어서 보기',function(){location.href='/ep2/?r='+(S.ch.cross===0?'f':'c')+(S.code?'&t='+S.code:'')+'&g='+S.g;}],['처음부터 다시',function(){reset();}],['내 대화 지문 찍기 (3분, 무료)',function(){location.href='/jimun/';}],['친구에게 보내기',share]].forEach(function(x){var b=document.createElement('button');b.className='ch';b.textContent=x[0];b.onclick=x[1];box.appendChild(b);});
}
function share(){var u=location.origin+'/ep1/';var d={title:'잔향의 신대륙 · 1화',text:'내가 AI에게 건넨 말들로 지어진 세계래. 15분이면 돼.',url:u};
if(navigator.share)navigator.share(d).catch(function(){});else{try{navigator.clipboard.writeText(u);toast('링크를 복사했어요');}catch(e){prompt('링크',u);}}}
function reset(){S.step=0;S.ch={};S.res=0;S.done=0;save();$('#choices').innerHTML='';startStory();}
$('#restart').onclick=function(){closeDrawer();reset();};
function portrait(){return S.code?'/assets/p/'+S.code+'-'+S.g+'.webp':img('s2').replace('.webp','-sm.webp')}
function cardHTML(){
if(!T)return '<div class="card"><div class="bd"><div class="code">TRAVELER</div><div class="nm">여행자</div><div class="tg">아직 지문이 흐릿한 손님. <a href="/jimun/" style="color:#8a5a12">대화 지문</a>을 찍으면 이야기 속 선택지와 대사가 내 성향에 맞게 바뀝니다.</div></div></div>';
var ax=AX.map(function(a,i){var c=S.code.charAt(i);return '<div class="ax"><span>'+a[1]+' · '+a[3]+'</span><b>'+(c===a[0]?a[1]:a[3])+'</b></div>';}).join('')+'<div class="ax"><span>한결 · 물결</span><b>'+(S.code.slice(-1)==='C'?'한결':'물결')+'</b></div>';
return '<div class="card"><div class="pt"><img alt="" src="'+portrait()+'"></div><div class="bd"><div class="code">'+S.code+'</div><div class="nm">'+T.name+'</div><div class="tg">'+T.tag+'</div></div></div><div class="axes">'+ax+'</div>';}
function showCardPop(){var o=$('#pop');o.innerHTML=cardHTML().replace('<div class="axes">','<div class="axes" style="display:none">');o.classList.add('on');toast('내 지문이 드러났다!');clearTimeout(o._t);o._t=setTimeout(function(){o.classList.remove('on')},5200);}
var NODES=[['책 절벽',40,150],['메아리 마을',105,110],['지도 가게',165,135],['갈림길',220,90],['거울 호수',282,52]];
function drawMap(){
var m=$('#map'),h='<defs><filter id="gl"><feGaussianBlur stdDeviation="3"/></filter></defs>',st=Math.min(S.step,5);
h+='<path d="M0 185 Q80 150 160 172 T320 160 V200 H0Z" fill="rgba(242,198,109,.06)"/>';
for(var i=0;i<NODES.length-1;i++){var a=NODES[i],b=NODES[i+1],on=i<st;h+='<line x1="'+a[1]+'" y1="'+a[2]+'" x2="'+b[1]+'" y2="'+b[2]+'" stroke="'+(on?'#f2c66d':'rgba(255,255,255,.18)')+'" stroke-width="'+(on?2.5:1.5)+'" stroke-dasharray="'+(on?'0':'4 4')+'"/>';}
NODES.forEach(function(n,i){var on=i<=st-1||(i===0&&S.step>=1)||S.done,here=(i===st-1)&&!S.done;
if(here)h+='<circle cx="'+n[1]+'" cy="'+n[2]+'" r="11" fill="#f2c66d" opacity=".5" filter="url(#gl)"/>';
h+='<circle cx="'+n[1]+'" cy="'+n[2]+'" r="6" fill="'+(on?'#ffdf9a':'#3a3d55')+'" stroke="#f2c66d" stroke-width="1"/><text x="'+n[1]+'" y="'+(n[2]+20)+'" fill="'+(on?'#f6efe0':'#8b8aa0')+'" font-size="10.5" text-anchor="middle" font-family="Noto Sans KR">'+n[0]+'</text>';});
if(S.ch.cross!=null)h+='<text x="160" y="22" fill="#ffdf9a" font-size="11" text-anchor="middle" font-family="Noto Sans KR">2화 → '+(S.ch.cross===0?'마음의 숲':'이성의 성채')+'</text>';
m.innerHTML=h;
var lg=[];if(S.ch.cliff!=null)lg.push('책 절벽: '+(S.ch.cliff?'곧장 마을로':'글자를 읽어 봄'));if(S.ch.village!=null)lg.push('메아리 마을: '+(S.ch.village?'지도 가게부터':'등불을 물어봄'));if(S.ch.map!=null)lg.push('지도: '+(S.ch.map?'직접 확인함':'믿고 따름'));if(S.ch.cross!=null)lg.push('갈림길: '+(S.ch.cross?'이성의 성채':'마음의 숲'));
$('#log').innerHTML=(lg.length?lg.join('<br>'):'아직 기록이 없어요.')+'<br><b>지문 공명 '+S.res+'</b> · 내 성향다운 선택을 할 때마다 올라요';
}
function openDrawer(){$('#cardwrap').innerHTML=cardHTML();drawMap();$('#drawer').classList.add('open');$('#scrim').classList.add('on');}
function closeDrawer(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('on');}
$('#menu').onclick=openDrawer;$('#chip').onclick=openDrawer;$('#scrim').onclick=closeDrawer;
function chip(){var c=$('#chip');c.style.display='flex';c.querySelector('img').src=portrait();c.querySelector('span').textContent=T?T.name:'여행자';}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2200);}
function gs(g){S.g=g;save();[].forEach.call(document.querySelectorAll('#gsel button'),function(b){b.setAttribute('aria-pressed',b.dataset.g===g);});lay[cur].innerHTML='';lay[1-cur].innerHTML='';showStill('s2');chip();}
[].forEach.call(document.querySelectorAll('#gsel button'),function(b){b.onclick=function(){gs(b.dataset.g);};});
$('#fp').innerHTML=T?'내 지문: <b>'+T.name+'</b> ('+S.code+') — 선택지와 대사가 내 성향에 맞게 바뀝니다':'아직 지문이 없어요 · <a href="/jimun/" style="color:var(--gold2)">대화 지문 찍고 오기</a> 또는 여행자로 시작';
if(S.step>0&&!S.done){$('#start').innerHTML='▶&nbsp; 이어서 하기';var r=document.createElement('button');r.className='ghost';r.textContent='처음부터';r.style.marginTop='10px';r.onclick=function(){S.step=0;S.ch={};S.res=0;save();startStory();};$('#cont').appendChild(r);}
$('#start').onclick=function(){if(S.done){S.step=0;S.ch={};S.res=0;S.done=0;}startStory();};
gs(S.g);
(function(){var c=$('#motes'),x=c.getContext('2d'),P=[],ch='가나다라마바사아자차카하ㄱㄴㅇㅎabcdefgh·…',dpr=Math.min(2,window.devicePixelRatio||1);
function rs(){c.width=c.clientWidth*dpr;c.height=c.clientHeight*dpr;}rs();addEventListener('resize',rs);
for(var i=0;i<26;i++)P.push({x:Math.random(),y:Math.random(),v:.00015+Math.random()*.0004,s:9+Math.random()*9,c:ch[Math.random()*ch.length|0],a:Math.random()*6});
(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(function(p){p.y-=p.v;p.a+=.02;if(p.y<-.05){p.y=1.05;p.x=Math.random();}var o=.25+.25*Math.sin(p.a);x.font=(p.s*dpr)+'px Gowun Batang, serif';x.fillStyle='rgba(255,223,154,'+o+')';x.shadowColor='rgba(255,200,100,.9)';x.shadowBlur=8*dpr;x.fillText(p.c,p.x*c.width+Math.sin(p.a)*6,p.y*c.height);});requestAnimationFrame(f);})();})();
})();