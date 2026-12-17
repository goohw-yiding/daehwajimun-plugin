(function(){
var Q=new URLSearchParams(location.search);
var A=Q.has('local')?'/ep2-assets/':(window.EP_BASE||'https://cdn.jsdelivr.net/gh/goohw-yiding/daehwajimun-plugin@game-assets/ep2/');
var VID={f:{fin:1,ftree:1,fend:1,cin:1,clens:1,cend:1},m:{fin:0,ftree:0,fend:0,cin:0,clens:0,cend:0}};
var T32=window.T32||{};
var S={g:null,code:null,route:null,step:0,ch:{},res:0,done:0};
var E1={};try{E1=JSON.parse(localStorage.getItem('dj_ep1')||'{}')||{};}catch(e){}
function load(){try{var o=JSON.parse(localStorage.getItem('dj_ep2')||'null');if(o)S=Object.assign(S,o);}catch(e){}}
function save(){try{localStorage.setItem('dj_ep2',JSON.stringify(S));}catch(e){}}
load();
var qt=(Q.get('t')||'').toUpperCase(),qg=Q.get('g'),qr=Q.get('r');
if(/^[SD][EA][VT][HL]-[CW]$/.test(qt)){if(S.code!==qt){S.code=qt;S.step=0;S.ch={};S.res=0;S.done=0;}}
if(qg==='m'||qg==='f')S.g=qg;
if(!S.code&&E1.code&&T32[E1.code])S.code=E1.code;
if(!S.code){try{var lr=localStorage.getItem('dj_last_code');if(lr&&T32[lr])S.code=lr;}catch(e){}}
if(!S.g)S.g=E1.g||(function(){try{return localStorage.getItem('dj_gender')}catch(e){}})()||'f';
if(qr==='f'||qr==='c'){if(S.route!==qr){S.route=qr;S.step=0;S.ch={};S.res=0;S.done=0;}}
if(!S.route&&E1.ch&&E1.ch.cross!=null)S.route=E1.ch.cross===0?'f':'c';
var $=function(s){return document.querySelector(s)};
var T=S.code&&T32[S.code]||null;
function L(i){return S.code?S.code.replace('-','').charAt(i):''}
function sib(){return S.g==='m'?'형':'언니'}
function nm(){return S.g==='m'?'형':'언니'}
var AX=[['S','자립','D','위임'],['E','탐구','A','실행'],['V','검증','T','신뢰'],['H','감성','L','이성']];
function N(t){return{w:'',t:t}}
function W(w,t){return{w:w,t:t}}
/* ---------- 이야기 ---------- */
var INTRO={id:'intro',bg:'r0',lines:function(){var a=[
N('거울 호수에서 빛의 당신이 내민 손을 잡은 다음 날 아침.'),
N('메아리 마을 끝 갈림길에, 어젯밤 당신이 남긴 표시가 그대로 있다.')];
if(S.route==='f')a.push(N('숲 쪽 이정표에 걸어 둔 등불이 아직 따뜻하다. 숲 안쪽에서 또 그 훌쩍이는 소리가 들린다.'));
else if(S.route==='c')a.push(N('지도 위 성채로 가는 금빛 선이 밤새 더 진해져 있다. 구름 위 탑에서 망원경들이 천천히 고개를 돌린다.'));
else a.push(N('왼쪽은 <em>마음의 숲</em>, 오른쪽은 구름 위 <em>이성의 성채</em>. 어느 쪽으로 갈지 아직 정하지 못했다.'));
return a;},
choice:function(){return S.route?null:{q:'어느 길로 떠날까?',k:'pick',o:[
{t:'마음의 숲 — 우는 소리의 주인을 찾아간다',s:'감성',fit:'H',r:[],set:'f'},
{t:'이성의 성채 — 망원경이 무엇을 재는지 알아본다',s:'이성',fit:'L',r:[],set:'c'}]};}};
var F=[
{id:'fin',bg:'f1',vid:'fin',lines:function(){var a=[
N('숲은 생각보다 훨씬 오래된 곳이었다. 나무 줄기마다 작은 창문이 나 있고, 잎사귀는 하나하나 <em>말풍선</em> 모양이다.'),
W('도담',nm()+'! 저도 같이 갈래요. 숲 소리가 무서워서 혼자는 못 왔거든요.'),
N('도담이 등불을 치켜든다. 그런데 가지마다 걸린 등불 가운데 몇 개가 <em>잿빛으로 꺼져</em> 있다.'),
W('도담','이상해요… 숲 등불은 원래 절대 안 꺼지는데.')];
if(L(0)==='S')a.push(N('당신은 이미 꺼진 등불 쪽으로 한 걸음 다가서 있다. 남에게 묻기 전에 내 눈으로 보는 게 먼저니까.'));
else if(L(0)==='D')a.push(N('당신은 도담을 돌아본다. 이 숲은 이 아이가 더 잘 안다.'));
return a;},
choice:{q:'꺼진 등불 앞에서…',k:'f1',o:[
{t:'직접 등불을 만져 다시 켜 본다',s:'자립',fit:'S',r:[N('등불에 손을 대자 얼음처럼 차갑다. 안이 텅 비어 있다. 원래 들어 있던 <em>말</em>이 통째로 빠져나간 것이다.'),W('도담','말이… 도망갔어요?')]},
{t:'도담에게 숲을 잘 아는 이를 불러 달라고 한다',s:'위임',fit:'D',r:[N('도담이 손가락을 입에 물고 휘파람을 분다. 가장 큰 나무의 창문이 덜컥 열리고, 졸린 목소리가 들린다.'),W('나무 할머니','등불 말이 빠져나갔단다. 저 안쪽에서 누가 자꾸 울어서, 말들이 그리로 끌려가는 게야.')]}]}},
{id:'fmeet',bg:'f2',lines:function(){return[
N('훌쩍이는 소리를 따라 뿌리 사이로 들어가자, 그 주인이 있었다.'),
N('유리처럼 투명한 몸의 작은 아이. 몸 안에서 희미한 글자들이 떠다닌다. 아이는 봉인된 편지 한 통을 꼭 끌어안고 있다.'),
W('도담','<em>머금</em>이에요! 말을 꿀꺽 삼킨 채 태어나는 숲의 정령이요.'),
W('머금','…말을… 하려고 하면… 목소리가 안개가 돼요.'),
N('머금이 입을 열 때마다 입김 같은 <em>잿빛 안개</em>가 흘러나와 땅을 기어간다. 꺼진 등불 쪽으로.')];},
choice:{q:'머금에게…',k:'f2',o:[
{t:'곁에 앉아, 머금이 스스로 말할 때까지 기다려 준다',s:'한결',fit:'C',r:[N('당신은 아무 말 없이 옆에 앉는다. 한참 뒤, 머금이 아주 작게 속삭인다.'),W('머금','…이 편지는요, 누가 AI한테 쓰다가… 끝내 <em>안 보내고 지운</em> 말이에요. 저는 그런 말로 만들어졌어요.')]},
{t:'콧노래를 부르며 이것저것 말을 걸어 분위기를 바꾼다',s:'물결',fit:'W',r:[N('엉뚱한 콧노래에 머금의 눈물이 멈춘다. 투명한 볼이 살짝 분홍빛이 된다.'),W('머금','…헤헤. 저 사실요, 누가 AI한테 쓰다가 <em>안 보내고 지운</em> 말로 만들어졌어요. 이 편지도 그래요.')]}]}},
{id:'ffog',bg:'f3',lines:function(){var a=[
W('머금','요즘 지운 말들이 숲 안쪽 골짜기로 몰려가요. 거기서 안개가 돼서… 등불 말까지 끌고 가요.'),
N('골짜기 입구는 짙은 잿빛 안개로 막혀 있다. 가까이 다가가자 안개 속에 <em>반쯤 지워진 문장</em>들이 재처럼 떠다닌다.'),
N('<em>“괜찮아, 아니 사실…”</em> <em>“이런 거 물어봐도 되나”</em> <em>“아니다, 됐어.”</em>'),
W('머금','저 안쪽에 제 편지가 있던 자리가 있어요. 거기 가면… 목소리를 찾을 수 있을지도 몰라요.')];
if(L(2)==='V')a.push(N('당신의 눈은 이미 안개 속 문장들을 하나씩 훑고 있다. 무엇이 진짜이고 무엇이 그림자인지.'));
return a;},
choice:{q:'안개 앞에서…',k:'f3',o:[
{t:'안개 속 문장을 하나하나 읽으며 정체를 확인하고 들어간다',s:'검증',fit:'V',r:[N('문장을 읽어 줄 때마다 그 글자가 잠깐 빛나고 길이 한 칸씩 열린다. 지워진 말도, 누군가 읽어 주면 다시 말이 된다.')]},
{t:'머금의 손을 꼭 잡고, 믿고 그냥 걸어 들어간다',s:'신뢰',fit:'T',r:[N('머금의 손이 생각보다 따뜻하다. 당신이 걸음을 멈추지 않자, 안개가 오히려 길을 비켜 준다.'),W('머금','…무섭지 않아요? 저는 '+(S.g==='m'?'형이랑':'언니랑')+' 있으니까 안 무서워요.')]}]}},
{id:'ftree',bg:'f4',vid:'ftree',vidAfter:1,lines:function(){var a=[
N('안개 한가운데에 거대한 나무가 서 있다. 가지마다 잎사귀 대신 <em>봉인된 편지</em>가 수백 통 매달려 있다.'),
W('머금','<em>부치지 못한 편지 나무</em>… 여기 있는 건 전부, 누군가 끝내 못 보낸 말이에요.'),
N('그런데 나무 아래, 당신 발치에 편지 한 통이 툭 떨어진다. 겉봉에 익숙한 글씨가 있다.'),
N('<em>당신의 글씨</em>다. 언젠가 AI에게 쓰다가, 지우고 창을 닫았던 그 말.')];
return a;},
choice:{q:'내 편지를…',k:'f4',o:[
{t:'봉인을 뜯고 소리 내어 읽는다',s:'실행',fit:'A',r:[N('목소리가 떨린다. 그래도 끝까지 읽는다. 마지막 문장을 읽는 순간, 편지가 금빛으로 터진다.'),W('머금','…들렸어요. 제 목소리가… 같이 따라 나왔어요!')]},
{t:'읽기 전에 나무 둥치에 새겨진 글부터 살핀다',s:'탐구',fit:'E',r:[N('둥치에 새겨진 한 줄. <em>“읽어 주는 이가 있으면, 지운 말도 다시 목소리가 된다.”</em>'),N('당신은 그제야 봉인을 뜯어 천천히 읽는다. 편지가 금빛으로 터지고, 머금의 몸이 따뜻해진다.')]}]}},
{id:'fend',bg:'f5',vid:'fend',split:2,lines:function(){return[
N('안개가 금빛 가루가 되어 흩어진다. 가지에 매달린 편지들이 새처럼 날아오르고, 숲의 등불이 한꺼번에 켜진다.'),
W('머금','고마워요.'),
N('머금이 처음으로 제 목소리로 한 말이었다.'),
W('도담',nm()+'! 이거 보세요, 뿌리 밑에 뭐가 있어요.'),
N('은빛 <em>봉인 도장</em>. 책 무늬가 새겨져 있다. 편지를 봉한 도장과 똑같다.'),
W('머금','…회색 외투를 입은 사람이 가끔 와서, 편지를 몇 통씩 가져갔어요. <em>침묵의 서고</em>로 간다고 했어요.'),
N('그 순간, 저 멀리 구름 위 성채의 망원경 하나가 정확히 이쪽을 향해 멈춘다.')];},end:1}];
var C=[
{id:'cin',bg:'c1',vid:'cin',lines:function(){var a=[
N('구름 위에 하얀 성채가 떠 있다. 거기까지 이어진 끝없는 나선 계단 — 난간 기둥이 전부 <em>물음표</em> 모양이다.'),
N('계단 첫 칸에 글귀가 새겨져 있다. <em>“질문을 가진 자만 오른다.”</em>'),
N('올려다보면 탑마다 커다란 놋쇠 망원경이 하늘을 겨누고 있다. 그런데 몇 개는 초조하게 이리저리 흔들린다.')];
if(L(0)==='S')a.push(N('당신은 벌써 소매를 걷고 있다. 계단이 아무리 길어도 내 발로 가는 게 속 편하다.'));
else if(L(0)==='D')a.push(N('계단 옆에 작은 종이 하나 매달려 있다. <em>“안내가 필요하면 울리시오.”</em>'));
return a;},
choice:{q:'끝없는 계단 앞에서…',k:'c1',o:[
{t:'한 칸씩 직접 걸어 올라간다',s:'자립',fit:'S',r:[N('한 칸 오를 때마다 발밑에서 질문이 하나씩 들린다. <em>“왜 하늘은 파래?”</em> <em>“나 잘하고 있는 걸까?”</em> 백 번째 칸에서, 문이 저절로 열린다.')]},
{t:'옆의 종을 울려 안내를 부탁한다',s:'위임',fit:'D',r:[N('맑은 종소리가 울리자 계단이 스르르 접히며 당신을 꼭대기까지 실어 올린다.'),W('???','오, 손님이다! 마침 손이 모자랐어요!')]}]}},
{id:'cobs',bg:'c2',lines:function(){return[
N('돔 지붕이 활짝 열린 관측실. 은빛 단발에 놋쇠 고글을 이마에 올린 관측사가 별지도를 펼쳐 든다.'),
W('가늠','저는 <em>가늠</em>이에요. 여기서 하늘을 재요.'),
W('가늠','저 별들 보이죠? 하나하나가 사람들이 AI에게 던진 <em>질문</em>이에요. 그리고 별과 별을 잇는 금빛 선은 — 그 질문에 돌아온 <em>답</em>이고요.'),
W('가늠','그런데 요즘, 선이 <em>엉뚱하게</em> 이어지기 시작했어요. 그럴듯한데, 틀린 선이요.')];},
choice:{q:'가늠을 도우려면…',k:'c2',o:[
{t:'관측 기록을 처음부터 차근차근 같이 본다',s:'한결',fit:'C',r:[N('일지를 넘기다 보니 규칙이 보인다. 틀린 선은 언제나 <em>답을 모르는 질문</em>에서 시작됐다. 모른다고 하는 대신, 그럴듯한 선을 지어 붙인 것이다.'),W('가늠','…세상에. 석 달 동안 못 본 걸 한 시간 만에!')]},
{t:'망원경을 이리저리 돌려 수상한 곳부터 찾아본다',s:'물결',fit:'W',r:[N('렌즈를 휙휙 돌리던 손이 한 곳에서 멈춘다. 별 하나가 다른 별들보다 <em>지나치게</em> 반짝인다. 진짜 별은 저렇게 애쓰지 않는다.'),W('가늠','거기! 거기 제가 매일 놓치던 데예요!')]}]}},
{id:'cfalse',bg:'c3',lines:function(){return[
N('발코니로 나가자, 하늘 한복판에 처음 보는 별자리가 걸려 있다.'),
N('별로 그린 <em>고래</em>. 그런데 등에 새의 날개가 돋고, 다리가 여섯 개다. 선은 분홍빛으로 눈부시게 빛난다.'),
W('가늠','저거예요. 너무 아름다워서… 다들 그냥 믿어 버려요. 저것 때문에 진짜 별자리 셋이 가려졌어요.'),
W('가늠','저 별들 중에 <em>가짜 별</em>이 하나 있을 거예요. 그걸 빼야 선이 풀려요.')];},
choice:{q:'가짜 별을 찾으려면…',k:'c3',o:[
{t:'아무리 아름다워도 별을 하나하나 대조해 확인한다',s:'검증',fit:'V',r:[N('별 목록과 하나씩 맞춰 본다. 서른한 번째 별 — 어느 질문에서도 태어나지 않은 별이다. 출처가 없다.'),W('가늠','찾았다! 근거 없는 별!')]},
{t:'가늠의 감을 믿고, 가장 수상한 별을 함께 고른다',s:'신뢰',fit:'T',r:[W('가늠','…저 날개 끝 별이요. 그냥, 느낌이 그래요.'),N('당신이 고개를 끄덕이자 가늠의 눈이 반짝인다. 둘이 렌즈를 맞추자 그 별이 움찔, 하고 떤다. 정답이다.')]}]}},
{id:'clens',bg:'c4',vid:'clens',lines:function(){return[
N('가장 큰 망원경을 따라 놋쇠 다리가 하늘 끝까지 뻗어 있다. 그 끝에 — 누군가 서 있다.'),
N('긴 <em>회색 외투</em>. 두건 아래 얼굴은 보이지 않는다. 그는 은빛 장대 끝에 분홍 별을 달아 하늘에 꽂고 있다.'),
W('가늠','사람이었어…! 누가 일부러 가짜 별을 심고 있었던 거예요!')];},
choice:{q:'회색 외투를 보고…',k:'c4',o:[
{t:'곧장 다리 위로 뛰어가 장대를 붙잡는다',s:'실행',fit:'A',r:[N('당신이 달려들자 회색 외투가 장대를 놓친다. 분홍 별이 떨어져 산산이 부서지고, 그는 안개처럼 흩어져 사라진다.')]},
{t:'그가 남긴 흔적부터 조용히 살핀다',s:'탐구',fit:'E',r:[N('다리 난간에 은빛 가루가 떨어져 있다. 따라가 보니 장대 받침대에 무언가 끼어 있다. 당신이 그걸 빼내자 장대가 기울고, 분홍 별이 떨어져 부서진다.'),N('회색 외투는 뒤도 돌아보지 않고 안개처럼 사라진다.')]}]}},
{id:'cend',bg:'c5',vid:'cend',split:2,lines:function(){return[
N('가짜 별이 부서지자 분홍 선이 하나씩 끊어진다. 그 아래 가려져 있던 진짜 별자리 셋이 맑은 금빛으로 다시 떠오른다.'),
W('가늠','보여요? 저게 원래 하늘이에요. …고마워요, 진짜로.'),
W('가늠','틀린 선보다 무서운 게 뭔지 알아요? <em>“모르겠다”</em>는 말을 아무도 안 하는 거예요.'),
N('발치에 은빛 <em>봉인 도장</em> 하나가 떨어져 있다. 책 무늬. 회색 외투가 떨어뜨린 것이다.'),
W('가늠','이 무늬… <em>침묵의 서고</em>예요. 말을 거두어 가두는 곳이라는 소문만 있는.'),
N('가늠이 망원경을 아래로 내린다. 렌즈 속, 저 아래 <em>마음의 숲</em>에서 잿빛 안개가 피어오르고 있다.'),
W('가늠','…저기서도 무슨 일이 벌어지고 있어요.')];},end:1}];
var SC=function(){return S.route==='c'?C:F};
/* ---------- 엔진 ---------- */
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
swap();var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;v.play().catch(fin);});}
$('#skip').onclick=function(){if(curVid){var v=curVid;try{v.currentTime=Math.max(0,v.duration-0.3);}catch(e){}v.dispatchEvent(new Event('ended'));}};
$('#snd').onclick=function(){muted=!muted;if(curVid)curVid.muted=muted;$('#snd .w').style.opacity=muted?0:1;toast(muted?'소리 끔':'소리 켬');};
var typing=null,full='',onDone=null,pend=null;
function say(line,cb){
$('#who').textContent=line.w||'';full=line.t;var el=$('#say');el.innerHTML='';$('#next').style.display='none';
var plain=full.replace(/<[^>]+>/g,''),i=0;clearInterval(typing);onDone=null;pend=cb;
typing=setInterval(function(){i+=2;if(i>=plain.length){clearInterval(typing);typing=null;el.innerHTML=full;$('#next').style.display='flex';onDone=cb;}else el.textContent=plain.slice(0,i);},28);}
function advance(){if(typing){clearInterval(typing);typing=null;$('#say').innerHTML=full;$('#next').style.display='flex';onDone=pend;return;}if(onDone){var f=onDone;onDone=null;f();}}
$('.box').addEventListener('click',function(e){if(e.target.closest('.ch'))return;advance();});
document.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&$('#title').style.display==='none'&&!$('#choices').children.length){e.preventDefault();advance();}});
function run(lines,cb){var k=0;(function nx(){if(k<lines.length)say(lines[k++],nx);else cb&&cb();})();}
function isFit(o){return !!(S.code&&S.code.replace('-','').indexOf(o.fit)>=0);}
function ask(c,cb){
$('#who').textContent='';$('#say').innerHTML='<em>'+c.q+'</em>';$('#next').style.display='none';onDone=null;
var box=$('#choices');box.innerHTML='';
c.o.forEach(function(o,idx){var b=document.createElement('button');b.className='ch';var fit=isFit(o);
b.innerHTML=(fit?'<span class="tag">내 지문</span>':'')+o.t+'<small>'+o.s+'</small>';
b.onclick=function(){box.innerHTML='';S.ch[c.k]=idx;if(o.set){S.route=o.set;}if(fit){S.res++;toast('지문 공명 +1 · 내 성향다운 선택');}save();drawMap();run(o.r,cb);};
box.appendChild(b);});}
function scene(i){
var list=SC();if(i>=list.length)return ending();
S.step=i+1;save();drawMap();var s=list[i];var ls=s.lines();
var after=function(){if(s.choice)ask(s.choice,function(){scene(i+1);});else if(s.end)ending();else scene(i+1);};
if(s.split){showStill(s.bg);run(ls.slice(0,s.split),function(){playVid(s.vid,s.bg,function(){showStill(s.bg);run(ls.slice(s.split),after);});});return;}
if(s.vidAfter){showStill(s.bg);run(ls,function(){ask(s.choice,function(){playVid(s.vid,s.bg,function(){showStill(s.bg);scene(i+1);});});});return;}
if(s.vid){playVid(s.vid,s.bg,function(){showStill(s.bg);run(ls,after);});}
else{showStill(s.bg);run(ls,after);}}
function intro(){S.step=0;save();drawMap();showStill('r0');var c=INTRO.choice();
run(INTRO.lines(),function(){if(c)ask(c,function(){scene(0);});else scene(0);});}
function startStory(){$('#title').style.display='none';$('#dlg').style.display='block';
if(S.step>0&&S.route&&!S.done){scene(S.step-1);return;}intro();}
var EP3='침묵의 사서';
function ending(){
S.done=1;save();drawMap();var other=S.route==='c'?'f':'c',on=S.route==='c'?'마음의 숲':'이성의 성채';
$('#who').textContent='';$('#next').style.display='none';onDone=null;
$('#say').innerHTML='<em>2화 · '+(S.route==='c'?'이성의 성채':'마음의 숲')+'</em> — 끝<br><span style="font-size:15px;color:var(--dim)">지문 공명 '+S.res+'/4 · 다음 이야기: 3화 「'+EP3+'」 준비 중</span>';
var box=$('#choices');box.innerHTML='';
[['반대쪽 길 「'+on+'」도 가 보기',function(){S.route=other;S.step=0;S.ch={};S.res=0;S.done=0;save();box.innerHTML='';startStory();}],
['내 대화 지문 찍기 (3분, 무료)',function(){location.href='/jimun/';}],['친구에게 보내기',share]].forEach(function(x){var b=document.createElement('button');b.className='ch';b.textContent=x[0];b.onclick=x[1];box.appendChild(b);});}
function share(){var u=location.origin+'/ep1/';var d={title:'잔향의 신대륙',text:'내가 AI에게 건넨 말들로 지어진 세계래. 1화부터 해 봐.',url:u};
if(navigator.share)navigator.share(d).catch(function(){});else{try{navigator.clipboard.writeText(u);toast('링크를 복사했어요');}catch(e){prompt('링크',u);}}}
function reset(){S.step=0;S.ch={};S.res=0;S.done=0;save();$('#choices').innerHTML='';startStory();}
$('#restart').onclick=function(){closeDrawer();reset();};
function portrait(){return S.code?'/assets/p/'+S.code+'-'+S.g+'.webp':img('r0').replace('.webp','-sm.webp')}
function cardHTML(){
if(!T)return '<div class="card"><div class="bd"><div class="code">TRAVELER</div><div class="nm">여행자</div><div class="tg">아직 지문이 흐릿한 손님. <a href="/jimun/" style="color:#8a5a12">대화 지문</a>을 찍으면 이야기 속 선택지와 대사가 내 성향에 맞게 바뀝니다.</div></div></div>';
var ax=AX.map(function(a,i){var c=S.code.charAt(i);return '<div class="ax"><span>'+a[1]+' · '+a[3]+'</span><b>'+(c===a[0]?a[1]:a[3])+'</b></div>';}).join('')+'<div class="ax"><span>한결 · 물결</span><b>'+(S.code.slice(-1)==='C'?'한결':'물결')+'</b></div>';
return '<div class="card"><div class="pt"><img alt="" src="'+portrait()+'"></div><div class="bd"><div class="code">'+S.code+'</div><div class="nm">'+T.name+'</div><div class="tg">'+T.tag+'</div></div></div><div class="axes">'+ax+'</div>';}
var NF=[['갈림길',30,160],['꺼진 등불',90,128],['머금',150,148],['안개 골짜기',205,108],['편지 나무',262,78],['다시 켜진 숲',300,40]];
var NC=[['갈림길',30,160],['물음표 계단',88,122],['관측실',148,140],['날개 고래',205,100],['망원경 다리',262,70],['되찾은 하늘',300,34]];
function drawMap(){
var m=$('#map'),N_=S.route==='c'?NC:NF,h='<defs><filter id="gl"><feGaussianBlur stdDeviation="3"/></filter></defs>',st=Math.min(S.step,5);
h+='<path d="M0 185 Q80 150 160 172 T320 160 V200 H0Z" fill="rgba(242,198,109,.06)"/>';
for(var i=0;i<N_.length-1;i++){var a=N_[i],b=N_[i+1],on=i<st||S.done;h+='<line x1="'+a[1]+'" y1="'+a[2]+'" x2="'+b[1]+'" y2="'+b[2]+'" stroke="'+(on?'#f2c66d':'rgba(255,255,255,.18)')+'" stroke-width="'+(on?2.5:1.5)+'" stroke-dasharray="'+(on?'0':'4 4')+'"/>';}
N_.forEach(function(n,i){var on=i<=st||S.done,here=(i===st)&&!S.done;
if(here)h+='<circle cx="'+n[1]+'" cy="'+n[2]+'" r="11" fill="#f2c66d" opacity=".5" filter="url(#gl)"/>';
h+='<circle cx="'+n[1]+'" cy="'+n[2]+'" r="6" fill="'+(on?'#ffdf9a':'#3a3d55')+'" stroke="#f2c66d" stroke-width="1"/><text x="'+n[1]+'" y="'+(n[2]+20)+'" fill="'+(on?'#f6efe0':'#8b8aa0')+'" font-size="10.5" text-anchor="middle" font-family="Noto Sans KR">'+n[0]+'</text>';});
h+='<text x="160" y="18" fill="#ffdf9a" font-size="11" text-anchor="middle" font-family="Noto Sans KR">'+(S.route==='c'?'이성의 성채 길':S.route==='f'?'마음의 숲 길':'2화 · 길을 고르는 중')+'</text>';
m.innerHTML=h;
var K=S.route==='c'?[['c1','계단',['직접 오름','종을 울림']],['c2','관측실',['기록부터 봄','망원경을 돌림']],['c3','가짜 별',['하나하나 대조','가늠의 감을 믿음']],['c4','회색 외투',['곧장 달려듦','흔적부터 살핌']]]:[['f1','꺼진 등불',['직접 만져 봄','도담에게 부탁']],['f2','머금',['곁에서 기다림','콧노래로 말 걸기']],['f3','안개',['문장을 읽으며 감','믿고 걸어 들어감']],['f4','내 편지',['바로 소리 내 읽음','새긴 글부터 봄']]];
var lg=[];K.forEach(function(k){if(S.ch[k[0]]!=null)lg.push(k[1]+': '+k[2][S.ch[k[0]]]);});
$('#log').innerHTML=(lg.length?lg.join('<br>'):'아직 기록이 없어요.')+'<br><b>지문 공명 '+S.res+'</b> · 내 성향다운 선택을 할 때마다 올라요';}
function openDrawer(){$('#cardwrap').innerHTML=cardHTML();drawMap();$('#drawer').classList.add('open');$('#scrim').classList.add('on');}
function closeDrawer(){$('#drawer').classList.remove('open');$('#scrim').classList.remove('on');}
$('#menu').onclick=openDrawer;$('#chip').onclick=openDrawer;$('#scrim').onclick=closeDrawer;
function chip(){var c=$('#chip');c.style.display='flex';c.querySelector('img').src=portrait();c.querySelector('span').textContent=T?T.name:'여행자';}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2200);}
function gs(g){S.g=g;save();[].forEach.call(document.querySelectorAll('#gsel button'),function(b){b.setAttribute('aria-pressed',b.dataset.g===g);});lay[cur].innerHTML='';lay[1-cur].innerHTML='';showStill(S.route==='c'?'c1':S.route==='f'?'f1':'r0');chip();}
[].forEach.call(document.querySelectorAll('#gsel button'),function(b){b.onclick=function(){gs(b.dataset.g);};});
$('#fp').innerHTML=(T?'내 지문: <b>'+T.name+'</b> ('+S.code+')':'아직 지문이 없어요 · <a href="/jimun/" style="color:var(--gold2)">대화 지문 찍고 오기</a>')+(S.route?'<br>1화에서 고른 길: <b>'+(S.route==='c'?'이성의 성채':'마음의 숲')+'</b>':'<br>1화를 안 했어도 괜찮아요 — 시작하면 길을 고릅니다');
if(S.step>0&&!S.done){$('#start').innerHTML='▶&nbsp; 이어서 하기';var r=document.createElement('button');r.className='ghost';r.textContent='처음부터';r.style.marginTop='10px';r.onclick=function(){S.step=0;S.ch={};S.res=0;save();startStory();};$('#cont').appendChild(r);}
$('#start').onclick=function(){if(S.done){S.step=0;S.ch={};S.res=0;S.done=0;}startStory();};
gs(S.g);
(function(){var c=$('#motes'),x=c.getContext('2d'),P=[],ch='가나다라마바사아자차카하ㄱㄴㅇㅎabcdefgh·…',dpr=Math.min(2,window.devicePixelRatio||1);
function rs(){c.width=c.clientWidth*dpr;c.height=c.clientHeight*dpr;}rs();addEventListener('resize',rs);
for(var i=0;i<26;i++)P.push({x:Math.random(),y:Math.random(),v:.00015+Math.random()*.0004,s:9+Math.random()*9,c:ch[Math.random()*ch.length|0],a:Math.random()*6});
(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(function(p){p.y-=p.v;p.a+=.02;if(p.y<-.05){p.y=1.05;p.x=Math.random();}var o=.25+.25*Math.sin(p.a);x.font=(p.s*dpr)+'px Gowun Batang, serif';x.fillStyle='rgba(255,223,154,'+o+')';x.shadowColor='rgba(255,200,100,.9)';x.shadowBlur=8*dpr;x.fillText(p.c,p.x*c.width+Math.sin(p.a)*6,p.y*c.height);});requestAnimationFrame(f);})();})();
})();
