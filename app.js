import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './config.js';

const $ = id => document.getElementById(id);
const show = id => $(id).classList.remove('hidden');
const hide = id => $(id).classList.add('hidden');
const statNames = ['Taktik','Hücum','Savunma','Disiplin','Liderlik'];
const commanders = [
 // 30 historical commanders. Quotes are original game dialogue, not verified historical quotations.
 ['Büyük İskender','Makedonya','Hızlı hücum ve kanat manevralarıyla tanındı.','⚔️',[98,99,85,94,98],'portraits/alexander.webp','Zafer, cesaretin akılla birleştiği yerde başlar.','historic'],
 ['Cengiz Han','Moğol İmparatorluğu','Hareketli süvari, keşif ve disiplinli birlik kullanımında öne çıktı.','🏹',[99,96,88,98,99],'portraits/genghis.webp','Hız, düşmanın karar vermesine fırsat bırakmaz.','historic'],
 ['Jül Sezar','Roma','Lejyonları yönetme, saha mühendisliği ve hızlı karar alma becerisiyle tanındı.','🦅',[96,92,95,96,97],'portraits/caesar.webp','Kararsızlık, yenilginin en sessiz müttefikidir.','historic'],
 ['Napolyon Bonapart','Fransa','Kolordu düzeni, topçu koordinasyonu ve manevra savaşında ustalaştı.','👑',[99,98,90,95,97],'portraits/napoleon.webp','Savaşın kaderi, doğru anda verilen kararla değişir.','historic'],
 ['Kanuni Sultan Süleyman','Osmanlı','Düzenli ordu, lojistik ve uzun seferlerin yönetimiyle öne çıktı.','☪️',[92,93,96,97,98],'portraits/suleiman.webp','Güç, nizamla birleştiğinde kalıcı olur.','historic'],
 ['Attila','Hun İmparatorluğu','Hareketli süvari ve hızlı baskınlarla savaş yürüttü.','🐎',[91,98,80,91,94],'portraits/attila.webp','Korku hızlı yayılır; irade daha uzun yaşar.','historic'],
 ['Selahaddin Eyyubi','Eyyubiler','Stratejik savunma, kuvvetleri bir arada tutma ve karşı saldırıda etkiliydi.','🛡️',[93,90,94,96,97],'portraits/saladin.webp','Zaferin değeri, adaletle ölçülür.','historic'],
 ['Büyük Friedrich','Prusya','Disiplinli piyade, eğitim ve birlik koordinasyonunu geliştirdi.','⚜️',[95,91,94,99,94],'portraits/frederick.webp','Disiplin, cesareti düzenli bir güce dönüştürür.','historic'],
 ['Timur','Timurlu İmparatorluğu','Karma kuvvetler, aldatma manevraları ve kuşatma yöntemlerini kullandı.','🗡️',[97,97,88,92,95],'portraits/timur.webp','Rakibini tanı; kendi kuvvetini daha iyi tanı.','historic'],
 ['Büyük Kiros','Pers İmparatorluğu','Farklı halk ve birlikleri ortak bir yönetim altında birleştirdi.','🏛️',[91,90,92,93,98],'portraits/cyrus.webp','Bir imparatorluk, farklı sesleri aynı hedefte buluşturur.','historic'],
 ['Kral John','İngiltere','Askerî ve siyasi krizlerle anılan tartışmalı bir hükümdardı.','🥀',[35,30,32,34,38],'portraits/king-john.webp','Taht ağırdır; onu taşımak herkese göre değildir.','historic'],
 ['Romulus Augustulus','Batı Roma','Batı Roma’nın son imparatoruydu; fiilî askerî gücü sınırlıydı.','🏚️',[18,15,20,20,22],'portraits/romulus.webp','Bazen bir unvan, bir ordudan daha ağır gelir.','historic'],
 ['Puyi','Çin','Çin’in son imparatoruydu; imparatorluk unvanı döneminde askerî komuta gücü yoktu.','🎎',[12,10,18,15,20],'portraits/puyi.webp','Taç başta olabilir; irade başka yerde aranır.','historic'],
 ['Hannibal Barca','Kartaca','Alpleri aşan seferi ve Roma’ya karşı geliştirdiği taktiklerle tanındı.','🐘',[98,97,88,94,95],'portraits/hannibal.webp','İmkânsız görünen yol, kararlı orduya yol olur.','historic'],
 ['Scipio Africanus','Roma','Zama’da Hannibal’i yenerek Roma’nın üstünlüğünü sağlamlaştırdı.','🦅',[96,95,92,95,96],'portraits/scipio.webp','Düşmanının gücünü öğren, sonra onu kendi aleyhine çevir.','historic'],
 ['Leonidas','Sparta','Thermopylai savunmasıyla anılan Sparta kralı ve komutandı.','🛡️',[88,93,98,99,94],'portraits/leonidas.webp','Az kişi, doğru yerde durursa büyük bir iz bırakır.','historic'],
 ['Pyrrhos','Epirus','Roma ile savaşlarında kazandığı pahalı zaferlerle hatırlanır.','⚔️',[92,95,83,88,89],'portraits/pyrrhus.webp','Bedeli zaferden büyük olan zafer, zafer değildir.','historic'],
 ['Belisarius','Bizans','Justinianus döneminde Kuzey Afrika ve İtalya seferlerini yönetti.','🏛️',[96,92,96,94,93],'portraits/belisarius.webp','Az kaynakla büyük iş yapmak, komutanın sınavıdır.','historic'],
 ['Halid bin Velid','Raşidun Halifeliği','Hareketli birlikleri ve hızlı manevralarıyla öne çıkan komutandı.','🐎',[97,98,91,96,96],'portraits/khalid.webp','Hareket eden ordu, fırsatı beklemez; onu yaratır.','historic'],
 ['Baybars','Memlük Sultanlığı','Moğol ilerleyişine karşı mücadele etti ve Memlük gücünü pekiştirdi.','🦁',[93,95,94,95,94],'portraits/baybars.webp','Birlikte duran kalkanı, en sert hücum bile zorlar.','historic'],
 ['Fatih Sultan Mehmet','Osmanlı','İstanbul’un fethi ve kuşatma teknolojilerine verdiği önemle tanındı.','🏰',[97,96,95,95,98],'portraits/mehmed-ii.webp','Bir hedefe inanan akıl, yeni yollar bulur.','historic'],
 ['Yavuz Sultan Selim','Osmanlı','Kısa hükümdarlığında doğu seferleriyle Osmanlı topraklarını genişletti.','☪️',[93,96,91,97,94],'portraits/selim-i.webp','Karar gecikirse fırsat da gecikir.','historic'],
 ['Alp Arslan','Büyük Selçuklu','Malazgirt zaferiyle Anadolu tarihinin seyrini etkiledi.','🐺',[94,96,91,95,95],'portraits/alp-arslan.webp','Cesaret, doğru zamanda atılan adımdır.','historic'],
 ['Subutay','Moğol İmparatorluğu','Geniş alanlı seferler ve koordineli harekât planlarıyla tanındı.','🏹',[99,96,92,98,96],'portraits/subutai.webp','Uzak mesafeler, iyi planlanmış bir ordunun önünde küçülür.','historic'],
 ['Oda Nobunaga','Japonya','Japonya’nın siyasi birliğine giden süreçte askerî yenilikler kullandı.','🌸',[94,96,89,92,94],'portraits/oda-nobunaga.webp','Eski düzen yıkılmadan yeni düzen kurulmaz.','historic'],
 ['Tokugawa Ieyasu','Japonya','Sekigahara zaferi sonrası Tokugawa şogunluğunu kurdu.','🏯',[93,89,97,98,98],'portraits/tokugawa.webp','Sabır, acele eden rakibin en büyük düşmanıdır.','historic'],
 ['Yi Sun-sin','Joseon Kore','Deniz savaşlarında savunma ve filo yönetimiyle öne çıktı.','🐢',[98,94,98,99,97],'portraits/yi-sun-sin.webp','Deniz değişir; hazırlıklı olanın iradesi değişmez.','historic'],
 ['Gustav Adolf','İsveç','Otuz Yıl Savaşları döneminde hareketli ve koordineli ordu düzeni geliştirdi.','⚜️',[95,94,91,96,95],'portraits/gustavus-adolphus.webp','Birlikler uyum içindeyse güç katlanır.','historic'],
 ['Wellington Dükü','Britanya','Yarımada Savaşı ve Waterloo’da savunma düzeniyle tanındı.','🎖️',[94,90,98,97,94],'portraits/wellington.webp','Sağlam mevzi, doğru anı beklemeyi bilen komutan ister.','historic'],
 ['Ulysses S. Grant','ABD','Amerikan İç Savaşı’nda koordineli ve ısrarlı harekâtları yönetti.','🦅',[92,94,91,96,95],'portraits/grant.webp','Kararlılık, uzun savaşların görünmeyen cephesidir.','historic'],
 // Seven intentionally weak fictional bot commanders.
 ['Kont Pasgeç','Bot Hanedanı','Savaş başlamadan önce geri çekilme planı hazırladığı söylenir.','🫣',[22,18,24,20,25],'','Kılıcım keskin… ama bugün evde unuttum.','bot'],
 ['Dük Çaylak','Bot Hanedanı','Haritayı ters tutmasıyla meşhurdur.','🗺️',[18,22,20,19,17],'','Önce hangi tarafın bizim tarafımız olduğunu bulalım.','bot'],
 ['Baron Korkak','Bot Hanedanı','En başarılı taktiği, tehlikeden uzak durmaktır.','🏳️',[15,12,28,18,20],'','Cesaret önemli… uzaktan bakınca daha da önemli.','bot'],
 ['Lord Boş Kılıç','Bot Hanedanı','Silahlarını parlatır, talim yapmayı sürekli erteler.','🗡️',[24,20,17,23,19],'','Kılıcım ışıldıyor; umarım düşman gözleri kamaşır.','bot'],
 ['General Panik','Bot Hanedanı','Beklenmedik bir ses duyduğunda bütün düzeni bozar.','😵',[20,25,16,12,18],'','Sakin olun! Herkes sakin olsun! Ben sakin değilim!','bot'],
 ['Prens Mızmız','Bot Hanedanı','Her savaştan önce şartların eşit olmadığını iddia eder.','👑',[17,19,21,15,22],'','Bu zırh çok ağır, savaş biraz ertelense?','bot'],
 ['Şövalye Uykucu','Bot Hanedanı','Nöbet sırasında uyuyakalmasıyla ün salmıştır.','😴',[12,16,18,14,17],'','Beni uyandırın… zafer kazanılırsa haber verin.','bot']
];

let sb = null, room = null, token = null, playerIndex = null, channel = null, poll = null;
let busy = false, audioCtx = null, musicTimer = null, musicOn = false, battlePlayback = false;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function connect(){
 if(!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY || SUPABASE_URL.includes('PROJE-REF') || SUPABASE_PUBLISHABLE_KEY.includes('BURAYA_')) throw new Error('config.js dosyasına Supabase Project URL ve publishable key girilmemiş.');
 sb = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {auth:{persistSession:false}});
}
function saveIdentity(){localStorage.setItem('ts_room',room);localStorage.setItem('ts_token',token);localStorage.setItem('ts_player',String(playerIndex));}
function loadIdentity(){room=localStorage.getItem('ts_room');token=localStorage.getItem('ts_token');playerIndex=Number(localStorage.getItem('ts_player'));}
async function rpc(name,args){const {data,error}=await sb.rpc(name,args);if(error)throw error;return data;}
function setupMessage(t){$('setupMsg').textContent=t;}
async function createRoom(){try{connect();const name=$('name').value.trim()||'Oyuncu 1';const data=await rpc('ts_create_room',{p_name:name,p_deck:shuffle(commanders)});room=data.room_code;token=data.player_token;playerIndex=0;saveIdentity();await enterRoom(data.state);subscribe();}catch(e){setupMessage(e.message);}}
async function joinRoom(){try{connect();const name=$('name').value.trim()||'Oyuncu 2';const code=$('code').value.trim().toUpperCase();const data=await rpc('ts_join_room',{p_room_code:code,p_name:name});room=data.room_code;token=data.player_token;playerIndex=1;saveIdentity();await enterRoom(data.state);subscribe();}catch(e){setupMessage(e.message);}}
async function enterRoom(state){hide('setup');show('waiting');$('roomCode').textContent=room;$('auctionCode').textContent=room;await render(state);}
function subscribe(){if(channel)sb.removeChannel(channel);channel=sb.channel('ts-'+room).on('broadcast',{event:'changed'},()=>refresh()).subscribe();if(poll)clearInterval(poll);poll=setInterval(refresh,2200);}
async function refresh(){if(!room||!token||busy||battlePlayback)return;try{const state=await rpc('ts_get_room',{p_room_code:room,p_player_token:token});await render(state);}catch(e){$('actionMsg').textContent=e.message;}}
async function action(kind){if(busy)return;busy=true;try{const state=await rpc('ts_game_action',{p_room_code:room,p_player_token:token,p_action:kind});await sb.channel('ts-'+room).send({type:'broadcast',event:'changed',payload:{}});await render(state);}catch(e){$('actionMsg').textContent=e.message;}finally{busy=false;}}
function budgetColor(value){const t=Math.max(0,Math.min(1,value/20));const a=[239,68,68],b=[34,197,94];return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;}
async function render(s){
 if(!s)return;
 if(s.phase==='waiting'){show('waiting');hide('auction');hide('battle');$('waitingText').textContent=s.players.length===1?'Arkadaşının katılması bekleniyor.':'İki oyuncu hazır.';return;}
 hide('waiting');
 if(s.phase==='auction'){
  show('auction');hide('battle');$('phase').textContent='AÇIK ARTIRMA';const p=s.players;
  $('players').innerHTML=p.map((x,i)=>`<div class="player ${s.turn===i?'active':''}"><div class="muted tiny">OYUNCU ${i+1}</div><b class="gold">${esc(x.name)}</b><div class="money" style="color:${budgetColor(x.budget)}">${x.budget}<small> altın</small></div><div class="budget-track"><span style="width:${x.budget/20*100}%;background:${budgetColor(x.budget)}"></span></div><div class="muted tiny">${x.roster.length}/5 komutan</div></div>`).join('');
  const c=s.deck[s.index];if(!c){$('charName').textContent='Açık artırma tamamlandı';return;}
  $('remaining').textContent=(s.deck.length-s.index)+' karakter kaldı';$('portrait').innerHTML=`<img src="${esc(c[5]||'')}" alt="${esc(c[0])}" onerror="this.remove();this.parentElement.textContent='${esc(c[3])}'">`;$('charName').textContent=c[0];$('charOrigin').textContent=c[1];$('charBio').textContent=c[2];$('commanderQuote').textContent='“'+(c[6]||'')+'”';$('commanderType').textContent=c[7]==='bot'?'BOT KOMUTANI':'TARİHÎ KOMUTAN';$('speakQuote').onclick=()=>speakCommander(c);$('charStats').innerHTML=c[4].map((v,i)=>`<div class="stat">${statNames[i]}<b>${v}</b></div>`).join('');$('bid').textContent=s.bid||'İlk teklif bekleniyor';$('leader').textContent=s.leader===null?'Henüz yok':s.players[s.leader].name;$('turn').textContent=s.players[s.turn]?.name||'Bekleniyor';
  const myTurn=s.turn===playerIndex,hasLeader=s.leader!==null;$('turnHint').textContent=!myTurn?'Rakibinin hamlesi bekleniyor.':hasLeader&&s.leader!==playerIndex?'Teklifi artır veya komutanı rakibine bırak.':hasLeader?'Rakibin teklifine cevap vermesi bekleniyor.':skipUsed?'Teklif vermelisin; tek pas hakkını kullandın.':'Teklif ver veya maçtaki tek pas hakkını kullan.';
  const reserve=4-p[playerIndex].roster.length;$('raise').disabled=!myTurn||p[playerIndex].roster.length>=5||p[playerIndex].budget<s.bid+1+reserve;$('yield').disabled=!myTurn||!hasLeader||s.leader===playerIndex;$('yield').textContent='RAKİBE BIRAK';const skipUsed=(s.skip_used||[false,false])[playerIndex];$('skipOnce').disabled=!myTurn||hasLeader||skipUsed;$('skipOnce').textContent=skipUsed?'TEK PAS HAKKI KULLANILDI':'TEK PAS HAKKI (1)';$('skipStatus').textContent=(s.skip_used||[false,false]).map((v,i)=>s.players[i].name+': '+(v?'kullanıldı':'duruyor')).join(' • ');$('rosters').innerHTML=p.map(x=>`<div><b class="gold">${esc(x.name)}</b><div class="muted roster-list">${x.roster.map(c=>'♛ '+esc(c[0])).join('<br>')||'Henüz komutan yok'}</div></div>`).join('');const h=s.history||[];$('auctionHistory').innerHTML=h.length?h.slice(-6).reverse().map(x=>x.action==='skipped'?`<div class="history-row">↷ <b>${esc(x.name)}</b> · ${esc(x.buyer)} komutanı boşa düşürdü</div>`:`<div class="history-row">♛ <b>${esc(x.name)}</b> · ${esc(x.buyer)} · <span class="gold">${Number(x.price)} altın</span></div>`).join(''):'Henüz satış yapılmadı.';$('actionMsg').textContent='';
 }else if(s.phase==='battle'){
  show('battle');hide('auction');$('battleTeams').innerHTML=s.players.map(x=>`<div class="player"><b class="gold">${esc(x.name)}</b><div class="muted roster-list">${x.roster.map(c=>'♛ '+esc(c[0])).join('<br>')}</div><b class="troop-count">50.000 asker</b></div>`).join('');
  if(s.battle_result){$('fight').disabled=true;$('fight').textContent='SAVAŞ TAMAMLANDI';await playBattlePresentation(s.battle_result,s.players);}
  else{$('fight').disabled=false;$('fight').textContent='⚔ SAVAŞI BAŞLAT';hide('result');$('battleStage').textContent='Ordular savaş emrini bekliyor...';}
 }
}
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms));}
async function playBattlePresentation(r,players){
 const key='ts_battle_seen_'+room+'_'+String(r.scores.join('-'));
 if(localStorage.getItem(key)){showFinalResult(r,players);return;}
 if(battlePlayback)return;battlePlayback=true;hide('result');$('fight').disabled=true;$('fight').textContent='SAVAŞ DEVAM EDİYOR';
 const stages=[
  ['SAVAŞ BORULARI ÇALIYOR','İki ordu ufukta belirdi. Sancaklar yükseliyor, saflar sıklaşıyor.'],
  ['KEŞİF KOLLARI TEMAS KURDU','Öncü birlikler düşman hattını buldu. Her iki komutan da ilk emrini verdi.'],
  ['OKÇU HATLARI ATEŞ AÇTI','Ok yağmuru ovayı kapladı. Kalkanlar yükseldi, saflar ilerlemeyi sürdürdü.'],
  ['PİYADELER ÇARPIŞTI','Merkez hatlar birbirine girdi. Kalkan duvarları ve mızrak safları karşı karşıya.'],
  ['SÜVARİ HÜCUMU!','Kanatlardaki atlı birlikler hızla saldırdı. Meydanın tozu göğe yükseliyor!'],
  ['SON HAMLE','Yedek kuvvetler meydana girdi. Komutanların son taktiği savaşın kaderini belirliyor.']
 ];
 const field=$('battlefield');$('logs').innerHTML='';
 for(let i=0;i<stages.length;i++){
  $('battleStage').textContent=stages[i][0]+' · '+stages[i][1];field.dataset.phase=String(i);field.classList.remove('animate','battle-flash');void field.offsetWidth;field.classList.add('animate','battle-flash');playBattleDrum(i);
  const el=document.createElement('div');el.className='log reveal';el.innerHTML=`<b class="gold">${i+1}. ${esc(stages[i][0])}</b><div class="muted">${esc(stages[i][1])}</div>`;$('logs').appendChild(el);await delay(1900);
 }
 $('battleStage').textContent='SAVAŞ SONA ERDİ. SONUÇ HESAPLANIYOR...';await delay(1500);
 (r.logs||[]).forEach((x,i)=>{const el=document.createElement('div');el.className='log reveal';el.innerHTML=`<b class="gold">RAPOR ${i+1}: ${esc(x.title)}</b><div class="muted">${esc(x.text)}</div><div>${esc(x.outcome)}</div>`;$('logs').appendChild(el);});
 localStorage.setItem(key,'1');showFinalResult(r,players);battlePlayback=false;
}
function showFinalResult(r,players){
 show('result');$('battleStage').textContent='SAVAŞ TAMAMLANDI';$('winner').textContent=players[r.winner].name+' kazandı!';$('winnerSub').textContent='Savaş puanı: '+Number(r.scores[r.winner]).toFixed(1)+' • Rakip: '+Number(r.scores[1-r.winner]).toFixed(1);
 $('survivors').innerHTML=players.map((p,i)=>`<div class="survivor-row"><div class="row"><b>${esc(p.name)}</b><span>${Number(r.remaining[i]).toLocaleString('tr-TR')} asker</span></div><div class="bar"><div class="fill" style="width:${r.remaining[i]/500}%"></div></div><small class="muted">Kayıp: ${Number(r.losses[i]).toLocaleString('tr-TR')}</small></div>`).join('');
 $('scores').innerHTML=players.map((p,i)=>`<div class="score-row"><div class="row"><b>${esc(p.name)}</b><b class="gold">${Number(r.scores[i]).toFixed(1)}/100</b></div><div class="bar"><div class="fill" style="width:${r.scores[i]}%"></div></div><small class="muted">${p.roster.map(c=>esc(c[0])).join(' • ')}</small></div>`).join('');
}
async function fight(){if(busy)return;busy=true;try{connect();const r=await rpc('ts_resolve_battle',{p_room_code:room,p_player_token:token});await sb.channel('ts-'+room).send({type:'broadcast',event:'changed',payload:{}});const s=await rpc('ts_get_room',{p_room_code:room,p_player_token:token});await render(s);}catch(e){$('battleStage').textContent=e.message;}finally{busy=false;}}
async function restartGame(){if(busy)return;const ok=confirm('Aynı odada yeni oyun başlatılsın mı? İki oyuncunun altını ve komutan kadrosu sıfırlanacak.');if(!ok)return;busy=true;try{const state=await rpc('ts_restart_room',{p_room_code:room,p_player_token:token,p_deck:shuffle(commanders)});localStorage.removeItem('ts_battle_seen_'+room);await sb.channel('ts-'+room).send({type:'broadcast',event:'changed',payload:{}});$('logs').innerHTML='';hide('result');await render(state);subscribe();}catch(e){$('battleStage').textContent=e.message;}finally{busy=false;}}
function returnToLobby(){if(!confirm('Lobiye dönersen mevcut oda bu ekranda bırakılır. Yeni oda oluşturabilir veya başka oda koduyla katılabilirsin.'))return;if(channel&&sb)sb.removeChannel(channel);if(poll)clearInterval(poll);localStorage.removeItem('ts_room');localStorage.removeItem('ts_token');localStorage.removeItem('ts_player');room=null;token=null;playerIndex=null;hide('battle');hide('auction');hide('waiting');show('setup');$('name').value='';$('code').value='';setupMessage('Yeni bir oda oluşturabilir veya arkadaşının oda koduyla katılabilirsin.');}

// Browser-native Turkish narration. These are theatrical game voices, not historical voice clones.
function speakCommander(c){
 if(!('speechSynthesis' in window)){ $('actionMsg').textContent='Bu tarayıcı sesli okumayı desteklemiyor.'; return; }
 window.speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(c[6]||'');u.lang='tr-TR';
 const voices=window.speechSynthesis.getVoices();const tr=voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith('tr'));
 if(tr)u.voice=tr;
 const profiles={historic:[.88,.92],bot:[1.12,1.08]};const profile=profiles[c[7]]||[.92,.95];
 u.rate=profile[0];u.pitch=c[7]==='bot'?1.18:(c[4][4]>=96?.78:.92);u.volume=1;window.speechSynthesis.speak(u);
}
// Original synthesized battle score: no external music file or copyrighted recording.
function tone(freq,duration,volume,type='sawtooth',when=0){if(!audioCtx)return;const t=audioCtx.currentTime+when;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain(),filter=audioCtx.createBiquadFilter();osc.type=type;osc.frequency.setValueAtTime(freq,t);filter.type='lowpass';filter.frequency.value=type==='sawtooth'?650:1200;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.04);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);osc.connect(filter);filter.connect(gain);gain.connect(audioCtx.destination);osc.start(t);osc.stop(t+duration+.03);}
function drum(when=0,volume=.12){if(!audioCtx)return;const t=audioCtx.currentTime+when;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type='sine';osc.frequency.setValueAtTime(100,t);osc.frequency.exponentialRampToValueAtTime(42,t+.22);gain.gain.setValueAtTime(volume,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.28);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(t);osc.stop(t+.3);}
function battleMusicLoop(){if(!musicOn||!audioCtx)return;const chords=[[110,138.59,164.81],[98,123.47,146.83],[130.81,164.81,196],[87.31,110,130.81]];chords.forEach((ch,bar)=>{const t=bar*1.35;ch.forEach((n,j)=>tone(n,1.18,.022,'sawtooth',t+j*.035));tone(ch[0]/2,1.25,.055,'triangle',t);drum(t,.16);drum(t+.66,.105);tone(ch[2]*2,.32,.012,'triangle',t+.82);});}
function playBattleDrum(stage){if(!audioCtx)return;drum(0,.18+stage*.02);drum(.34,.10);tone([110,130.81,146.83,98,164.81,196][stage],.85,.035,'sawtooth',.12);if(stage===4||stage===5){tone(220,.55,.02,'triangle',.3);tone(164.81,.8,.025,'sawtooth',.48);}}
async function toggleMusic(){try{if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')await audioCtx.resume();musicOn=!musicOn;if(musicOn){$('music').textContent='♫ SAVAŞ MÜZİĞİ AÇIK';battleMusicLoop();musicTimer=setInterval(battleMusicLoop,5400);}else{clearInterval(musicTimer);$('music').textContent='♫ SAVAŞ MÜZİĞİNİ AÇ';}}catch(e){$('music').textContent='SES AÇILAMADI';}}

$('create').onclick=createRoom;$('join').onclick=joinRoom;$('raise').onclick=()=>action('bid');$('yield').onclick=()=>action('yield');$('skipOnce').onclick=()=>action('skip_once');$('fight').onclick=fight;$('music').onclick=toggleMusic;$('copy').onclick=()=>navigator.clipboard.writeText(room).then(()=>$('copy').textContent='KOD KOPYALANDI');$('restart').onclick=restartGame;$('lobby').onclick=returnToLobby;
(async()=>{try{connect();loadIdentity();if(room&&token){const s=await rpc('ts_get_room',{p_room_code:room,p_player_token:token});await enterRoom(s);subscribe();}}catch(e){localStorage.removeItem('ts_room');localStorage.removeItem('ts_token');show('setup');setupMessage(e.message);}})();
