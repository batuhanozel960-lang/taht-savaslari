import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

const $ = (id) => document.getElementById(id);
const show = (id) => $(id).classList.remove("hidden");
const hide = (id) => $(id).classList.add("hidden");

const COMMANDERS = [
  ["Büyük İskender","Makedonya","Hızlı hücum ve kanat manevralarıyla tanındı.","⚔️",[98,99,85,94,98],"","Zafer, cesaretin akılla birleştiği yerde başlar.","historic"],
  ["Cengiz Han","Moğol İmparatorluğu","Hareketli süvari ve disiplinli birlikleriyle geniş seferler yaptı.","🏹",[99,96,88,98,99],"","Hız, düşmanın karar vermesine fırsat bırakmaz.","historic"],
  ["Jül Sezar","Roma","Lejyonları yönetme ve hızlı karar alma becerisiyle öne çıktı.","🦅",[96,92,95,96,97],"","Kararsızlık, yenilginin en sessiz müttefikidir.","historic"],
  ["Napolyon Bonapart","Fransa","Kolordu düzeni, topçu koordinasyonu ve manevra savaşında ustaydı.","👑",[99,98,90,95,97],"","Savaşın kaderi doğru anda verilen kararla değişir.","historic"],
  ["Kanuni Sultan Süleyman","Osmanlı","Düzenli ordu, lojistik ve uzun seferlerin yönetimiyle öne çıktı.","☪️",[92,93,96,97,98],"","Güç, nizamla birleştiğinde kalıcı olur.","historic"],
  ["Attila","Hun İmparatorluğu","Hareketli süvari ve hızlı baskınlarla savaş yürüttü.","🐎",[91,98,80,91,94],"","Korku hızlı yayılır; irade daha uzun yaşar.","historic"],
  ["Selahaddin Eyyubi","Eyyubiler","Stratejik savunma ve kuvvetleri bir arada tutma becerisiyle tanındı.","🛡️",[93,90,94,96,97],"","Zaferin değeri adaletle ölçülür.","historic"],
  ["Büyük Friedrich","Prusya","Disiplinli piyade, eğitim ve birlik koordinasyonunu geliştirdi.","⚜️",[95,91,94,99,94],"","Disiplin, cesareti düzenli bir güce dönüştürür.","historic"],
  ["Timur","Timurlu İmparatorluğu","Karma kuvvetler, aldatma manevraları ve kuşatma yöntemlerini kullandı.","🗡️",[97,97,88,92,95],"","Rakibini tanı; kendi kuvvetini daha iyi tanı.","historic"],
  ["Büyük Kiros","Pers İmparatorluğu","Farklı halk ve birlikleri ortak bir yönetim altında birleştirdi.","🏛️",[91,90,92,93,98],"","Bir imparatorluk farklı sesleri aynı hedefte buluşturur.","historic"],
  ["Kral John","İngiltere","Askerî ve siyasi krizlerle anılan tartışmalı hükümdardı.","🥀",[35,30,32,34,38],"","Taht ağırdır; onu taşımak herkese göre değildir.","historic"],
  ["Romulus Augustulus","Batı Roma","Batı Roma'nın son imparatoruydu; fiilî askerî gücü sınırlıydı.","🏚️",[18,15,20,20,22],"","Bazen bir unvan bir ordudan daha ağır gelir.","historic"],
  ["Puyi","Çin","Çin'in son imparatoruydu; askerî komuta gücü yoktu.","🎎",[12,10,18,15,20],"","Taç başta olabilir; irade başka yerde aranır.","historic"],
  ["Hannibal Barca","Kartaca","Alpleri aşan seferi ve Roma'ya karşı taktikleriyle tanındı.","🐘",[98,97,88,94,95],"","İmkânsız görünen yol, kararlı orduya yol olur.","historic"],
  ["Scipio Africanus","Roma","Zama'da Hannibal'i yenerek Roma'nın üstünlüğünü sağlamlaştırdı.","🦅",[96,95,92,95,96],"","Düşmanının gücünü öğren, sonra onu kendi aleyhine çevir.","historic"],
  ["Leonidas","Sparta","Thermopylai savunmasıyla anılan Sparta kralıydı.","🛡️",[88,93,98,99,94],"","Az kişi doğru yerde durursa büyük iz bırakır.","historic"],
  ["Pyrrhos","Epirus","Roma ile savaşlarında kazandığı pahalı zaferlerle hatırlanır.","⚔️",[92,95,83,88,89],"","Bedeli zaferden büyük olan zafer, zafer değildir.","historic"],
  ["Belisarius","Bizans","Justinianus döneminde Kuzey Afrika ve İtalya seferlerini yönetti.","🏛️",[96,92,96,94,93],"","Az kaynakla büyük iş yapmak komutanın sınavıdır.","historic"],
  ["Halid bin Velid","Raşidun Halifeliği","Hareketli birlikleri ve hızlı manevralarıyla öne çıkan komutandı.","🐎",[97,98,91,96,96],"","Hareket eden ordu fırsatı beklemez; onu yaratır.","historic"],
  ["Baybars","Memlük Sultanlığı","Moğol ilerleyişine karşı mücadele etti ve Memlük gücünü pekiştirdi.","🦁",[93,95,94,95,94],"","Birlikte duran kalkanı en sert hücum bile zorlar.","historic"],
  ["Fatih Sultan Mehmet","Osmanlı","İstanbul'un fethi ve kuşatma teknolojilerine verdiği önemle tanındı.","🏰",[97,96,95,95,98],"","Bir hedefe inanan akıl yeni yollar bulur.","historic"],
  ["Yavuz Sultan Selim","Osmanlı","Doğu seferleriyle Osmanlı topraklarını genişletti.","☪️",[93,96,91,97,94],"","Karar gecikirse fırsat da gecikir.","historic"],
  ["Alp Arslan","Büyük Selçuklu","Malazgirt zaferiyle Anadolu tarihinin seyrini etkiledi.","🐺",[94,96,91,95,95],"","Cesaret doğru zamanda atılan adımdır.","historic"],
  ["Subutay","Moğol İmparatorluğu","Geniş alanlı seferler ve koordineli harekât planlarıyla tanındı.","🏹",[99,96,92,98,96],"","Uzak mesafeler iyi planlanmış ordunun önünde küçülür.","historic"],
  ["Oda Nobunaga","Japonya","Japonya'nın siyasi birliğine giden süreçte askerî yenilikler kullandı.","🌸",[94,96,89,92,94],"","Eski düzen yıkılmadan yeni düzen kurulmaz.","historic"],
  ["Tokugawa Ieyasu","Japonya","Sekigahara zaferi sonrası Tokugawa şogunluğunu kurdu.","🏯",[93,89,97,98,98],"","Sabır acele eden rakibin en büyük düşmanıdır.","historic"],
  ["Yi Sun-sin","Joseon Kore","Deniz savaşlarında savunma ve filo yönetimiyle öne çıktı.","🐢",[98,94,98,99,97],"","Deniz değişir; hazırlıklı olanın iradesi değişmez.","historic"],
  ["Gustav Adolf","İsveç","Otuz Yıl Savaşları döneminde hareketli ve koordineli ordu düzeni geliştirdi.","⚜️",[95,94,91,96,95],"","Birlikler uyum içindeyse güç katlanır.","historic"],
  ["Wellington Dükü","Britanya","Yarımada Savaşı ve Waterloo'da savunma düzeniyle tanındı.","🎖️",[94,90,98,97,94],"","Sağlam mevzi doğru anı beklemeyi bilen komutan ister.","historic"],
  ["Ulysses S. Grant","ABD","Amerikan İç Savaşı'nda koordineli ve ısrarlı harekâtlar yönetti.","🦅",[92,94,91,96,95],"","Kararlılık uzun savaşların görünmeyen cephesidir.","historic"],
  ["Kont Pasgeç","Bot Hanedanı","Savaş başlamadan önce geri çekilme planı hazırladığı söylenir.","🫣",[22,18,24,20,25],"","Kılıcım keskin… ama bugün evde unuttum.","bot"],
  ["Dük Çaylak","Bot Hanedanı","Haritayı ters tutmasıyla meşhurdur.","🗺️",[18,22,20,19,17],"","Önce hangi tarafın bizim tarafımız olduğunu bulalım.","bot"],
  ["Baron Korkak","Bot Hanedanı","En başarılı taktiği tehlikeden uzak durmaktır.","🏳️",[15,12,28,18,20],"","Cesaret önemli… uzaktan bakınca daha da önemli.","bot"],
  ["Lord Boş Kılıç","Bot Hanedanı","Silahlarını parlatır, talim yapmayı sürekli erteler.","🗡️",[24,20,17,23,19],"","Kılıcım ışıldıyor; umarım düşman gözleri kamaşır.","bot"],
  ["General Panik","Bot Hanedanı","Beklenmedik bir ses duyduğunda bütün düzeni bozar.","😵",[20,25,16,12,18],"","Sakin olun! Herkes sakin olsun! Ben sakin değilim!","bot"],
  ["Prens Mızmız","Bot Hanedanı","Her savaştan önce şartların eşit olmadığını iddia eder.","👑",[17,19,21,15,22],"","Bu zırh çok ağır, savaş biraz ertelense?","bot"],
  ["Şövalye Uykucu","Bot Hanedanı","Nöbet sırasında uyuyakalmasıyla ün salmıştır.","😴",[12,16,18,14,17],"","Beni uyandırın… zafer kazanılırsa haber verin.","bot"]
];

const STAT_NAMES = ["Taktik","Hücum","Savunma","Disiplin","Liderlik"];
let supabase;
let roomCode = null;
let playerToken = null;
let playerIndex = null;
let roomChannel = null;
let pollTimer = null;
let busy = false;
let toastTimer = null;
let audioContext = null;
let musicEnabled = false;
let musicTimer = null;
let battleAnimating = false;

function connectSupabase() {
  if (supabase) return supabase;
  if (!SUPABASE_URL || SUPABASE_URL.includes("PROJECT_REF") ||
      !SUPABASE_PUBLISHABLE_KEY || SUPABASE_PUBLISHABLE_KEY.includes("YOUR_PUBLISHABLE_KEY")) {
    throw new Error("Önce config.js dosyasına Supabase URL ve publishable key bilgilerini gir.");
  }
  supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
  return supabase;
}

function notify(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function setMessage(id, message) {
  $(id).textContent = message || "";
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function saveSession() {
  localStorage.setItem("ts_room", roomCode);
  localStorage.setItem("ts_token", playerToken);
  localStorage.setItem("ts_player_index", String(playerIndex));
}

function clearSession() {
  localStorage.removeItem("ts_room");
  localStorage.removeItem("ts_token");
  localStorage.removeItem("ts_player_index");
  roomCode = null;
  playerToken = null;
  playerIndex = null;
}

async function rpc(functionName, args) {
  connectSupabase();
  const { data, error } = await supabase.rpc(functionName, args);
  if (error) throw error;
  return data;
}

function setConnection(text, online = true) {
  $("connectionLabel").textContent = text;
  $("connectionLabel").style.color = online ? "#8fc79a" : "#d38c76";
}

async function createRoom() {
  if (busy) return;
  busy = true;
  setMessage("createMessage", "Oda oluşturuluyor...");
  try {
    const name = $("playerName").value.trim() || "Oyuncu 1";
    const data = await rpc("ts_create_room", { p_name: name, p_deck: shuffle(COMMANDERS) });
    if (!data || !data.room_code || !data.player_token) throw new Error("Oda oluşturma yanıtı alınamadı.");
    roomCode = data.room_code;
    playerToken = data.player_token;
    playerIndex = 0;
    saveSession();
    await enterRoom(data.state);
    subscribeToRoom();
  } catch (error) {
    setMessage("createMessage", error.message);
  } finally {
    busy = false;
  }
}

async function joinRoom() {
  if (busy) return;
  busy = true;
  setMessage("joinMessage", "Odaya bağlanılıyor...");
  try {
    const name = $("playerName").value.trim() || "Oyuncu 2";
    const code = $("roomCodeInput").value.trim().toUpperCase();
    if (!code) throw new Error("Oda kodunu yazmalısın.");
    const data = await rpc("ts_join_room", { p_room_code: code, p_name: name });
    if (!data || !data.room_code || !data.player_token) throw new Error("Odaya katılım yanıtı alınamadı.");
    roomCode = data.room_code;
    playerToken = data.player_token;
    playerIndex = 1;
    saveSession();
    await enterRoom(data.state);
    subscribeToRoom();
  } catch (error) {
    setMessage("joinMessage", error.message);
  } finally {
    busy = false;
  }
}

async function enterRoom(state) {
  hide("setupScreen");
  show("waitingScreen");
  $("roomCodeDisplay").textContent = roomCode;
  $("auctionRoomCode").textContent = roomCode;
  $("battleRoomCode").textContent = roomCode;
  setConnection("Odaya bağlandı");
  await renderState(state);
}

function subscribeToRoom() {
  if (!roomCode) return;
  if (roomChannel) supabase.removeChannel(roomChannel);
  roomChannel = supabase.channel("taht-savaslari-" + roomCode)
    .on("broadcast", { event: "room_changed" }, () => refreshState())
    .subscribe((status) => {
      if (status === "SUBSCRIBED") setConnection("Canlı bağlantı aktif");
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") setConnection("Yeniden bağlanıyor", false);
    });
  clearInterval(pollTimer);
  pollTimer = setInterval(refreshState, 2500);
}

async function broadcastChange() {
  if (!roomChannel) return;
  await roomChannel.send({ type: "broadcast", event: "room_changed", payload: { at: Date.now() } });
}

async function refreshState() {
  if (!roomCode || !playerToken || busy || battleAnimating) return;
  try {
    const state = await rpc("ts_get_room", { p_room_code: roomCode, p_player_token: playerToken });
    await renderState(state);
  } catch (error) {
    console.error(error);
    setConnection("Bağlantı sorunu", false);
  }
}

async function performAction(actionName) {
  if (busy) return;
  busy = true;
  setMessage("auctionMessage", "İşlem gönderiliyor...");
  try {
    const state = await rpc("ts_game_action", {
      p_room_code: roomCode,
      p_player_token: playerToken,
      p_action: actionName
    });
    await broadcastChange();
    await renderState(state);
    setMessage("auctionMessage", "");
  } catch (error) {
    setMessage("auctionMessage", error.message);
  } finally {
    busy = false;
  }
}

function renderPlayerBoard(players, turn) {
  $("playerBoard").innerHTML = players.map((player, index) => {
    const budget = Number(player.budget || 0);
    return `
      <div class="player-card ${turn === index ? "active" : ""}">
        <div><div class="player-name">${escapeHtml(player.name)}</div>
        <div class="player-sub">${(player.roster || []).length}/5 komutan</div></div>
        <div class="player-gold">${budget}<small style="font:10px Inter;color:#988d78"> ALTIN</small></div>
        <div class="gold-track"><span style="width:${Math.max(0, Math.min(100, budget * 5))}%"></span></div>
      </div>`;
  }).join("");
}

function renderRosters(players) {
  $("rosterBoard").innerHTML = players.map((player) => `
    <div><div class="roster-title">${escapeHtml(player.name)}</div>
      <div class="roster-items">${(player.roster || []).length
        ? player.roster.map((commander) => "♛ " + escapeHtml(commander[0])).join("<br>")
        : "Henüz komutan alınmadı."}</div>
    </div>`).join("");
}

function renderHistory(history) {
  const rows = (history || []).slice(-7).reverse();
  $("auctionHistory").innerHTML = rows.length ? rows.map((item) => `
    <div class="history-row"><b>${escapeHtml(item.name)}</b>
      <span>${escapeHtml(item.buyer)} <strong>${Number(item.price || 0)} altın</strong></span>
    </div>`).join("") : "Henüz satış yapılmadı.";
}

function renderAuction(state) {
  show("auctionScreen");
  hide("waitingScreen");
  hide("battleScreen");
  renderPlayerBoard(state.players, state.turn);
  renderRosters(state.players);
  renderHistory(state.history);

  const commander = state.deck?.[state.index];
  $("remainingCount").textContent = `${Math.max(0, (state.deck?.length || 0) - state.index)} karakter kaldı`;
  if (!commander) return;

  const portrait = $("commanderPortrait");
  portrait.replaceChildren();
  if (commander[5]) {
    const image = document.createElement("img");
    image.src = commander[5];
    image.alt = commander[0];
    image.onerror = () => { portrait.textContent = commander[3]; };
    portrait.appendChild(image);
  } else {
    portrait.textContent = commander[3];
  }

  $("commanderCategory").textContent = commander[7] === "bot" ? "BOT KOMUTANI" : "TARİHÎ KOMUTAN";
  $("commanderName").textContent = commander[0];
  $("commanderOrigin").textContent = commander[1];
  $("commanderBio").textContent = commander[2];
  $("commanderQuote").textContent = "“" + (commander[6] || "") + "”";
  $("speakQuoteButton").onclick = () => speakText(commander[6] || "");
  $("commanderStats").innerHTML = commander[4].map((value, index) =>
    '<div class="stat">' + STAT_NAMES[index] + "<b>" + value + "</b></div>"
  ).join("");

  const me = state.players[playerIndex];
  if (!me) throw new Error("Oyuncu bilgisi bulunamadı.");
  const myTurn = state.turn === playerIndex;
  const leaderExists = state.leader !== null && state.leader !== undefined;
  const skipUsed = Boolean((state.skip_used || [false, false])[playerIndex]);
  const reserve = Math.max(0, 4 - (me.roster || []).length);
  const currentBid = Number(state.bid || 0);

  $("currentBid").innerHTML = currentBid + ' <small>ALTIN</small>';
  $("bidLeader").textContent = leaderExists ? state.players[state.leader].name : "Henüz yok";
  $("turnName").textContent = state.players[state.turn]?.name || "Bekleniyor";
  $("turnNotice").textContent = myTurn ? "SIRA SENDE" : "Rakibin hamlesi bekleniyor";
  $("bidButton").disabled = !myTurn || me.roster.length >= 5 || me.budget < currentBid + 1 + reserve;
  $("yieldButton").disabled = !myTurn || !leaderExists || state.leader === playerIndex;
  $("skipButton").disabled = !myTurn || leaderExists || skipUsed;
  $("skipButton").textContent = skipUsed ? "PAS HAKKI KULLANILDI" : "TEK PAS HAKKINI KULLAN";
}

async function renderState(state) {
  if (!state) return;
  if (state.phase === "waiting") {
    show("waitingScreen");
    hide("auctionScreen");
    hide("battleScreen");
    $("waitingStatus").textContent = state.players.length < 2
      ? "İkinci oyuncu bekleniyor..."
      : "Oyuncular hazır. Açık artırma başlıyor...";
    return;
  }
  if (state.phase === "auction") {
    renderAuction(state);
    return;
  }
  if (state.phase === "battle") {
    show("battleScreen");
    hide("waitingScreen");
    hide("auctionScreen");
    renderBattleTeams(state.players);
    if (state.battle_result) {
      $("startBattleButton").disabled = true;
      $("startBattleButton").textContent = "SAVAŞ TAMAMLANDI";
      showBattleResult(state.battle_result, state.players);
    } else {
      $("startBattleButton").disabled = false;
      $("startBattleButton").textContent = "⚔ SAVAŞI BAŞLAT";
      hide("battleResult");
      $("battleStage").textContent = "Savaş emri bekleniyor";
    }
  }
}

function renderBattleTeams(players) {
  $("battleTeams").innerHTML = players.map((player) => `
    <article class="panel battle-team"><h4>${escapeHtml(player.name)}</h4>
      <p>${(player.roster || []).map((c) => escapeHtml(c[0])).join(" • ")}</p>
    </article>`).join("");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    notify("Tarayıcı sesli okumayı desteklemiyor.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "tr-TR";
  utterance.rate = 0.92;
  const voice = window.speechSynthesis.getVoices().find((item) => item.lang?.toLowerCase().startsWith("tr"));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function renderBattleLogs(logs) {
  $("battleLogs").innerHTML = (logs || []).map((line) =>
    "<div><b>" + escapeHtml(line.title) + "</b><br>" + escapeHtml(line.text) + "</div>"
  ).join("");
}

function showBattleResult(result, players) {
  show("battleResult");
  const winner = Number(result.winner);
  $("winnerTitle").textContent = (players[winner]?.name || "Bir oyuncu") + " kazandı!";
  $("winnerSubtitle").textContent = "Komutanların taktik ve liderlik puanları savaş sonucunu belirledi.";
  $("scoreRows").innerHTML = players.map((player, index) => `
    <div class="score-row"><div class="score-top"><b>${escapeHtml(player.name)}</b><b>${Number(result.scores[index]).toFixed(1)} / 100</b></div>
      <div class="bar"><span style="width:${Math.max(0, Math.min(100, result.scores[index]))}%"></span></div>
    </div>`).join("");
  $("survivorRows").innerHTML = players.map((player, index) => `
    <div class="survivor-row"><span>${escapeHtml(player.name)}</span>
      <span>Kalan: <b>${Number(result.remaining[index]).toLocaleString("tr-TR")}</b> • Kayıp: ${Number(result.losses[index]).toLocaleString("tr-TR")}</span>
    </div>`).join("");
  renderBattleLogs(result.logs);
}

async function startBattle() {
  if (busy) return;
  busy = true;
  $("startBattleButton").disabled = true;
  $("battleStage").textContent = "Komutanlar son emirlerini veriyor...";
  $("battleMessage").textContent = "Savaş sonucu hesaplanıyor...";
  $("battle-arena")?.classList.add("fighting");
  document.querySelector(".battle-arena").classList.add("fighting");
  try {
    const state = await rpc("ts_resolve_battle", { p_room_code: roomCode, p_player_token: playerToken });
    await broadcastChange();
    document.querySelector(".battle-arena").classList.remove("fighting");
    $("battleStage").textContent = "SAVAŞ SONA ERDİ";
    $("battleMessage").textContent = "";
    renderBattleTeams(state.players);
    showBattleResult(state.battle_result, state.players);
  } catch (error) {
    $("battleMessage").textContent = error.message;
    $("startBattleButton").disabled = false;
  } finally {
    busy = false;
  }
}

async function restartGame() {
  if (busy) return;
  if (!confirm("Aynı odada yeni oyun başlatılsın mı? İki oyuncunun altını ve kadrosu sıfırlanacak.")) return;
  busy = true;
  try {
    const state = await rpc("ts_restart_room", {
      p_room_code: roomCode, p_player_token: playerToken, p_deck: shuffle(COMMANDERS)
    });
    await broadcastChange();
    hide("battleResult");
    await renderState(state);
  } catch (error) {
    notify(error.message);
  } finally {
    busy = false;
  }
}

function leaveRoom() {
  if (!confirm("Lobiden çıkmak istiyor musun?")) return;
  if (roomChannel && supabase) supabase.removeChannel(roomChannel);
  clearInterval(pollTimer);
  roomChannel = null;
  pollTimer = null;
  clearSession();
  hide("waitingScreen");
  hide("auctionScreen");
  hide("battleScreen");
  show("setupScreen");
  setConnection("Bağlantı bekleniyor");
}

async function copyRoomCode() {
  try {
    await navigator.clipboard.writeText(roomCode);
    notify("Oda kodu kopyalandı: " + roomCode);
  } catch {
    notify("Oda kodun: " + roomCode);
  }
}

function initAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) throw new Error("Bu tarayıcı ses üretimini desteklemiyor.");
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") audioContext.resume();
}

function playTone(frequency, duration, volume, offset = 0) {
  if (!audioContext) return;
  const start = audioContext.currentTime + offset;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function musicLoop() {
  if (!musicEnabled || !audioContext) return;
  const chords = [[110, 138.59, 164.81], [98, 123.47, 146.83], [130.81, 164.81, 196], [87.31, 110, 130.81]];
  chords.forEach((chord, bar) => chord.forEach((note, index) =>
    playTone(note, 1.05, 0.018, bar * 1.25 + index * 0.03)
  ));
}

async function toggleMusic() {
  try {
    initAudio();
    musicEnabled = !musicEnabled;
    $("musicButton").textContent = musicEnabled ? "♫" : "♪";
    $("musicButton").title = musicEnabled ? "Müziği kapat" : "Müziği aç";
    if (musicEnabled) {
      musicLoop();
      clearInterval(musicTimer);
      musicTimer = setInterval(musicLoop, 5100);
    } else {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  } catch (error) {
    notify(error.message);
  }
}

async function restoreSession() {
  const savedRoom = localStorage.getItem("ts_room");
  const savedToken = localStorage.getItem("ts_token");
  const savedIndex = localStorage.getItem("ts_player_index");
  if (!savedRoom || !savedToken || savedIndex === null) return;
  roomCode = savedRoom;
  playerToken = savedToken;
  playerIndex = Number(savedIndex);
  try {
    const state = await rpc("ts_get_room", { p_room_code: roomCode, p_player_token: playerToken });
    await enterRoom(state);
    subscribeToRoom();
  } catch (error) {
    clearSession();
    notify("Önceki oda bulunamadı. Yeni oda oluşturabilirsin.");
  }
}

function bindEvents() {
  $("createRoomButton").addEventListener("click", createRoom);
  $("joinRoomButton").addEventListener("click", joinRoom);
  $("bidButton").addEventListener("click", () => performAction("bid"));
  $("yieldButton").addEventListener("click", () => performAction("yield"));
  $("skipButton").addEventListener("click", () => performAction("skip_once"));
  $("copyRoomButton").addEventListener("click", copyRoomCode);
  $("leaveWaitingButton").addEventListener("click", leaveRoom);
  $("backToLobbyButton").addEventListener("click", leaveRoom);
  $("startBattleButton").addEventListener("click", startBattle);
  $("restartButton").addEventListener("click", restartGame);
  $("musicButton").addEventListener("click", toggleMusic);
  $("roomCodeInput").addEventListener("input", () => {
    $("roomCodeInput").value = $("roomCodeInput").value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  });
}

function initialize() {
  bindEvents();
  setConnection("Bağlantı bekleniyor", false);
  restoreSession();
}

initialize();
