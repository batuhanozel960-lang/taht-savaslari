import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './config.js';

const statNames = ['Taktik','Hücum','Savunma','Disiplin','Liderlik'];

const commanders = [
 // 30 tarihî komutan. Sözler oyun için yazılmıştır, tarihî alıntı değildir.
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

 // 7 zayıf ve komik bot komutanı
 ['Kont Pasgeç','Bot Hanedanı','Savaş başlamadan önce geri çekilme planı hazırladığı söylenir.','🫣',[22,18,24,20,25],'','Kılıcım keskin… ama bugün evde unuttum.','bot'],
 ['Dük Çaylak','Bot Hanedanı','Haritayı ters tutmasıyla meşhurdur.','🗺️',[18,22,20,19,17],'','Önce hangi tarafın bizim tarafımız olduğunu bulalım.','bot'],
 ['Baron Korkak','Bot Hanedanı','En başarılı taktiği, tehlikeden uzak durmaktır.','🏳️',[15,12,28,18,20],'','Cesaret önemli… uzaktan bakınca daha da önemli.','bot'],
 ['Lord Boş Kılıç','Bot Hanedanı','Silahlarını parlatır, talim yapmayı sürekli erteler.','🗡️',[24,20,17,23,19],'','Kılıcım ışıldıyor; umarım düşman gözleri kamaşır.','bot'],
 ['General Panik','Bot Hanedanı','Beklenmedik bir ses duyduğunda bütün düzeni bozar.','😵',[20,25,16,12,18],'','Sakin olun! Herkes sakin olsun! Ben sakin değilim!','bot'],
 ['Prens Mızmız','Bot Hanedanı','Her savaştan önce şartların eşit olmadığını iddia eder.','👑',[17,19,21,15,22],'','Bu zırh çok ağır, savaş biraz ertelense?','bot'],
 ['Şövalye Uykucu','Bot Hanedanı','Nöbet sırasında uyuyakalmasıyla ün salmıştır.','😴',[12,16,18,14,17],'','Beni uyandırın… zafer kazanılırsa haber verin.','bot']
];

let sb = null;
let room = null;
let token = null;
let playerIndex = null;
let channel = null;
let poll = null;
let busy = false;
let audioCtx = null;
let musicTimer = null;
let musicOn = false;
let battlePlayback = false;

const $ = id => document.getElementById(id);
const show = id => $(id)?.classList.remove("hidden");
const hide = id => $(id)?.classList.add("hidden");

const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));

function setMessage(id, message) {
  const el = $(id);
  if (el) el.textContent = message || "";
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function connect() {
  if (sb) return sb;

  if (
    !SUPABASE_URL ||
    !SUPABASE_PUBLISHABLE_KEY ||
    SUPABASE_URL.includes("PROJE-REF") ||
    SUPABASE_PUBLISHABLE_KEY.includes("BURAYA_")
  ) {
    throw new Error("config.js dosyasında Supabase Project URL ve publishable key ayarlanmamış.");
  }

  sb = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  return sb;
}

function saveIdentity() {
  localStorage.setItem("ts_room", room);
  localStorage.setItem("ts_token", token);
  localStorage.setItem("ts_player", String(playerIndex));
}

function loadIdentity() {
  room = localStorage.getItem("ts_room");
  token = localStorage.getItem("ts_token");
  const savedPlayer = localStorage.getItem("ts_player");
  playerIndex = savedPlayer === null ? null : Number(savedPlayer);
}

function clearIdentity() {
  localStorage.removeItem("ts_room");
  localStorage.removeItem("ts_token");
  localStorage.removeItem("ts_player");
  room = token = null;
  playerIndex = null;
}

async function rpc(name, args) {
  connect();
  const { data, error } = await sb.rpc(name, args);
  if (error) throw error;
  return data;
}

function showSetupError(error) {
  setMessage("setupMsg", error?.message || String(error));
}

function getRoomCode() {
  return $("code")?.value.trim().toUpperCase() || "";
}

async function createRoom() {
  if (busy) return;
  busy = true;
  setMessage("setupMsg", "Oda oluşturuluyor...");

  try {
    connect();
    const name = $("name")?.value.trim() || "Oyuncu 1";
    const data = await rpc("ts_create_room", {
      p_name: name,
      p_deck: shuffle(commanders)
    });

    if (!data?.room_code || !data?.player_token || !data?.state) {
      throw new Error("Sunucudan beklenen oda bilgisi gelmedi. Supabase SQL fonksiyonlarını kontrol etmeliyiz.");
    }

    room = data.room_code;
    token = data.player_token;
    playerIndex = 0;
    saveIdentity();
    await enterRoom(data.state);
    subscribe();
  } catch (error) {
    showSetupError(error);
  } finally {
    busy = false;
  }
}

async function joinRoom() {
  if (busy) return;
  busy = true;
  setMessage("setupMsg", "Odaya bağlanılıyor...");

  try {
    connect();
    const name = $("name")?.value.trim() || "Oyuncu 2";
    const code = getRoomCode();
    if (!code) throw new Error("Önce arkadaşının oda kodunu yaz.");

    const data = await rpc("ts_join_room", {
      p_room_code: code,
      p_name: name
    });

    if (!data?.room_code || !data?.player_token || !data?.state) {
      throw new Error("Sunucudan beklenen katılım bilgisi gelmedi. Supabase SQL fonksiyonlarını kontrol etmeliyiz.");
    }

    room = data.room_code;
    token = data.player_token;
    playerIndex = 1;
    saveIdentity();
    await enterRoom(data.state);
    subscribe();
  } catch (error) {
    showSetupError(error);
  } finally {
    busy = false;
  }
}

async function enterRoom(state) {
  hide("setup");
  show("waiting");
  setMessage("roomCode", room);
  setMessage("auctionCode", room);
  await render(state);
}

function subscribe() {
  if (!sb || !room) return;

  if (channel) sb.removeChannel(channel);
  channel = sb
    .channel("ts-" + room)
    .on("broadcast", { event: "changed" }, () => refresh())
    .subscribe();

  if (poll) clearInterval(poll);
  poll = setInterval(refresh, 2500);
}

async function notifyPlayers() {
  if (!sb || !room) return;

  try {
    await sb.channel("ts-" + room).send({
      type: "broadcast",
      event: "changed",
      payload: { updated: Date.now() }
    });
  } catch (error) {
    console.warn("Anlık bildirim gönderilemedi; düzenli yenileme devam ediyor.", error);
  }
}

async function refresh() {
  if (!room || !token || busy || battlePlayback) return;

  try {
    const state = await rpc("ts_get_room", {
      p_room_code: room,
      p_player_token: token
    });
    await render(state);
  } catch (error) {
    setMessage("actionMsg", error.message);
  }
}

async function action(kind) {
  if (busy) return;
  busy = true;
  setMessage("actionMsg", "İşlem yapılıyor...");

  try {
    const state = await rpc("ts_game_action", {
      p_room_code: room,
      p_player_token: token,
      p_action: kind
    });
    await notifyPlayers();
    await render(state);
  } catch (error) {
    setMessage("actionMsg", error.message);
  } finally {
    busy = false;
  }
}

function budgetColor(value) {
  const ratio = Math.max(0, Math.min(1, Number(value) / 20));
  const start = [190, 65, 55];
  const end = [34, 197, 94];

  return `rgb(${start.map((v, i) =>
    Math.round(v + (end[i] - v) * ratio)
  ).join(",")})`;
}

function renderPlayers(players, activeTurn) {
  $("players").innerHTML = players.map((player, index) => `
    <div class="player ${activeTurn === index ? "active" : ""}">
      <div class="muted tiny">OYUNCU ${index + 1}</div>
      <b class="gold">${esc(player.name)}</b>
      <div class="money" style="color:${budgetColor(player.budget)}">
        ${Number(player.budget)}<small> altın</small>
      </div>
      <div class="budget-track">
        <span style="width:${Math.max(0, Math.min(100, Number(player.budget) / 20 * 100))}%;
          background:${budgetColor(player.budget)}"></span>
      </div>
      <div class="muted tiny">${player.roster?.length || 0}/5 komutan</div>
    </div>
  `).join("");
}

function renderRosters(players) {
  $("rosters").innerHTML = players.map(player => `
    <div>
      <b class="gold">${esc(player.name)}</b>
      <div class="muted roster-list">
        ${(player.roster || []).map(commander =>
          "♛ " + esc(commander[0])
        ).join("<br>") || "Henüz komutan yok"}
      </div>
    </div>
  `).join("");
}

function renderHistory(history) {
  const items = (history || []).slice(-8).reverse();

  $("auctionHistory").innerHTML = items.length
    ? items.map(item => {
        if (item.action === "skipped") {
          return `
            <div class="history-row">
              <b>${esc(item.name || "Komutan")}</b>
              <span>Komutan boş geçildi.</span>
            </div>
          `;
        }

        return `
          <div class="history-row">
            <b>${esc(item.name || "Komutan")}</b>
            <span>
              ${esc(item.buyer || "Oyuncu")}
              <span class="gold">
                ${Number(item.price || 0)} altın
              </span>
            </span>
          </div>
        `;
      }).join("")
    : "Henüz satış yapılmadı.";
}

function renderAuction(state) {
  show("auction");
  hide("battle");
  hide("waiting");

  $("phase").textContent = "AÇIK ARTIRMA";
  renderPlayers(state.players, state.turn);

  const commander = state.deck?.[state.index];

  $("remaining").textContent =
    ${Math.max(0, (state.deck?.length || 0) - state.index)} karakter kaldı;

  if (!commander) {
    $("charName").textContent = "Açık artırma tamamlandı";
    return;
  }

  $("portrait").innerHTML = commander[5]
    ? <img src="${esc(commander[5])}" alt="${esc(commander[0])}">
    : esc(commander[3]);

  $("charName").textContent = commander[0];
  $("charOrigin").textContent = commander[1];
  $("charBio").textContent = commander[2];
  $("commanderQuote").textContent = “${commander[6] || ""}”;

  $("commanderType").textContent =
    commander[7] === "bot" ? "BOT KOMUTANI" : "TARİHÎ KOMUTAN";

  $("speakQuote").onclick = () => speakCommander(commander);

  $("charStats").innerHTML = commander[4].map((value, index) => `
    <div class="stat">${statNames[index]}<b>${value}</b></div>
  `).join("");

  $("bid").textContent = state.bid || "İlk teklif bekleniyor";

  $("leader").textContent = state.leader === null
    ? "Henüz yok"
    : state.players[state.leader]?.name || "Henüz yok";

  $("turn").textContent = state.players[state.turn]?.name || "Bekleniyor";

  const me = state.players[playerIndex];

  if (!me) {
    throw new Error("Oyuncu bilgisi bulunamadı.");
  }

  const myTurn = state.turn === playerIndex;
  const hasLeader = state.leader !== null;
  const reserve = Math.max(0, 4 - me.roster.length);
  const skipUsed = (state.skip_used || [false, false])[playerIndex];

  $("raise").disabled =
    !myTurn ||
    me.roster.length >= 5 ||
    me.budget < Number(state.bid || 0) + 1 + reserve;

  $("yield").disabled =
    !myTurn || !hasLeader || state.leader === playerIndex;

  $("skipOnce").disabled = !myTurn || hasLeader || skipUsed;

  $("skipOnce").textContent = skipUsed
    ? "TEK PAS HAKKI KULLANILDI"
    : "TEK PAS HAKKI (1)";

  $("skipStatus").textContent = (state.skip_used || [false, false])
    .map((used, index) =>
      ${state.players[index].name}: ${used ? "kullanıldı" : "duruyor"}
    )
    .join(" • ");

  renderRosters(state.players);
  renderHistory(state.history);
  setMessage("actionMsg", "");
}

  $("portrait").innerHTML = commander[5]
    ? <img src="${esc(commander[5])}" alt="${esc(commander[0])}" onerror="this.remove();this.parentElement.textContent='${esc(commander[3])}'">
    : esc(commander[3]);

  $("charName").textContent = commander[0];
  $("charOrigin").textContent = commander[1];
  $("charBio").textContent = commander[2];
  $("commanderQuote").textContent = “${commander[6] || ""}”;
  $("commanderType").textContent =
    commander[7] === "bot" ? "BOT KOMUTANI" : "TARİHÎ KOMUTAN";

  $("speakQuote").onclick = () => speakCommander(commander);

  $("charStats").innerHTML = commander[4].map((value, index) => `
    <div class="stat">${statNames[index]}<b>${value}</b></div>
  `).join("");

  $("bid").textContent = state.bid || "İlk teklif bekleniyor";

  $("leader").textContent = state.leader === null
    ? "Henüz yok"
    : state.players[state.leader]?.name || "Henüz yok";

  $("turn").textContent = state.players[state.turn]?.name || "Bekleniyor";

  const me = state.players[playerIndex];
  if (!me) {
    throw new Error("Oyuncu bilgisi bulunamadı. Oda kimliğini yenilemek gerekebilir.");
  }

  const myTurn = state.turn === playerIndex;
  const hasLeader = state.leader !== null;
  const reserve = Math.max(0, 4 - me.roster.length);
  const skipUsed = (state.skip_used || [false, false])[playerIndex];

  $("raise").disabled =
    !myTurn ||
    me.roster.length >= 5 ||
    me.budget < Number(state.bid || 0) + 1 + reserve;

  $("yield").disabled =
    !myTurn || !hasLeader || state.leader === playerIndex;

  $("skipOnce").disabled = !myTurn || hasLeader || skipUsed;

  $("skipOnce").textContent = skipUsed
    ? "TEK PAS HAKKI KULLANILDI"
    : "TEK PAS HAKKI (1)";

  $("skipStatus").textContent = (state.skip_used || [false, false])
    .map((used, index) =>
      ${state.players[index].name}: ${used ? "kullanıldı" : "duruyor"}
    )
    .join(" • ");

  renderRosters(state.players);
  renderHistory(state.history);
  setMessage("actionMsg", "");
}

async function render(state) {
  if (!state) return;

  if (state.phase === "waiting") {
    show("waiting");
    hide("auction");
    hide("battle");

    setMessage(
      "waitingText",
      state.players.length === 1
        ? "Arkadaşının katılması bekleniyor."
        : "İki oyuncu hazır."
    );
    return;
  }

  hide("waiting");

  if (state.phase === "auction") {
    renderAuction(state);
    return;
  }

  if (state.phase === "battle") {
    show("battle");
    hide("auction");

    $("battleTeams").innerHTML = state.players.map(player => `
      <div class="player">
        <b class="gold">${esc(player.name)}</b>
        <div class="muted roster-list">
          ${(player.roster || []).map(commander =>
            "♛ " + esc(commander[0])
          ).join("<br>")}
        </div>
        <b class="troop-count">50.000 asker</b>
      </div>
    `).join("");

    if (state.battle_result) {
      $("fight").disabled = true;
      $("fight").textContent = "SAVAŞ TAMAMLANDI";
      await playBattlePresentation(state.battle_result, state.players);
    } else {
      $("fight").disabled = false;
      $("fight").textContent = "⚔️ SAVAŞI BAŞLAT";
      hide("result");
      setMessage("battleStage", "Ordular savaş emrini bekliyor...");
    }
  }
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function playBattlePresentation(result, players) {
  const key =
    "ts_battle_seen_" + room + "_" +
    String(result.scores?.join("-") || "result");

  if (localStorage.getItem(key)) {
    showFinalResult(result, players);
    return;
  }

  if (battlePlayback) return;

  battlePlayback = true;
  hide("result");
  $("fight").disabled = true;
  $("fight").textContent = "SAVAŞ DEVAM EDİYOR";

  const stages = [
    ["SAVAŞ BORULARI ÇALIYOR", "İki ordu ufukta belirdi. Sancaklar yükseliyor, saflar sıklaşıyor."],
    ["KEŞİF KOLLARI TEMAS KURDU", "Öncü birlikler düşman hattını buldu. Her iki komutan da ilk emrini verdi."],
    ["OKÇU HATLARI ATEŞ AÇTI", "Ok yağmuru ovayı kapladı. Kalkanlar yükseldi, saflar ilerlemeyi sürdürdü."],
    ["PİYADELER ÇARPIŞTI", "Merkez hatlar birbirine girdi. Kalkan duvarları ve mızrak safları karşı karşıya."],
    ["SÜVARİ HÜCUMU", "Kanatlardaki atlı birlikler hızla saldırdı. Meydanın tozu göğe yükseliyor."],
    ["SON HAMLE", "Yedek kuvvetler meydana girdi. Komutanların son taktiği savaşın kaderini belirliyor."]
  ];

  try {
    const field = $("battlefield");
    $("logs").innerHTML = "";

    for (let index = 0; index < stages.length; index++) {
      setMessage(
        "battleStage",
        ${stages[index][0]} · ${stages[index][1]}
      );

      field.dataset.phase = String(index);
      field.classList.remove("animate", "battle-flash");
      void field.offsetWidth;
      field.classList.add("animate", "battle-flash");

      playBattleDrum(index);

      const entry = document.createElement("div");
      entry.className = "log reveal";
      entry.innerHTML = `
        <b class="gold">${index + 1}. ${esc(stages[index][0])}</b>
        <div class="muted">${esc(stages[index][1])}</div>
      `;

      $("logs").appendChild(entry);
      await delay(1700);
    }

    setMessage(
      "battleStage",
      "SAVAŞ SONA ERDİ. SONUÇ HESAPLANIYOR..."
    );

    await delay(1200);

    (result.logs || []).forEach((item, index) => {
      const entry = document.createElement("div");
      entry.className = "log reveal";
      entry.innerHTML = `
        <b class="gold">RAPOR ${index + 1}: ${esc(item.title)}</b>
        <div class="muted">${esc(item.text)}</div>
        <div>${esc(item.outcome)}</div>
      `;

      $("logs").appendChild(entry);
    });

    localStorage.setItem(key, "1");
    showFinalResult(result, players);
  } finally {
    battlePlayback = false;
  }
}

function showFinalResult(result, players) {
  show("result");
  setMessage("battleStage", "SAVAŞ TAMAMLANDI");

  const winnerIndex = Number(result.winner);

  $("winner").textContent = players[winnerIndex]?.name
    ? players[winnerIndex].name + " kazandı!"
    : "Savaş tamamlandı";

  $("winnerSub").textContent =
    Savaş puanı: ${Number(result.scores?.[winnerIndex] || 0).toFixed(1)} · Rakip: ${Number(result.scores?.[1 - winnerIndex] || 0).toFixed(1)};

  $("survivors").innerHTML = players.map((player, index) => {
    const remaining = Number(result.remaining?.[index] || 0);
    const losses = Number(result.losses?.[index] || 0);

    return `
      <div class="survivor-row">
        <div class="row">
          <b>${esc(player.name)}</b>
          <span>${remaining.toLocaleString("tr-TR")} asker</span>
        </div>
        <div class="bar">
          <div class="fill" style="width:${Math.max(0, Math.min(100, remaining / 500))}%"></div>
        </div>
        <small class="muted">Kayıp: ${losses.toLocaleString("tr-TR")}</small>
      </div>
    `;
  }).join("");

  $("scores").innerHTML = players.map((player, index) => {
    const score = Number(result.scores?.[index] || 0);

    return `
      <div class="score-row">
        <div class="row">
          <b>${esc(player.name)}</b>
          <b class="gold">${score.toFixed(1)}/100</b>
        </div>
        <div class="bar">
          <div class="fill" style="width:${Math.max(0, Math.min(100, score))}%"></div>
        </div>
        <small class="muted">
          ${(player.roster || []).map(commander => esc(commander[0])).join(" • ")}
        </small>
      </div>
    `;
  }).join("");
}

async function fight() {
  if (busy) return;
  busy = true;

  try {
    connect();

    await rpc("ts_resolve_battle", {
      p_room_code: room,
      p_player_token: token
    });

    await notifyPlayers();

    const state = await rpc("ts_get_room", {
      p_room_code: room,
      p_player_token: token
    });

    await render(state);
  } catch (error) {
    setMessage("battleStage", error.message);
  } finally {
    busy = false;
  }
}

async function restartGame() {
  if (busy) return;

  const confirmed = confirm(
    "Aynı odada yeni oyun başlatılsın mı? İki oyuncunun altını ve komutan kadrosu sıfırlanacak."
  );

  if (!confirmed) return;

  busy = true;

  try {
    const state = await rpc("ts_restart_room", {
      p_room_code: room,
      p_player_token: token,
      p_deck: shuffle(commanders)
    });

    localStorage.removeItem("ts_battle_seen_" + room);

    await notifyPlayers();
    $("logs").innerHTML = "";
    hide("result");

    await render(state);
    subscribe();
  } catch (error) {
    setMessage("battleStage", error.message);
  } finally {
    busy = false;
  }
}

function returnToLobby() {
  const confirmed = confirm(
    "Lobiye dönersen mevcut oda bu ekranda bırakılır. Yeni oda oluşturabilir veya başka oda koduyla katılabilirsin."
  );

  if (!confirmed) return;

  if (channel && sb) sb.removeChannel(channel);
  if (poll) clearInterval(poll);

  channel = null;
  poll = null;

  clearIdentity();

  hide("battle");
  hide("auction");
  hide("waiting");
  show("setup");

  $("name").value = "";
  $("code").value = "";

  setMessage(
    "setupMsg",
    "Yeni bir oda oluşturabilir veya arkadaşının oda koduyla katılabilirsin."
  );
}

function speakCommander(commander) {
  if (!("speechSynthesis" in window)) {
    setMessage(
      "actionMsg",
      "Bu tarayıcı sesli okumayı desteklemiyor."
    );
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(
    commander[6] || ""
  );

  utterance.lang = "tr-TR";

  const turkishVoice = window.speechSynthesis
    .getVoices()
    .find(voice =>
      voice.lang?.toLowerCase().startsWith("tr")
    );

  if (turkishVoice) utterance.voice = turkishVoice;

  utterance.rate = commander[7] === "bot" ? 1.1 : 0.9;
  utterance.pitch = commander[7] === "bot" ? 1.15 : 0.88;
  utterance.volume = 1;

  window.speechSynthesis.speak(utterance);
}

function tone(
  frequency,
  duration,
  volume,
  type = "sawtooth",
  offset = 0
) {
  if (!audioCtx) return;

  const time = audioCtx.currentTime + offset;
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, time);

  filter.type = "lowpass";
  filter.frequency.value = type === "sawtooth" ? 650 : 1200;

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);

  oscillator.start(time);
  oscillator.stop(time + duration + 0.03);
}

function drum(offset = 0, volume = 0.12) {
  if (!audioCtx) return;

  const time = audioCtx.currentTime + offset;
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(100, time);
  oscillator.frequency.exponentialRampToValueAtTime(42, time + 0.22);

  gain.gain.setValueAtTime(volume, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.28);

  oscillator.connect(gain);
  gain.connect(audioCtx.destination);

  oscillator.start(time);
  oscillator.stop(time + 0.3);
}

function battleMusicLoop() {
  if (!musicOn || !audioCtx) return;

  const chords = [
    [110, 138.59, 164.81],
    [98, 123.47, 146.83],
    [130.81, 164.81, 196],
    [87.31, 110, 130.81]
  ];

  chords.forEach((chord, bar) => {
    const offset = bar * 1.35;

    chord.forEach((note, index) =>
      tone(
        note,
        1.18,
        0.022,
        "sawtooth",
        offset + index * 0.035
      )
    );

    tone(chord[0] / 2, 1.25, 0.055, "triangle", offset);
    drum(offset, 0.16);
    drum(offset + 0.66, 0.105);
    tone(chord[2] * 2, 0.32, 0.012, "triangle", offset + 0.82);
  });
}

function playBattleDrum(stage) {
  if (!audioCtx) return;

  drum(0, 0.18 + stage * 0.02);
  drum(0.34, 0.10);

  tone(
    [110, 130.81, 146.83, 98, 164.81, 196][stage],
    0.85,
    0.035,
    "sawtooth",
    0.12
  );

  if (stage === 4 || stage === 5) {
    tone(220, 0.55, 0.02, "triangle", 0.3);
    tone(164.81, 0.8, 0.025, "sawtooth", 0.48);
  }
}

async function toggleMusic() {
  try {
    if (!audioCtx) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) {
        throw new Error("Tarayıcı ses üretimini desteklemiyor.");
      }

      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }

    musicOn = !musicOn;

    if (musicOn) {
      $("music").textContent = "♫ SAVAŞ MÜZİĞİ AÇIK";
      battleMusicLoop();

      if (musicTimer) clearInterval(musicTimer);
      musicTimer = setInterval(battleMusicLoop, 5400);
    } else {
      if (musicTimer) clearInterval(musicTimer);
      musicTimer = null;
      $("music").textContent = "♫ SAVAŞ MÜZİĞİNİ AÇ";
    }
  } catch (error) {
    $("music").textContent = "SES AÇILAMADI";
    setMessage("setupMsg", error.message);
  }
}

function bindEvents() {
  $("create").addEventListener("click", createRoom);
  $("join").addEventListener("click", joinRoom);
  $("raise").addEventListener("click", () => action("bid"));
  $("yield").addEventListener("click", () => action("yield"));
  $("skipOnce").addEventListener("click", () => action("skip_once"));
  $("fight").addEventListener("click", fight);
  $("music").addEventListener("click", toggleMusic);
  $("restart").addEventListener("click", restartGame);
  $("lobby").addEventListener("click", returnToLobby);

  $("copy").addEventListener("click", async () => {
    if (!room) return;

    try {
      await navigator.clipboard.writeText(room);
      $("copy").textContent = "KOD KOPYALANDI";
    } catch {
      setMessage(
        "waitingText",
        "Kopyalama engellendi. Oda kodunu seçip elle kopyalayabilirsin: " + room
      );
    }
  });
}

async function restorePreviousRoom() {
  loadIdentity();

  if (!room || !token) return;

  try {
    connect();

    const state = await rpc("ts_get_room", {
      p_room_code: room,
      p_player_token: token
    });

    await enterRoom(state);
    subscribe();
  } catch (error) {
    clearIdentity();
    show("setup");
    hide("waiting");

    showSetupError(
      "Önceki oda bağlantısı kurulamadı: " + error.message
    );
  }
}

bindEvents();
restorePreviousRoom();
