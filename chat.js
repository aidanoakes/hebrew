// Profile, practice conversations with made-up characters, and a leaderboard.
// Everything stays in this browser. Nothing is sent anywhere.
{
const D=window.DAVAR,{esc,shuffle,say}=D,$=i=>document.getElementById(i);
const O=(en,he,tr)=>({en,he,tr});
const PLACES=[O('London','מִלּוֹנְדוֹן','mi-London'),O('England','מֵאַנְגְּלִיָּה','me-Angliya'),O('Scotland','מִסְּקוֹטְלַנְד','mi-Skotland'),O('Wales','מִוֵּיְלְס','mi-Wales'),O('Ireland','מֵאִירְלַנְד','me-Irland'),O('the USA','מֵאַרְצוֹת הַבְּרִית','me-Artsot ha-Brit'),O('Canada','מִקָּנָדָה','mi-Kanada'),O('Israel','מִיִּשְׂרָאֵל','mi-Yisrael'),O('France','מִצָּרְפַת','mi-Tsarfat'),O('Spain','מִסְּפָרַד','mi-Sfarad'),O('Italy','מֵאִיטַלְיָה','me-Italya'),O('Germany','מִגֶּרְמַנְיָה','mi-Germanya'),O('Poland','מִפּוֹלִין','mi-Polin'),O('Russia','מֵרוּסְיָה','me-Rusya'),O('Morocco','מִמָּרוֹקוֹ','mi-Maroko'),O('Iraq','מֵעִירָאק','me-Irak'),O('India','מֵהוֹדוּ','me-Hodu'),O('South Africa','מִדְּרוֹם אַפְרִיקָה','mi-Drom Afrika'),O('Australia','מֵאוֹסְטְרַלְיָה','me-Ostralya')];
const PETS=[O('no pets','',''),O('a dog','כֶּלֶב','kelev'),O('a female dog','כַּלְבָּה','kalba'),O('a cat','חָתוּל','chatul'),O('a female cat','חֲתוּלָה','chatula'),O('a rabbit','שָׁפָן','shafan'),O('a hedgehog','קִיפּוֹד','kipod'),O('a fish','דָּג','dag'),O('a parrot','תּוּכִּי','tuki')];
const MUSIC=[O('pop','פּוֹפּ','pop'),O('rock','רוֹק','rok'),O('jazz','גָּ\'ז','jez'),O('hip hop','הִיפּ הוֹפּ','hip hop'),O('metal','מֶטָאל','metal'),O('classical music','מוּזִיקָה קְלָאסִית','muzika klasit'),O('Mizrahi music','מוּזִיקָה מִזְרָחִית','muzika mizrachit')];
const PLAYS=[O('nothing','',''),O('guitar','גִּיטָרָה','gitara'),O('piano','פְּסַנְתֵּר','psanter'),O('drums','תּוּפִּים','tupim'),O('violin','כִּינּוֹר','kinor'),O('flute','חָלִיל','chalil'),O('bass','בַּס','bas')];
const NAMES={m:['Noam','Itai','Yonatan','Omer','Daniel','Amit'],f:['Noa','Tamar','Maya','Shira','Yael','Adi']};
const ARTISTS=['Omer Adam','Noa Kirel','Idan Raichel','Static and Ben El','Ofra Haza','Arik Einstein'];
const pickOne=a=>a[Math.random()*a.length|0];

// g is the gender of the person speaking or being spoken to: 'm' or 'f'.
const G=(g,m,f)=>g==='f'?f:m;
const place=v=>PLACES.find(p=>p.en===v)||O(v,'מִ־'+v,'mi-'+v);
const find=(list,v)=>list.find(x=>x.en===v)||list[0];
const line=(he,tr,en)=>({he,tr,en});
// What a person says about themselves, built from their profile.
const A={
  well:()=>line('הַכֹּל בְּסֵדֶר, תּוֹדָה','hakol beseder, toda',"Everything's fine, thanks"),
  name:p=>line('קוֹרְאִים לִי '+p.name,'korim li '+p.name,'My name is '+p.name),
  from:p=>{const x=place(p.from);return line('אֲנִי '+x.he,'ani '+x.tr,"I'm from "+x.en)},
  mom:p=>{const x=place(p.mom||p.parents);return line('אִמָּא שֶׁלִּי '+x.he,'ima sheli '+x.tr,'My mom is from '+x.en)},
  dad:p=>{const x=place(p.dad||p.parents);return line('אַבָּא שֶׁלִּי '+x.he,'aba sheli '+x.tr,'My dad is from '+x.en)},
  pet:p=>{const x=find(PETS,p.pet);return x.he?line('יֵשׁ לִי '+x.he,'yesh li '+x.tr,'I have '+x.en):line('אֵין לִי חַיּוֹת מַחְמָד','ein li chayot machmad',"I don't have pets")},
  music:p=>{const x=find(MUSIC,p.music);return line('אֲנִי '+G(p.g,'אוֹהֵב ','אוֹהֶבֶת ')+x.he,'ani '+G(p.g,'ohev ','ohevet ')+x.tr,'I love '+x.en)},
  artist:p=>line('אֲנִי הֲכִי '+G(p.g,'אוֹהֵב','אוֹהֶבֶת')+' אֶת '+p.artist,'ani hachi '+G(p.g,'ohev','ohevet')+' et '+p.artist,'I love '+p.artist+' most'),
  plays:p=>{const x=find(PLAYS,p.plays),v=G(p.g,'מְנַגֵּן','מְנַגֶּנֶת'),t=G(p.g,'menagen','menagenet');return x.he?line('אֲנִי '+v+' עַל '+x.he,'ani '+t+' al '+x.tr,'I play the '+x.en):line('אֲנִי לֹא '+v,'ani lo '+t,"I don't play an instrument")},
  bye:()=>line('לְהִתְרָאוֹת','lehitraot','Goodbye')
};
// What the other person asks. g is your gender.
const QUESTIONS=[
  ['well',g=>line('אַהְלָן! מַה נִּשְׁמַע?','ahlan! ma nishma?',"Hi! How's it going?")],
  ['name',g=>line(G(g,'אֵיךְ קוֹרְאִים לְךָ?','אֵיךְ קוֹרְאִים לָךְ?'),G(g,'eich korim lecha?','eich korim lach?'),"What's your name?")],
  ['from',g=>line(G(g,'מֵאֵיפֹה אַתָּה?','מֵאֵיפֹה אַתְּ?'),G(g,'me-eifo ata?','me-eifo at?'),'Where are you from?')],
  ['mom',g=>line(G(g,'מֵאֵיפֹה אִמָּא שֶׁלְּךָ?','מֵאֵיפֹה אִמָּא שֶׁלָּךְ?'),G(g,'me-eifo ima shelcha?','me-eifo ima shelach?'),'Where is your mom from?')],
  ['dad',g=>line(G(g,'מֵאֵיפֹה אַבָּא שֶׁלְּךָ?','מֵאֵיפֹה אַבָּא שֶׁלָּךְ?'),G(g,'me-eifo aba shelcha?','me-eifo aba shelach?'),'Where is your dad from?')],
  ['pet',g=>line(G(g,'יֵשׁ לְךָ חַיּוֹת מַחְמָד?','יֵשׁ לָךְ חַיּוֹת מַחְמָד?'),G(g,'yesh lecha chayot machmad?','yesh lach chayot machmad?'),'Do you have pets?')],
  ['music',g=>line(G(g,'אֵיזוֹ מוּזִיקָה אַתָּה אוֹהֵב?','אֵיזוֹ מוּזִיקָה אַתְּ אוֹהֶבֶת?'),G(g,'eizo muzika ata ohev?','eizo muzika at ohevet?'),'What music do you like?')],
  ['artist',g=>line(G(g,'מָה אַתָּה הֲכִי אוֹהֵב לִשְׁמוֹעַ?','מָה אַתְּ הֲכִי אוֹהֶבֶת לִשְׁמוֹעַ?'),G(g,'ma ata hachi ohev lishmoa?','ma at hachi ohevet lishmoa?'),'What do you most like listening to?')],
  ['plays',g=>line(G(g,'אַתָּה מְנַגֵּן?','אַתְּ מְנַגֶּנֶת?'),G(g,'ata menagen?','at menagenet?'),'Do you play an instrument?')],
  ['bye',g=>line('נָעִים מְאוֹד, לְהִתְרָאוֹת!','naim meod, lehitraot!','Very nice to meet you, goodbye!')]
];

function makeFriend(used=[]){
  const g=Math.random()<.5?'m':'f',free=NAMES[g].filter(n=>!used.includes(n));
  return {g,name:pickOne(free.length?free:NAMES[g]),from:pickOne(PLACES).en,mom:pickOne(PLACES).en,dad:pickOne(PLACES).en,pet:pickOne(PETS).en,music:pickOne(MUSIC).en,artist:pickOne(ARTISTS),plays:pickOne(PLAYS).en,points:20+Math.random()*380|0};
}
function friends(){
  const P=D.P();
  if(!P.friends){P.friends=[];for(let i=0;i<6;i++)P.friends.push(makeFriend(P.friends.map(f=>f.name)));D.save()}
  return P.friends;
}
const show=html=>{$('home').hidden=true;$('lesson').hidden=true;$('social').hidden=false;$('social-body').innerHTML=html;scrollTo(0,0)};
const txt=l=>`<span lang="he">${D.he(l.he)}</span>${D.P().tr?`<small>${esc(l.tr)}</small>`:''}`;

function profile(then){
  const p=D.P().me||{g:'m',name:'',from:'England',mom:'England',dad:'England',pet:'no pets',music:'pop',artist:'',plays:'nothing'};
  const sel=(id,label,list,v)=>`<label>${label}<select id="${id}">${list.map(x=>`<option value="${esc(x.en??x[0])}" ${(x.en??x[0])===v?'selected':''}>${esc(x.en??x[1])}</option>`).join('')}</select></label>`;
  const mom=p.mom||p.parents||'England',dad=p.dad||p.parents||'England';
  const places=[...PLACES];for(const v of[p.from,mom,dad])if(!places.some(x=>x.en===v))places.push({en:v});
  show(`<h2>My profile</h2><p class="mute">Write in English. It stays on this device.</p><form id="pf">
  <label>Your name<input id="p-name" required maxlength="24" value="${esc(p.name)}"></label>
  ${sel('p-g','Hebrew forms to use for you',[['m','Masculine'],['f','Feminine']],p.g)}
  ${sel('p-from','Where you are from',places,p.from)}
  ${sel('p-mom','Where your mom is from',places,mom)}
  ${sel('p-dad','Where your dad is from',places,dad)}
  ${sel('p-pet','Your pet',PETS,p.pet)}
  ${sel('p-music','Music you like',MUSIC,p.music)}
  <label>Favourite artist or band<input id="p-artist" maxlength="40" value="${esc(p.artist)}"></label>
  ${sel('p-plays','Instrument you play',PLAYS,p.plays)}
  <button class="big">Save profile</button></form>`);
  $('pf').onsubmit=e=>{e.preventDefault();const me={};for(const k of['name','g','from','mom','dad','pet','music','artist','plays'])me[k]=$('p-'+k).value.trim();
    if(!me.name)return $('p-name').focus();D.P().me=me;D.save();then?then():D.home()};
}
function people(){
  if(!D.P().me)return profile(people);
  const F=friends();
  show(`<h2>Who do you want to talk to?</h2><p class="mute">Made-up characters for practice, not real people.</p>${F.map((f,i)=>`<button class="row" data-i="${i}"><b>${esc(f.name)}</b><small>From ${esc(f.from)}. Likes ${esc(f.music)}.</small></button>`).join('')}<button class="big" id="newp">Generate someone new</button>`);
  $('social-body').querySelectorAll('.row').forEach(b=>b.onclick=()=>chat(F[b.dataset.i]));
  $('newp').onclick=()=>{F.shift();F.push(makeFriend(F.map(f=>f.name)));D.save();people()};
}
function chat(f){
  const me=D.P().me;let n=0,score=0;
  show(`<h2>Chat with ${esc(f.name)}</h2><div id="log" aria-live="polite"></div><div id="turn"></div>`);
  const bubble=(l,mine)=>{const b=document.createElement('button');b.className='bub'+(mine?' mine':'');b.innerHTML=txt(l)+`<em>${esc(l.en)}</em>`;b.onclick=()=>say(l);$('log').append(b);return b};
  const ask=()=>{
    const q=QUESTIONS.filter(([k])=>k!=='artist'||me.artist)[n];
    if(!q){D.P().xp+=score;D.save();$('turn').innerHTML=`<h3>Conversation done: +${score} points</h3><button class="big" id="again">Talk to someone else</button>`;$('again').onclick=people;return}
    const [key,build]=q,asked=build(me.g),right=A[key](me);
    bubble(asked);say(asked);
    // Wrong choices are answers to other questions, so only one fits.
    const wrong=shuffle(Object.keys(A).filter(k=>k!==key&&(k!=='artist'||me.artist))).slice(0,2).map(k=>A[k](me));
    const opts=shuffle([right,...wrong]);let missed=false;
    $('turn').innerHTML=`<p class="mute">Your turn. Say: <b>${esc(right.en)}</b></p>`+opts.map((o,i)=>`<button class="row say" data-i="${i}">${txt(o)}</button>`).join('');
    $('turn').querySelectorAll('.row').forEach(b=>b.onclick=()=>{
      const o=opts[b.dataset.i];
      if(o!==right){missed=true;b.classList.add('no');b.disabled=true;return}
      score+=missed?1:2;bubble(right,true);say(right);
      if(key!=='well'&&key!=='bye')bubble(A[key](f));
      n++;ask();$('turn').scrollIntoView({block:'nearest'});
    });
  };
  ask();
}
function board(){
  const P=D.P(),rows=[...friends().map(f=>({name:f.name,points:f.points})),{name:(P.me?.name||'You')+' (you)',points:P.xp,me:true}].sort((a,b)=>b.points-a.points);
  show(`<h2>Leaderboard</h2><p class="mute">You against the made-up characters. Their scores are invented.</p><ol>${rows.map(r=>`<li class="${r.me?'me':''}"><span>${esc(r.name)}</span><b>${r.points}</b></li>`).join('')}</ol>`);
}
$('talk').onclick=people;$('who').onclick=()=>profile();$('rank').onclick=board;$('leave').onclick=D.home;
}
