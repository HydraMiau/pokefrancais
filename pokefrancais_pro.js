/* =========================================================================
   POKÉFRANÇAIS MÓDULO PRO (v1):
   - ⚡ Práctica Suprema (+50% 🪙/XP con SRS) + 🩺 Clínica de Fallos
   - 💀 Modo Tryhard (A1→C2 en orden · 1 fallo = #1 · x2 🪙/XP)
   - 🏟️ Líderes de Gimnasio y Campeones + 9 Fondos de Gimnasio + PS + Golpes 8-bit
   - 🏰 Mapa de Torre Tryhard (18 pisos A1→C2) + 🏅 Salón de la Fama al completar nivel
   - 🃏 Flashcards sin tiempo + 📊 Estadísticas por nivel CEFR (A1–C2)
   - 🏆 46 Logros + 💠 Trofeo Platino (Aura + Título exclusivos)
   - 📦 Descargador de Sprites Offline + ☁️ Cross-Save en la nube (GitHub Gist)
   ========================================================================= */
(function () {
  if (window.__POKEFRANCAIS_PRO_LOADED__) return;
  window.__POKEFRANCAIS_PRO_LOADED__ = true;

  /* -----------------------------------------------------------------------
     1. CSS ADICIONAL (MODOS, GIMNASIO, TORRE, FLASHCARDS, STATS, HOF, PLATINO)
     ----------------------------------------------------------------------- */
  const css = document.createElement("style");
  css.textContent = `
    .mode-btn.active-supreme { background:linear-gradient(135deg,#ff006e,#8338ec,#3a86ff); color:#fff; text-shadow:2px 2px 0 #111; animation:shinyPulse 1.5s infinite; }
    .mode-btn.active-mistakes { background:linear-gradient(180deg,#ef476f,#b5173e); color:#fff; }
    .mode-btn.active-tryhard { background:linear-gradient(135deg,#d90429,#8d0801,#ff4d6d); color:#fff; text-shadow:2px 2px 0 #000; animation:shinyPulse 1.4s infinite; }

    /* Logros & Platino */
    .ach-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:10px; }
    .ach-card { background:var(--panel-inner); border:3px solid #3c4a70; border-radius:6px; padding:10px 12px; display:flex; gap:10px; align-items:center; opacity:0.65; }
    .ach-card.unlocked { opacity:1; border-color:var(--border-gold); background:linear-gradient(180deg,rgba(245,197,66,0.12),rgba(18,23,38,0.9)); }
    .ach-card.platinum-ach { border-color:#72efdd !important; background:linear-gradient(135deg,rgba(114,239,221,0.16),rgba(199,125,255,0.16),rgba(18,23,38,0.95)) !important; box-shadow:0 0 16px rgba(114,239,221,0.35); }
    .ach-icon { font-size:28px; flex-shrink:0; }
    .ach-name { font-family:var(--font-pixel); font-size:9px; color:var(--accent-yellow); margin-bottom:3px; }
    .ach-card.platinum-ach .ach-name { color:#72efdd !important; }
    .ach-desc { font-size:17px; color:#dce4fa; line-height:1.1; }
    .ach-rew { font-size:15px; color:var(--accent-green); margin-top:3px; }
    @keyframes platinumShine { 0%,100%{border-color:#e0fbfc;box-shadow:0 0 24px #72efdd;} 50%{border-color:#fff;box-shadow:0 0 38px #fff,0 0 60px #72efdd;} }
    [data-aura="platinum"] { border-width:5px !important; animation:platinumShine 1.6s ease-in-out infinite; outline:3px solid rgba(114,239,221,0.7); outline-offset:2px; }

    /* Gimnasio Tryhard HUD */
    .gym-leader-hud { position:absolute; top:46px; left:12px; z-index:8; display:none; align-items:center; gap:8px; background:rgba(14,18,34,0.9); border:3px solid var(--border-cream); border-radius:6px; padding:5px 9px; box-shadow:0 4px 0 rgba(0,0,0,0.55); max-width:225px; }
    .gym-leader-hud.visible { display:flex; }
    .gym-leader-hud.shiny-boss { border-color:var(--border-gold); box-shadow:0 4px 0 #000,0 0 14px rgba(255,209,102,0.5); }
    .gym-avatar { width:36px; height:36px; border-radius:4px; border:2px solid #fff; background:#1d2540; flex-shrink:0; display:flex; align-items:center; justify-content:center; }
    .gym-role { font-family:var(--font-pixel); font-size:7px; color:var(--accent-yellow); }
    .gym-name { font-family:var(--font-pixel); font-size:9px; color:#fff; margin:2px 0 3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .gym-team-balls { display:flex; gap:3px; }
    .gym-tball { width:10px; height:10px; border-radius:50%; border:1.5px solid #111; background:linear-gradient(180deg,#ef476f 0% 50%,#fff 50% 100%); }
    .gym-tball.ko { background:#2c3550; opacity:0.45; }

    .gym-hp-box { display:none; align-items:center; gap:6px; background:rgba(14,18,34,0.92); border:2px solid var(--border-cream); border-radius:12px; padding:3px 10px; margin-bottom:4px; min-width:170px; }
    .gym-hp-box.visible { display:flex; }
    .gym-hp-track { flex:1; height:9px; background:#1a2033; border:2px solid #111; border-radius:4px; overflow:hidden; }
    .gym-hp-fill { height:100%; width:100%; background:#06d6a0; transition:width 0.38s ease-out, background 0.25s; }
    .gym-hp-fill.low { background:#ef476f; }
    .attack-slash { position:absolute; inset:0; z-index:15; pointer-events:none; display:flex; align-items:center; justify-content:center; font-size:56px; animation:slashImpact 0.42s ease-out forwards; }
    @keyframes slashImpact { 0%{opacity:0;transform:scale(0.3) rotate(-35deg);} 35%{opacity:1;transform:scale(1.25) rotate(8deg);} 100%{opacity:0;transform:scale(1.6) rotate(20deg);} }
    .anim-ko-faint { animation:koDrop 0.65s ease-in forwards !important; }
    @keyframes koDrop { 0%{transform:translateY(0);opacity:1;filter:brightness(2.2);} 100%{transform:translateY(42px);opacity:0;} }

    /* Torre, Flashcards, Stats & Hall of Fame */
    .tower-floors { display:grid; grid-template-columns:repeat(9,1fr); gap:4px; margin-top:8px; }
    .tower-floor { font-family:var(--font-pixel); font-size:7px; text-align:center; padding:5px 2px; border-radius:4px; background:#141a2b; border:2px solid #354163; color:#6d7ca6; }
    .tower-floor.best { border-color:var(--border-gold); color:var(--accent-yellow); }
    .tower-floor.cleared { background:#144d3c; border-color:#06d6a0; color:#fff; }
    .tower-floor.current { background:#b5173e; border-color:#fff; color:#fff; animation:shinyPulse 1.2s infinite; }

    .flashcard-stage { background:var(--panel-inner); border:4px solid var(--accent-yellow); border-radius:10px; padding:26px 20px; min-height:230px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; cursor:pointer; gap:10px; }
    .stats-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(145px,1fr)); gap:10px; margin-bottom:14px; }
    .stat-card { background:var(--panel-inner); border:2px solid #48567a; border-radius:6px; padding:10px; text-align:center; }
    .stat-card-num { font-family:var(--font-pixel); font-size:13px; color:var(--accent-yellow); margin-top:4px; }
    .cefr-row { display:flex; align-items:center; gap:10px; margin-bottom:8px; font-size:19px; }
    .cefr-track { flex:1; height:14px; background:#0d1221; border:2px solid #495a85; border-radius:4px; overflow:hidden; }
    .cefr-fill { height:100%; background:linear-gradient(90deg,var(--accent-green),var(--accent-blue)); }

    .hof-modal-card { border:5px solid #ffd166 !important; background:radial-gradient(circle at 50% 0%,#3a236b 0%,#17132b 65%,#0d0a1a 100%) !important; box-shadow:0 0 40px rgba(255,209,102,0.55) !important; animation:popIn 0.35s ease-out; }
    .hof-team { display:flex; justify-content:center; flex-wrap:wrap; gap:8px; margin:12px 0; padding:10px; background:rgba(10,12,26,0.72); border:3px solid rgba(255,209,102,0.5); border-radius:8px; }
    .hof-mon { width:54px; height:54px; border-radius:6px; border:2px solid #ffd166; background:#141a2b; overflow:hidden; }
    .hof-mon img { width:100%; height:100%; object-fit:cover; }
    .hof-confetti { position:fixed; top:-16px; z-index:260; pointer-events:none; font-size:18px; }

    @media (max-width:720px) {
      .gym-leader-hud { padding:4px 6px; max-width:140px; top:42px; left:6px; }
      .gym-avatar { width:26px; height:26px; }
      .gym-name { font-size:7px; }
      .tower-floors { grid-template-columns:repeat(6,1fr); }
    }
  `;
  document.head.appendChild(css);

  /* -----------------------------------------------------------------------
     2. EXTENDER SAVE CON TRYHARD (SEPARADO PARA FR→ES Y ES→FR!)
     ----------------------------------------------------------------------- */
  function defTryhardSlot() {
    return { current:0, best:0, bestWord:"", bestLevel:1, lastCleared:"", lastFailIdx:0, lastFailWord:"", lastFailAns:"", runs:0, clears:0 };
  }
  function ensureProSave() {
    if (!SAVE.tryhard) SAVE.tryhard = {};
    SAVE.tryhard.fr2es = Object.assign(defTryhardSlot(), SAVE.tryhard.fr2es || {});
    SAVE.tryhard.es2fr = Object.assign(defTryhardSlot(), SAVE.tryhard.es2fr || {});
    if (!SAVE.completedLevels) SAVE.completedLevels = {};
  }
  ensureProSave();

  const _baseLoadSave = loadSave;
  loadSave = function () { const s = _baseLoadSave(); SAVE = s; ensureProSave(); return SAVE; };
  const _baseDefSave = defaultSave;
  defaultSave = function () { const s = _baseDefSave(); s.tryhard = { fr2es:defTryhardSlot(), es2fr:defTryhardSlot() }; return s; };

  /* -----------------------------------------------------------------------
     3. 46 LOGROS + 💠 TROFEO PLATINO (CON AURA Y TÍTULO EXCLUSIVOS)
     ----------------------------------------------------------------------- */
  COSMETICS.auras.push({ id:"platinum", name:"Aura Platino Absoluto", price:999999, icon:"💠", desc:"Exclusiva del 💠 Trofeo Platino." });
  COSMETICS.titles.push({ id:"platinum", name:"Légende Platine 💠", price:999999, icon:"💠", desc:"Exclusivo por lograr TODOS los logros." });
  const tAb = document.getElementById("shopTabAuras"), tTb = document.getElementById("shopTabTitles");
  if (tAb) tAb.textContent = `👑 AURAS (${COSMETICS.auras.length})`;
  if (tTb) tTb.textContent = `🎖️ TÍTULOS (${COSMETICS.titles.length})`;

  function countExtraCosmetics() {
    return (SAVE.owned.balls.length-1)+(SAVE.owned.themes.length-1)+(SAVE.owned.particles.length-1)+(SAVE.owned.auras.length-1)+(SAVE.owned.titles.length-1);
  }
  function hasAnyCompletedLevel() {
    for (let lv = 1; lv <= 18; lv++) { const arr = LEVEL_MAP[lv]||[]; if (arr.length && arr.every(e => isCaptured(e.uid))) return true; }
    return false;
  }
  function bestTryhardMax() { return Math.max(SAVE.tryhard.fr2es.best||0, SAVE.tryhard.es2fr.best||0); }
  function totalTryhardRuns() { return (SAVE.tryhard.fr2es.runs||0) + (SAVE.tryhard.es2fr.runs||0); }
  function totalTryhardClears() { return (SAVE.tryhard.fr2es.clears||0) + (SAVE.tryhard.es2fr.clears||0); }

  ACHIEVEMENTS.push(
    { id:"first_hit",   icon:"🎯", name:"Premier Pas",           desc:"Acierta tu primera palabra en francés.",          coins:50,    reward:null, check:s=>s.stats.hits>=1 },
    { id:"first_cap",   icon:"🔴", name:"Attrapez-les Tous !",   desc:"Captura tu primer Pokémon (5/5).",                coins:100,   reward:null, check:()=>countCaptured()>=1 },
    { id:"cap_10",      icon:"🎒", name:"Viajero Novato",        desc:"Captura 10 Pokémon diferentes.",                  coins:150,   reward:{cat:"balls",id:"great",label:"Super Ball"}, check:()=>countCaptured()>=10 },
    { id:"cap_50",      icon:"🌿", name:"Explorador de Kalos",   desc:"Captura 50 Pokémon diferentes.",                  coins:350,   reward:{cat:"themes",id:"emerald",label:"Bosque Esmeralda"}, check:()=>countCaptured()>=50 },
    { id:"cap_150",     icon:"🏅", name:"Léxico Sólido",         desc:"Captura 150 Pokémon diferentes.",                 coins:800,   reward:null, check:()=>countCaptured()>=150 },
    { id:"cap_500",     icon:"👑", name:"Maestro B2",            desc:"Captura 500 Pokémon diferentes.",                 coins:2500,  reward:null, check:()=>countCaptured()>=500 },
    { id:"cap_1500",    icon:"⛩️", name:"Oráculo Francófono",    desc:"Captura 1.500 Pokémon diferentes.",               coins:12000, reward:{cat:"themes",id:"arceus",label:"Corona Arceus"}, check:()=>countCaptured()>=1500 },
    { id:"cap_3000",    icon:"🌍", name:"Diccionario Viviente",  desc:"Captura 3.000 Pokémon diferentes.",               coins:40000, reward:{cat:"balls",id:"genesis",label:"Ball Génesis ∞"}, check:()=>countCaptured()>=3000 },
    { id:"streak_5",    icon:"🔥", name:"Racha Encendida",       desc:"Logra 5 aciertos seguidos.",                      coins:80,    reward:null, check:s=>s.bestStreak>=5 },
    { id:"streak_15",   icon:"⚡", name:"Imparable (x5)",        desc:"Logra 15 aciertos seguidos.",                     coins:250,   reward:{cat:"particles",id:"thunder",label:"Rayos Pikachu"}, check:s=>s.bestStreak>=15 },
    { id:"streak_30",   icon:"🐉", name:"Furia Dragón",          desc:"Logra 30 aciertos seguidos.",                     coins:700,   reward:{cat:"particles",id:"dragon",label:"Llamas Dragón"}, check:s=>s.bestStreak>=30 },
    { id:"streak_100",  icon:"🔱", name:"Dios del Combo",        desc:"Logra 100 aciertos seguidos sin fallar.",         coins:3000,  reward:{cat:"auras",id:"sacredfire",label:"Fuego Ho-Oh"}, check:s=>s.bestStreak>=100 },
    { id:"streak_300",  icon:"💎", name:"Inmortal de Luminalia", desc:"Logra 300 aciertos seguidos sin fallar.",         coins:18000, reward:{cat:"themes",id:"palace",label:"Palacio Versalles"}, check:s=>s.bestStreak>=300 },
    { id:"crit_1",      icon:"💥", name:"Reflejos de Rayo",      desc:"Consigue tu primer Golpe Crítico (<3.5s).",       coins:75,    reward:null, check:s=>s.stats.crits>=1 },
    { id:"crit_25",     icon:"💨", name:"Velocidad Extrema",     desc:"Consigue 25 Golpes Críticos.",                    coins:300,   reward:{cat:"balls",id:"ultra",label:"Ultra Ball"}, check:s=>s.stats.crits>=25 },
    { id:"crit_100",    icon:"⚡", name:"Velocidad Sónica",      desc:"Consigue 100 Golpes Críticos.",                   coins:1000,  reward:null, check:s=>s.stats.crits>=100 },
    { id:"crit_500",    icon:"🌩️", name:"Relámpago Divino",      desc:"Consigue 500 Golpes Críticos.",                   coins:5000,  reward:{cat:"particles",id:"supernova",label:"Supernova"}, check:s=>s.stats.crits>=500 },
    { id:"es2fr_20",    icon:"🇫🇷", name:"Écrivain Novato",       desc:"Acierta 20 palabras en modo 🇪🇸 ES → FR.",         coins:250,   reward:{cat:"themes",id:"sakura",label:"Sakura Kalos"}, check:s=>s.stats.es2frHits>=20 },
    { id:"es2fr_100",   icon:"🗼", name:"Corazón de París",      desc:"Acierta 100 palabras en modo 🇪🇸 ES → FR.",        coins:1500,  reward:null, check:s=>s.stats.es2frHits>=100 },
    { id:"es2fr_500",   icon:"📜", name:"Pluma de Victor Hugo",  desc:"Acierta 500 palabras en modo 🇪🇸 ES → FR.",        coins:7500,  reward:{cat:"balls",id:"origin",label:"Ball Origen"}, check:s=>s.stats.es2frHits>=500 },
    { id:"nohint_10",   icon:"🧠", name:"Sin Pistas",            desc:"Acierta 10 seguidas con 🏷️ PISTA OFF.",            coins:250,   reward:null, check:s=>s.stats.bestNoHintStreak>=10 },
    { id:"nohint_50",   icon:"🔮", name:"Instinto Puro",         desc:"Acierta 50 seguidas con 🏷️ PISTA OFF.",            coins:2500,  reward:null, check:s=>s.stats.bestNoHintStreak>=50 },
    { id:"shiny_1",     icon:"✨", name:"Cazador Shiny ★",       desc:"Captura tu primer Pokémon Shiny (Nv.10–18).",     coins:300,   reward:{cat:"balls",id:"premier",label:"Honor Ball"}, check:()=>countCaptured(true)>=1 },
    { id:"shiny_25",    icon:"🌈", name:"Colección Estelar ★",   desc:"Captura 25 Pokémon Shiny.",                       coins:1000,  reward:{cat:"particles",id:"rainbow",label:"Arcoíris"}, check:()=>countCaptured(true)>=25 },
    { id:"shiny_100",   icon:"💫", name:"Constelación Shiny ★",  desc:"Captura 100 Pokémon Shiny.",                      coins:4500,  reward:{cat:"themes",id:"terastal",label:"Área Cero"}, check:()=>countCaptured(true)>=100 },
    { id:"levels_5",    icon:"🗺️", name:"Trotamundos",           desc:"Acierta palabras en al menos 5 regiones.",        coins:200,   reward:null, check:s=>(s.stats.levelsPlayed||[]).length>=5 },
    { id:"level_100",   icon:"🏆", name:"Campeón de Región",     desc:"Completa al 100% cualquier Nivel.",               coins:2500,  reward:{cat:"balls",id:"cherish",label:"Gloria Ball"}, check:()=>hasAnyCompletedLevel() },
    { id:"shop_5",      icon:"🛍️", name:"Magnate de Kalos",      desc:"Posee 5 o más cosméticos extra.",                 coins:400,   reward:{cat:"balls",id:"master",label:"Master Ball"}, check:()=>countExtraCosmetics()>=5 },
    { id:"coins_10k",   icon:"💰", name:"Millonario Poké",       desc:"Acumula 10.000 Poké-Monedas ganadas.",            coins:1500,  reward:null, check:s=>s.stats.totalCoinsEarned>=10000 },
    { id:"coins_100k",  icon:"🏦", name:"Tesoro de Versalles",   desc:"Acumula 100.000 Poké-Monedas ganadas.",           coins:12000, reward:null, check:s=>s.stats.totalCoinsEarned>=100000 },
    { id:"coins_500k",  icon:"👑", name:"Emperador Dorado",      desc:"Acumula 500.000 Poké-Monedas ganadas.",           coins:50000, reward:{cat:"auras",id:"bigbang",label:"Aura Big Bang"}, check:s=>s.stats.totalCoinsEarned>=500000 },
    { id:"sup_10",      icon:"⚡", name:"Despertar Supremo",     desc:"Consigue 10 aciertos en Práctica Suprema.",       coins:250,   reward:null, check:s=>s.stats.supremeHits>=10 },
    { id:"sup_100",     icon:"🔥", name:"Guerrero Supremo",      desc:"Consigue 100 aciertos en Práctica Suprema.",      coins:1500,  reward:null, check:s=>s.stats.supremeHits>=100 },
    { id:"sup_500",     icon:"🌌", name:"Leyenda Suprema",       desc:"Consigue 500 aciertos en Práctica Suprema.",      coins:6000,  reward:{cat:"themes",id:"necrozma",label:"Ultra Necrozma"}, check:s=>s.stats.supremeHits>=500 },
    { id:"sup_st_25",   icon:"💥", name:"Memoria de Acero",      desc:"Logra racha de 25 en Práctica Suprema.",          coins:2000,  reward:null, check:s=>s.stats.bestSupremeStreak>=25 },
    { id:"sup_st_75",   icon:"☄️", name:"Omnisciencia C2",       desc:"Logra racha de 75 en Práctica Suprema.",          coins:8000,  reward:{cat:"particles",id:"judgment",label:"Juicio Arceus"}, check:s=>s.stats.bestSupremeStreak>=75 },
    { id:"heal_50",     icon:"💊", name:"Enfermera Joy",         desc:"Cura 50 fallos en la Clínica de Repaso.",         coins:2000,  reward:null, check:s=>s.stats.mistakesHealed>=50 },
    // Escalera Tryhard hasta completar la Torre
    { id:"th_25",       icon:"💀", name:"Superviviente A1",      desc:"Llega al #25 en Modo Tryhard sin fallar.",        coins:450,   reward:null, check:()=>bestTryhardMax()>=25 },
    { id:"th_100",      icon:"🔥", name:"Torre de Acero",        desc:"Llega al #100 en Modo Tryhard sin fallar.",       coins:2500,  reward:null, check:()=>bestTryhardMax()>=100 },
    { id:"th_250",      icon:"⚔️", name:"Asalto a B1",           desc:"Llega al #250 en Modo Tryhard sin fallar.",       coins:6500,  reward:null, check:()=>bestTryhardMax()>=250 },
    { id:"th_500",      icon:"👑", name:"Titán del Tryhard",     desc:"Llega al #500 en Modo Tryhard sin fallar.",       coins:18000, reward:{cat:"auras",id:"electric",label:"Aura Eléctrica"}, check:()=>bestTryhardMax()>=500 },
    { id:"th_1000",     icon:"⚡", name:"Semidiós Francófono",   desc:"Llega al #1.000 en Modo Tryhard sin fallar.",     coins:45000, reward:{cat:"balls",id:"gs",label:"GS Ball Dorada"}, check:()=>bestTryhardMax()>=1000 },
    { id:"th_both_100", icon:"🔱", name:"Bilingüe Invencible",   desc:"Llega al #100 en Tryhard FR→ES Y en ES→FR.",      coins:15000, reward:null, check:s=>(s.tryhard?.fr2es?.best||0)>=100 && (s.tryhard?.es2fr?.best||0)>=100 },
    { id:"th_runs_20",  icon:"🩸", name:"Voluntad Inquebrantable",desc:"Realiza 20 intentos en Modo Tryhard.",           coins:1500,  reward:null, check:()=>totalTryhardRuns()>=20 },
    { id:"th_clear",    icon:"🏯", name:"Conquistador de la Torre",desc:"Completa TODA la Torre Tryhard (A1→C2) sin fallar.",coins:200000,reward:{cat:"auras",id:"infinity",label:"Trono Infinito"}, check:()=>totalTryhardClears()>=1 },
    // 💠 TROFEO PLATINO (SIEMPRE EL ÚLTIMO)
    {
      id:"platinum_master", icon:"💠", name:"TROFEO PLATINO",
      desc:"Consigue TODOS los demás logros de POKÉFRANÇAIS.",
      coins:500000, reward:{cat:"titles",id:"platinum",label:"Título + Aura 💠 Platino"},
      check:s=>ACHIEVEMENTS.filter(a=>a.id!=="platinum_master").every(a=>Boolean(s.achievements[a.id]))
    }
  );

  const toastQ = []; let toastBusy = false;
  function showToast(ach) {
    toastQ.push(ach); if (toastBusy) return;
    (function next() {
      if (!toastQ.length) { toastBusy = false; return; }
      toastBusy = true; const a = toastQ.shift(); SFX.achievement();
      document.getElementById("achToastIcon").textContent = a.icon;
      document.getElementById("achToastTitle").textContent = `🏆 ¡LOGRO: ${a.name.toUpperCase()}!`;
      document.getElementById("achToastSub").textContent = `+${a.coins}🪙` + (a.reward ? ` · ${a.reward.label}` : "");
      const el = document.getElementById("achToast"); el.classList.add("show");
      setTimeout(() => { el.classList.remove("show"); setTimeout(next, 320); }, 3400);
    })();
  }

  checkAchievements = function (silent = false) {
    let any = false;
    ACHIEVEMENTS.forEach(a => {
      if (SAVE.achievements[a.id]) return;
      if (a.check(SAVE)) {
        SAVE.achievements[a.id] = Date.now();
        SAVE.coins += a.coins; SAVE.stats.totalCoinsEarned += a.coins;
        if (a.reward && !SAVE.owned[a.reward.cat].includes(a.reward.id)) SAVE.owned[a.reward.cat].push(a.reward.id);
        any = true;
        if (!silent) showToast(a);
      }
    });
    if (SAVE.achievements.platinum_master) {
      if (!SAVE.owned.auras.includes("platinum")) SAVE.owned.auras.push("platinum");
      if (!SAVE.owned.titles.includes("platinum")) SAVE.owned.titles.push("platinum");
    }
    if (any) { persistSave(); updateTopHUD(); }
  };

  /* -----------------------------------------------------------------------
     4. INYECTAR BOTONES Y MODALES (LOGROS, FLASHCARDS, STATS, TORRE, HOF)
     ----------------------------------------------------------------------- */
  const nav = document.querySelector(".nav-buttons");
  const setBtn = nav.querySelector("button[onclick='openSettingsModal()']");
  nav.insertBefore(Object.assign(document.createElement("button"), { className:"btn btn-green", id:"btnNavAch", innerHTML:`🏆 <span id="statAchCount">0</span>/${ACHIEVEMENTS.length}`, onclick:()=>openAchievementsModal() }), setBtn);
  nav.insertBefore(Object.assign(document.createElement("button"), { className:"btn btn-dark", textContent:"🃏 ESTUDIAR", onclick:()=>openFlashcardsModal() }), setBtn);
  nav.insertBefore(Object.assign(document.createElement("button"), { className:"btn btn-dark", textContent:"📊 STATS", onclick:()=>openStatsModal() }), setBtn);

  document.getElementById("modeSwitcherBar").insertAdjacentHTML("beforeend", `
    <button class="mode-btn" id="btnModeSupreme" onclick="switchGameMode('supreme')">⚡ SUPREMA (0)</button>
    <button class="mode-btn" id="btnModeMistakes" onclick="switchGameMode('mistakes')">🩺 FALLOS (0)</button>
    <button class="mode-btn" id="btnModeTryhardFr" onclick="switchGameMode('tryhard_fr2es')">💀 TRYHARD FR→ES</button>
    <button class="mode-btn" id="btnModeTryhardEs" onclick="switchGameMode('tryhard_es2fr')">💀 TRYHARD ES→FR</button>
    <button class="mode-btn" onclick="openTryhardModal()" style="background:#381c2b;color:#ffd166;border-color:#ef476f;">🏰 TORRE</button>
  `);

  document.getElementById("arenaWrapper").insertAdjacentHTML("beforeend", `
    <div class="gym-leader-hud" id="gymLeaderHud">
      <div class="gym-avatar" id="gymAvatar"></div>
      <div><div class="gym-role" id="gymRole"></div><div class="gym-name" id="gymName"></div><div class="gym-team-balls" id="gymTeamBalls"></div></div>
    </div>
  `);
  const hpDiv = document.createElement("div"); hpDiv.id = "gymHpBox"; hpDiv.className = "gym-hp-box";
  hpDiv.innerHTML = `<span style="font-family:var(--font-pixel);font-size:8px;color:#ffd166;">PS</span><div class="gym-hp-track"><div class="gym-hp-fill" id="gymHpFill"></div></div>`;
  document.querySelector(".pokemon-stage").insertBefore(hpDiv, document.querySelector(".poke-plate"));

  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" id="achievementsModal"><div class="pmd-box modal-card"><div class="modal-header"><div class="modal-title">🏆 LOGROS (<span id="achModalProgress">0/46</span>)</div><button class="btn btn-red" onclick="closeModal('achievementsModal')">✖</button></div><div class="modal-body"><div class="ach-grid" id="achGrid"></div></div></div></div>
    <div class="modal-backdrop" id="flashcardsModal"><div class="pmd-box modal-card compact"><div class="modal-header"><div class="modal-title">🃏 FLASHCARDS FRANCÉS (SIN TIEMPO)</div><button class="btn btn-red" onclick="closeModal('flashcardsModal')">✖</button></div><div class="modal-body"><div style="display:flex;gap:8px;margin-bottom:10px;align-items:center;"><select id="fcFilter" onchange="initFlashcards()" style="flex:1;font-family:var(--font-body);font-size:20px;padding:6px;background:var(--panel-inner);color:#fff;border:2px solid #596c9e;border-radius:4px;"><option value="unmastered">Nivel actual: Sin dominar</option><option value="all_level">Nivel actual: Todas</option><option value="mistakes">Mis Fallos</option><option value="captured">Capturadas (Suprema)</option></select><span id="fcCounter" style="font-family:var(--font-pixel);font-size:10px;color:var(--accent-yellow);">0/0</span></div><div class="flashcard-stage" onclick="flipFlashcard()"><div id="fcFront"></div><div id="fcBack" style="display:none;"></div></div><div style="display:flex;justify-content:space-between;margin-top:12px;gap:6px;flex-wrap:wrap;"><button class="btn btn-dark" onclick="stepFlashcard(-1)">⬅️</button><button class="btn btn-blue" onclick="speakFlashcard()">🗣️ FRANCÉS</button><button class="btn btn-primary" onclick="flipFlashcard()">🔄 VOLTEAR</button><button class="btn btn-green" onclick="stepFlashcard(1)">➡️</button></div></div></div></div>
    <div class="modal-backdrop" id="statsModal"><div class="pmd-box modal-card"><div class="modal-header"><div class="modal-title">📊 ESTADÍSTICAS Y DOMINIO CEFR</div><button class="btn btn-red" onclick="closeModal('statsModal')">✖</button></div><div class="modal-body" id="statsModalBody"></div></div></div>
    <div class="modal-backdrop" id="tryhardModal"><div class="pmd-box modal-card"><div class="modal-header"><div class="modal-title">💀 TORRE TRYHARD (A1 → C2)</div><button class="btn btn-red" onclick="closeModal('tryhardModal')">✖</button></div><div class="modal-body" id="tryhardModalBody"></div></div></div>
    <div class="modal-backdrop" id="tryhardFailModal"><div class="pmd-box modal-card compact" style="border-color:#ef476f;"><div class="modal-header"><div class="modal-title" style="color:#ef476f;">💀 ¡DERROTA TRYHARD!</div></div><div class="modal-body" id="tryhardFailBody" style="text-align:center;"></div></div></div>
    <div class="modal-backdrop" id="levelCompleteModal" style="z-index:250;"><div class="pmd-box modal-card compact hof-modal-card"><div class="modal-body" id="levelCompleteBody" style="text-align:center;padding:22px;"></div></div></div>
  `);

  /* -----------------------------------------------------------------------
     5. LÍDERES DE GIMNASIO, FONDOS DE GIMNASIO Y SONIDO DE GOLPES 8-BIT
     ----------------------------------------------------------------------- */
  const GYMS = {
    1:[["Brock","🪨","Roca","#a67c52","#5c4033"],["Misty","💧","Agua","#38bdf8","#f97316"],["Lt. Surge","⚡","Eléctrico","#facc15","#4d7c0f"],["Erika","🌿","Planta","#22c55e","#ec4899"],["Sabrina","🔮","Psíquico","#e11d48","#581c87"],["Giovanni","🌍","Tierra","#d97706","#1f2937"]],
    2:[["Pegaso","🕊️","Volador","#60a5fa","#1e3a8a"],["Blanca","🎀","Normal","#f472b6","#9d174d"],["Morti","👻","Fantasma","#a855f7","#312e81"],["Yasmina","⚙️","Acero","#94a3b8","#f8fafc"],["Débora","🐉","Dragón","#2563eb","#dc2626"]],
    3:[["Petra","🪨","Roca","#b45309","#78350f"],["Erico","⚡","Eléctrico","#facc15","#854d0e"],["Candela","🔥","Fuego","#ef4444","#991b1b"],["Norman","⭐","Normal","#64748b","#dc2626"],["Plubio","💧","Agua","#06b6d4","#0f766e"]],
    4:[["Roco","🪨","Roca","#dc2626","#78350f"],["Gardenia","🌿","Planta","#22c55e","#166534"],["Fantina","👻","Fantasma","#9333ea","#db2777"],["Inverna","❄️","Hielo","#38bdf8","#ec4899"],["Lectro","⚡","Eléctrico","#eab308","#1e293b"]],
    5:[["Millo","🌿","Trío","#22c55e","#14532d"],["Camila","⚡","Eléctrico","#facc15","#ec4899"],["Yakón","🌍","Tierra","#b45309","#451a03"],["Gerania","🕊️","Volador","#38bdf8","#f43f5e"],["Lirio","🐉","Dragón","#4f46e5","#1e1b4b"]],
    6:[["Violeta","🐛","Bicho","#a3e635","#65a30d"],["Corelia","🥊","Lucha","#ef4444","#facc15"],["Lem","⚡","Eléctrico","#3b82f6","#facc15"],["Valeria","✨","Hada","#f472b6","#db2777"],["Édel","❄️","Hielo","#38bdf8","#0c4a6e"]],
    7:[["Nereida","💧","Agua","#0ea5e9","#0369a1"],["Kiawe","🔥","Fuego","#f97316","#9a3412"],["Lulú","🌿","Planta","#22c55e","#15803d"],["Zarala","👻","Fantasma","#9333ea","#4c1d95"],["Kaudan","🥊","Kahuna","#f59e0b","#78350f"]],
    8:[["Percy","🌿","Planta","#22c55e","#166534"],["Cathy","💧","Agua","#0284c7","#075985"],["Judith","🥊","Lucha","#f97316","#1e293b"],["Nerio","🌙","Siniestro","#6b21a8","#111827"],["Roy","🐉","Dragón","#2563eb","#ea580c"]],
    9:[["Araceli","🐛","Bicho","#a3e635","#b45309"],["e-Nigma","⚡","Eléctrico","#06b6d4","#ec4899"],["Laureano","⭐","Normal","#64748b","#334155"],["Lima","👻","Fantasma","#9333ea","#facc15"],["Grusha","❄️","Hielo","#38bdf8","#0284c7"]]
  };
  const CHAMPS = [
    ["Azul","👑","Campeón","#2563eb","#eab308"],["Rojo","🔥","Leyenda","#dc2626","#111827"],["Lance","🐉","Campeón","#dc2626","#1d4ed8"],
    ["Máximo","⚙️","Campeón","#64748b","#38bdf8"],["Cintia","👑","Campeona","#111827","#ffd166"],["N","💚","Rey Plasma","#10b981","#111827"],
    ["Dianta","👑","Campeona","#f8fafc","#f472b6"],["Kukui","👑","Campeón","#10b981","#f59e0b"],["Lionel","👑","Campeón","#7c3aed","#ef4444"],
    ["Ságita","👑","Supercamp.","#1e1b4b","#00f5d4"]
  ];
  const GYM_COLS = {
    1:{w1:"#3b3330",w2:"#544741",p:"#7a6a61",f:"#8c7b70",c:"#c2b2a3",l:"#ef476f",lt:"#ffd166"},
    2:{w1:"#3b1f16",w2:"#5c2e1f",p:"#a63429",f:"#b07d4f",c:"#d9a86c",l:"#e63946",lt:"#ffbe0b"},
    3:{w1:"#0d2a42",w2:"#154266",p:"#266b9c",f:"#1f5e8a",c:"#7bdff2",l:"#ffffff",lt:"#90e0ef"},
    4:{w1:"#262c40",w2:"#394361",p:"#7a86a8",f:"#5c6784",c:"#cbd5e1",l:"#38bdf8",lt:"#e0fbfc"},
    5:{w1:"#120b24",w2:"#211342",p:"#4c1d95",f:"#1e1b4b",c:"#312e81",l:"#ff006e",lt:"#00f5d4"},
    6:{w1:"#2b143b",w2:"#47205e",p:"#7b2cbf",f:"#3d1c54",c:"#e0c3fc",l:"#ffd166",lt:"#ff9ebb"},
    7:{w1:"#421d12",w2:"#6e321a",p:"#b85d19",f:"#9e5a2b",c:"#f4d35e",l:"#ff5400",lt:"#ffbe0b"},
    8:{w1:"#1c1033",w2:"#2f1a54",p:"#5a189a",f:"#2d6a4f",c:"#52b788",l:"#ffffff",lt:"#ff006e"},
    9:{w1:"#0d2638",w2:"#16425b",p:"#3a7ca5",f:"#2f6690",c:"#81c3d7",l:"#72efdd",lt:"#ff70a6"}
  };

  function isTryhard() { return SAVE.gameMode === "tryhard_fr2es" || SAVE.gameMode === "tryhard_es2fr"; }
  function thKind() { return SAVE.gameMode === "tryhard_es2fr" ? "es2fr" : "fr2es"; }
  function getOrderedList() { const o = []; for (let lv=1;lv<=18;lv++) (LEVEL_MAP[lv]||[]).forEach(e=>o.push(e)); return o; }

  function getGymLeader() {
    if (!currentEntry) return null;
    const st = SAVE.tryhard[thKind()], lv = currentEntry.level;
    const list = lv <= 9 ? GYMS[lv] : CHAMPS;
    const [name,icon,gym,c1,c2] = list[Math.floor(st.current / 6) % list.length];
    return { name,icon,gym,c1,c2, isChamp:lv>9, slot:st.current%6, rem:6-(st.current%6) };
  }

  function updateGymHud() {
    const hud = document.getElementById("gymLeaderHud"), hp = document.getElementById("gymHpBox");
    if (!isTryhard() || !currentEntry) { hud.classList.remove("visible"); hp.classList.remove("visible"); return; }
    const g = getGymLeader();
    hud.classList.add("visible"); hud.classList.toggle("shiny-boss", g.isChamp); hp.classList.add("visible");
    document.getElementById("gymAvatar").innerHTML = `<svg viewBox="0 0 16 16" width="30" height="30" shape-rendering="crispEdges"><rect x="4" y="1" width="8" height="3" fill="${g.isChamp?"#ffd166":g.c1}"/><rect x="3" y="3" width="10" height="2" fill="${g.c1}"/><rect x="4" y="5" width="8" height="4" fill="#ffddb3"/><rect x="5" y="6" width="2" height="2" fill="#111"/><rect x="9" y="6" width="2" height="2" fill="#111"/><rect x="3" y="9" width="10" height="6" fill="${g.c2}"/><rect x="6" y="9" width="4" height="6" fill="${g.c1}"/></svg>`;
    document.getElementById("gymRole").textContent = g.isChamp ? `★ ${g.gym.toUpperCase()} ★` : `GIMNASIO ${g.gym.toUpperCase()}`;
    document.getElementById("gymName").textContent = `${g.icon} ${g.name.toUpperCase()}`;
    document.getElementById("gymTeamBalls").innerHTML = Array.from({length:6},(_,i)=>`<span class="gym-tball ${i<g.slot?"ko":""}"></span>`).join("");
    const f = document.getElementById("gymHpFill"); f.style.width = "100%"; f.classList.remove("low");
  }

  function playHitSfx() {
    const ctx = ensureAudio(); if (!ctx) return; const now = ctx.currentTime;
    const bs = Math.floor(ctx.sampleRate * 0.13), buf = ctx.createBuffer(1, bs, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i=0;i<bs;i++) d[i] = (Math.random()*2-1)*(1-i/bs);
    const ns = ctx.createBufferSource(); ns.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type="bandpass"; flt.frequency.setValueAtTime(900, now);
    const ng = ctx.createGain(); ng.gain.setValueAtTime(0.22, now); ng.gain.exponentialRampToValueAtTime(0.001, now+0.13);
    ns.connect(flt); flt.connect(ng); ng.connect(ctx.destination); ns.start(now);
    playTone(360, 0.12, "sawtooth", 0.12, 0);
    playTone(110, 0.28, "triangle", 0.1, 0.16);
  }

  function drawGymBg(time, lv) {
    const m = LEVEL_META[lv-1], gt = GYM_COLS[m.gen]||GYM_COLS[1], ch = m.shiny, w = bgCanvas.width, h = bgCanvas.height;
    bgCtx.fillStyle = ch?"#150c2b":gt.w1; bgCtx.fillRect(0,0,w,58);
    bgCtx.fillStyle = ch?"#27174d":gt.w2; bgCtx.fillRect(0,12,w,46);
    const sw = Math.sin(time*0.0022)*26;
    bgCtx.fillStyle = ch?"rgba(255,209,102,0.14)":"rgba(255,255,255,0.1)";
    bgCtx.beginPath(); bgCtx.moveTo(45,0); bgCtx.lineTo(15+sw,62); bgCtx.lineTo(75+sw,62); bgCtx.fill();
    bgCtx.beginPath(); bgCtx.moveTo(195,0); bgCtx.lineTo(165-sw,62); bgCtx.lineTo(225-sw,62); bgCtx.fill();
    [10,52,178,220].forEach(px => { bgCtx.fillStyle = ch?"#d4a017":gt.p; bgCtx.fillRect(px,6,10,54); bgCtx.fillStyle = ch?"#fff3b0":gt.lt; bgCtx.fillRect(px+3,12,4,8); });
    bgCtx.fillStyle = ch?"#2c1e52":gt.f; bgCtx.fillRect(0,58,w,h-58);
    bgCtx.fillStyle = ch?"#4a3282":gt.c; bgCtx.fillRect(42,66,156,28);
    bgCtx.fillStyle = ch?"#ffd166":gt.l; bgCtx.fillRect(42,66,156,2); bgCtx.fillRect(42,92,156,2); bgCtx.fillRect(44,79,152,2);
    bgCtx.fillStyle = "#fff"; bgCtx.fillRect(110,74,20,12);
    bgCtx.fillStyle = ch?"#4a3282":gt.c; bgCtx.fillRect(113,76,14,8);
  }

  /* -----------------------------------------------------------------------
     6. HOOKS DE MODOS: SUPREMA, CLÍNICA DE FALLOS, TRYHARD & SALÓN DE LA FAMA
     ----------------------------------------------------------------------- */
  const getCapPool = () => WORD_DB.filter(e => isCaptured(e.uid));
  const getMisPool = () => WORD_DB.filter(e => (SAVE.mistakes[e.uid]||0) > 0);

  switchGameMode = function (mode) {
    if (mode === "supreme" && !getCapPool().length) { SFX.wrong(); setDialogue("⚡ Captura al menos 1 palabra (5/5) para desbloquear Práctica Suprema.", "bad"); return; }
    if (mode === "mistakes" && !getMisPool().length) { SFX.discover(); setDialogue("🩺 ¡Sin fallos pendientes! Tu Clínica está impecable.", "good"); return; }
    SAVE.gameMode = mode;
    if (mode === "tryhard_fr2es") SAVE.dirMode = "fr2es";
    if (mode === "tryhard_es2fr") SAVE.dirMode = "es2fr";
    persistSave(); SFX.discover(); startEncounter();
  };

  const _origHint = useProgressiveHint;
  useProgressiveHint = function () {
    if (isTryhard()) { SFX.wrong(); setDialogue("💀 ¡Sin pistas en Modo Tryhard!", "bad"); return; }
    _origHint();
  };

  const _origOpenDisc = openDiscoveryModal;
  openDiscoveryModal = function (e) {
    if (isTryhard()) { isPaused = false; SFX.encounter(); if (SAVE.autoSpeak && SAVE.dirMode === "fr2es") speakFrench(e.fr); return; }
    _origOpenDisc(e);
  };

  const _origPick = pickNextEntry;
  pickNextEntry = function (force) {
    if (isTryhard()) {
      const list = getOrderedList(), st = SAVE.tryhard[thKind()];
      if (!list.length) return null;
      if (st.current >= list.length) st.current = 0;
      return list[st.current];
    }
    if (SAVE.gameMode === "supreme") {
      const pool = getCapPool(); if (!pool.length) { SAVE.gameMode = "vocab"; return _origPick(force); }
      let cs = pool.filter(e => e.uid !== lastEntryUid); if (!cs.length) cs = pool;
      const now = Date.now(), sc = cs.map(e => ({ e, w: Math.max(1, Math.round(1 + Math.min(200,(now-(getProg(e.uid).lastSeen||0))/3600000)/12 + (SAVE.mistakes[e.uid]||0)*6)) }));
      let r = Math.random() * sc.reduce((a,b)=>a+b.w, 0);
      for (const s of sc) { r -= s.w; if (r <= 0) return s.e; }
      return sc[0].e;
    }
    if (SAVE.gameMode === "mistakes") {
      const pool = getMisPool(); if (!pool.length) { SAVE.gameMode = "vocab"; persistSave(); return _origPick(false); }
      let cs = pool.filter(e => e.uid !== lastEntryUid); if (!cs.length) cs = pool;
      return cs[Math.floor(Math.random()*cs.length)];
    }
    return _origPick(force);
  };

  const _origDrawBg = drawBackground;
  drawBackground = function (t) {
    if (isTryhard() && currentEntry) { drawGymBg(t, currentEntry.level); return; }
    if ((SAVE.gameMode === "supreme" || SAVE.gameMode === "mistakes") && currentEntry) {
      const sv = SAVE.currentLevel; SAVE.currentLevel = currentEntry.level; _origDrawBg(t); SAVE.currentLevel = sv; return;
    }
    _origDrawBg(t);
  };

  const _origStart = startEncounter;
  startEncounter = function (sp = null, fd = false) {
    const h = document.getElementById("spriteHolder"); if (h) h.classList.remove("anim-ko-faint");
    _origStart(sp, fd);
    if (currentEntry && SAVE.gameMode !== "vocab") {
      const m = LEVEL_META[currentEntry.level-1];
      document.getElementById("arenaWrapper").classList.toggle("shiny-arena", m.shiny);
      document.getElementById("wordCard").classList.toggle("shiny", m.shiny);
      document.getElementById("portraitFrame").classList.toggle("shiny", m.shiny);
    }
    updateGymHud(); updateTopHUD();
  };

  // Salón de la Fama al completar un nivel al 100%
  function showHofPopup(lv, list) {
    isPaused = true; exitMobileTyping();
    const m = LEVEL_META[lv-1], bc = m.shiny?2500:1000, bx = m.shiny?1200:500;
    SAVE.coins += bc; SAVE.stats.totalCoinsEarned += bc; SAVE.xp += bx; persistSave(); updateTopHUD(); checkAchievements();
    [[523,0.11,0],[659,0.11,0.11],[784,0.11,0.22],[1046,0.22,0.33],[1318,0.4,0.6]].forEach(([f,d,t])=>playTone(f,d,"square",0.1,t));
    for (let i=0;i<36;i++) {
      const c = document.createElement("div"); c.className="hof-confetti"; c.textContent=["★","🎉","🪙","✨"][i%4];
      c.style.color=["#ffd166","#06d6a0","#4cc9f0","#ef476f"][i%4]; c.style.left=(Math.random()*100)+"vw"; document.body.appendChild(c);
      c.animate([{transform:"translate(0,0)",opacity:1},{transform:`translate(${(Math.random()-0.5)*160}px,105vh) rotate(540deg)`,opacity:0.2}],{duration:1800+Math.random()*1200,delay:Math.random()*400});
      setTimeout(()=>c.remove(),3200);
    }
    const nxt = lv < 18 ? lv + 1 : null;
    document.getElementById("levelCompleteBody").innerHTML = `
      <div style="font-size:58px;">${m.shiny?"👑":"🏅"}</div>
      <div style="font-family:var(--font-pixel);font-size:15px;color:#ffd166;margin:8px 0;">¡NIVEL ${lv} COMPLETADO!</div>
      <div style="font-family:var(--font-pixel);font-size:10px;color:#4cc9f0;margin-bottom:10px;">GEN ${m.gen}: ${m.region.toUpperCase()} (${m.cefr}) · 100% (${list.length}/${list.length})</div>
      <div class="hof-team" id="hofTeamGrid"></div>
      <div style="font-family:var(--font-pixel);font-size:11px;color:#06d6a0;margin:10px 0;">🎁 +${bc}🪙 · +${bx} XP</div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        ${nxt ? `<button class="btn btn-green" onclick="closeModal('levelCompleteModal');SAVE.currentLevel=${nxt};SAVE.gameMode='vocab';persistSave();startEncounter();">🚀 IR AL NV.${nxt}</button>` : ""}
        <button class="btn btn-primary" onclick="closeModal('levelCompleteModal')">✅ ¡GENIAL!</button>
      </div>`;
    const tg = document.getElementById("hofTeamGrid"), step = Math.max(1, Math.floor(list.length/6));
    for (let i=0;i<list.length && tg.children.length<6;i+=step) {
      const d = document.createElement("div"); d.className="hof-mon"; const img = document.createElement("img"); img.className="pixel-art";
      setPortraitWithFallback(img, list[i].dex, list[i].shiny, "Joyous"); d.appendChild(img); tg.appendChild(d);
    }
    document.getElementById("levelCompleteModal").classList.add("open");
  }

  const _origCorrect = handleCorrectCapture;
  handleCorrectCapture = function () {
    const e = currentEntry, wasBefore = e ? getProg(e.uid).count : 5, prevC = SAVE.coins, prevX = SAVE.xp;
    const leaderBefore = isTryhard() ? getGymLeader() : null;
    const k = isTryhard() ? thKind() : null;

    if (SAVE.gameMode === "supreme") {
      SAVE.stats.supremeHits++; SAVE.stats.supremeStreak++;
      if (SAVE.stats.supremeStreak > SAVE.stats.bestSupremeStreak) SAVE.stats.bestSupremeStreak = SAVE.stats.supremeStreak;
    }
    let healed = false;
    if (e && SAVE.mistakes[e.uid] > 0) {
      SAVE.mistakes[e.uid]--;
      if (SAVE.mistakes[e.uid] <= 0) { delete SAVE.mistakes[e.uid]; SAVE.stats.mistakesHealed++; healed = true; }
    }

    if (isTryhard()) {
      const st = SAVE.tryhard[k], list = getOrderedList();
      st.current++; st.lastCleared = e.fr;
      if (st.current > st.best) { st.best = st.current; st.bestWord = e.fr; st.bestLevel = e.level; }
      if (st.current >= list.length) { st.clears++; st.current = 0; SAVE.coins += 50000; SAVE.stats.totalCoinsEarned += 50000; spawnFloatMsg("👑 ¡TORRE COMPLETADA! +50.000🪙", "#ffd166"); }
    }

    _origCorrect();

    if (SAVE.gameMode === "supreme") {
      const ec = Math.round((SAVE.coins-prevC)*0.5), ex = Math.round((SAVE.xp-prevX)*0.5);
      SAVE.coins += ec; SAVE.stats.totalCoinsEarned += ec; SAVE.xp += ex;
    }

    if (isTryhard()) {
      const ec = Math.max(0, SAVE.coins-prevC), ex = Math.max(0, SAVE.xp-prevX);
      SAVE.coins += ec; SAVE.stats.totalCoinsEarned += ec; SAVE.xp += ex;
      const ball = document.getElementById("thrownBall"); if (ball) { ball.style.display="none"; ball.classList.remove("anim-wobble"); }
      playHitSfx();
      const h = document.getElementById("spriteHolder");
      if (h) {
        const s = document.createElement("div"); s.className="attack-slash"; s.textContent="💥"; h.appendChild(s);
        setTimeout(()=>s.remove(), 450); setTimeout(()=>h.classList.add("anim-ko-faint"), 220);
      }
      const f = document.getElementById("gymHpFill"); if (f) { f.classList.add("low"); f.style.width="0%"; }
      if (leaderBefore && (SAVE.tryhard[k].current % 6 === 0)) {
        SAVE.coins += 300; SAVE.stats.totalCoinsEarned += 300;
        spawnFloatMsg(`🏅 ¡DERROTASTE A ${leaderBefore.name.toUpperCase()}! +300🪙`, "#ffd166");
        setDialogue(`🏅 ¡VICTORIA contra ${leaderBefore.icon} ${leaderBefore.name}! (+300🪙)`, "gold");
      }
    }

    if (healed) spawnFloatMsg("💊 ¡FALLO CURADO!", "#06d6a0");
    persistSave(); updateTopHUD(); checkAchievements();

    // Detectar 100% de nivel completado
    if (e && wasBefore < 5 && getProg(e.uid).count >= 5) {
      const list = LEVEL_MAP[e.level] || [];
      if (list.length && SAVE.completedLevels[e.level] !== list.length && list.every(x => isCaptured(x.uid))) {
        SAVE.completedLevels[e.level] = list.length; persistSave();
        setTimeout(() => showHofPopup(e.level, list), 2100);
      }
    }
  };

  function triggerTryhardFail(reason) {
    if (isAnimating || !currentEntry) return;
    isAnimating = true; isPaused = true; exitMobileTyping();
    SFX.wrong(); setTimeout(() => SFX.flee(), 160);
    const k = thKind(), st = SAVE.tryhard[k], list = getOrderedList(), e = currentEntry;
    const pos = st.current + 1, cleared = st.current;
    st.runs++; st.lastFailIdx = pos; st.lastFailWord = e.fr; st.lastFailAns = e.es[0]; st.current = 0; st.lastCleared = "";
    SAVE.mistakes[e.uid] = Math.min(5, (SAVE.mistakes[e.uid]||0)+1); SAVE.streak = 0;
    persistSave(); updateTopHUD();
    if (SAVE.autoSpeak) speakFrench(e.fr);

    document.getElementById("tryhardFailBody").innerHTML = `
      <div style="color:#ff8fa3;margin-bottom:8px;">${reason}</div>
      <div style="background:var(--panel-inner);border:3px solid var(--accent-yellow);border-radius:8px;padding:12px;margin:8px 0;">
        <div style="font-family:var(--font-pixel);font-size:9px;color:var(--accent-blue);">CAÍSTE EN #${pos}/${list.length} · NV.${e.level} (${e.cefr})</div>
        <div style="font-family:var(--font-word);font-weight:800;font-size:32px;color:#fff;margin:6px 0;">${e.fr}</div>
        <div style="font-family:var(--font-pixel);font-size:12px;color:var(--accent-green);">${e.es.join(", ").toUpperCase()}</div>
      </div>
      <div style="margin:10px 0;">Superadas: <strong>${cleared}</strong> | 🏆 Récord: <strong style="color:var(--accent-yellow);">${st.best}/${list.length}</strong></div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-red" onclick="document.getElementById('tryhardFailModal').classList.remove('open');isAnimating=false;isPaused=false;startEncounter();">🔥 REINTENTAR #1</button>
        <button class="btn btn-dark" onclick="document.getElementById('tryhardFailModal').classList.remove('open');openTryhardModal();">🏰 VER TORRE</button>
      </div>`;
    document.getElementById("tryhardFailModal").classList.add("open");
  }

  const _origWrong = handleWrongAnswer;
  handleWrongAnswer = function () {
    if (SAVE.gameMode === "supreme") SAVE.stats.supremeStreak = 0;
    if (isTryhard()) { SAVE.stats.attempts++; triggerTryhardFail("❌ Fallo en Modo Tryhard — ¡Vuelves al #1!"); return; }
    _origWrong();
  };
  const _origTimeout = handleTimeOut;
  handleTimeOut = function (sk = false) {
    if (SAVE.gameMode === "supreme") SAVE.stats.supremeStreak = 0;
    if (isTryhard()) { if (!sk) SAVE.stats.attempts++; triggerTryhardFail(sk ? "💨 Saltaste — ¡Vuelves al #1!" : "⏰ Tiempo agotado — ¡Vuelves al #1!"); return; }
    _origTimeout(sk);
  };

  /* -----------------------------------------------------------------------
     7. HUD, MODALES (LOGROS, TORRE, FLASHCARDS, STATS), OFFLINE & CROSS-SAVE
     ----------------------------------------------------------------------- */
  const _origHud = updateTopHUD;
  updateTopHUD = function () {
    _origHud();
    const ac = document.getElementById("statAchCount"); if (ac) ac.textContent = Object.keys(SAVE.achievements).length;
    const bs = document.getElementById("btnModeSupreme"), bm = document.getElementById("btnModeMistakes");
    const tf = document.getElementById("btnModeTryhardFr"), te = document.getElementById("btnModeTryhardEs"), bn = document.getElementById("btnModeNormal");
    if (bn) bn.className = "mode-btn" + (SAVE.gameMode==="vocab"?" active":"");
    if (bs) { bs.className = "mode-btn" + (SAVE.gameMode==="supreme"?" active-supreme":""); bs.textContent = `⚡ SUPREMA (${getCapPool().length})`; }
    if (bm) { bm.className = "mode-btn" + (SAVE.gameMode==="mistakes"?" active-mistakes":""); bm.textContent = `🩺 FALLOS (${getMisPool().length})`; }
    if (tf) { tf.className = "mode-btn" + (SAVE.gameMode==="tryhard_fr2es"?" active-tryhard":""); tf.textContent = `💀 FR→ES (#${SAVE.tryhard.fr2es.current+1})`; }
    if (te) { te.className = "mode-btn" + (SAVE.gameMode==="tryhard_es2fr"?" active-tryhard":""); te.textContent = `💀 ES→FR (#${SAVE.tryhard.es2fr.current+1})`; }

    if (SAVE.gameMode === "supreme") {
      document.getElementById("levelBadge").textContent = "⚡ SUPREMA";
      document.getElementById("levelName").textContent = "PRÁCTICA SUPREMA (+50% 🪙 Y XP)";
      document.getElementById("levelSub").textContent = `Repaso SRS de tus ${getCapPool().length} palabras capturadas · Racha: ${SAVE.stats.supremeStreak}`;
    } else if (SAVE.gameMode === "mistakes") {
      document.getElementById("levelBadge").textContent = "🩺 CLÍNICA";
      document.getElementById("levelName").textContent = "CLÍNICA DE FALLOS";
      document.getElementById("levelSub").textContent = `${getMisPool().length} pendientes · Curados: ${SAVE.stats.mistakesHealed}`;
    } else if (isTryhard()) {
      const k = thKind(), st = SAVE.tryhard[k], list = getOrderedList(), m = currentEntry ? LEVEL_META[currentEntry.level-1] : LEVEL_META[0];
      document.getElementById("levelBadge").textContent = `💀 #${st.current+1}/${list.length}`;
      document.getElementById("levelName").textContent = `TRYHARD ${k==="fr2es"?"FR→ES":"ES→FR"} · ${m.cefr} · x2 🪙`;
      document.getElementById("levelSub").textContent = `🏆 Récord: #${st.best}/${list.length}${st.bestWord?` (${st.bestWord})`:""} · 1 fallo = #1`;
    }
    updateGymHud();
  };

  window.openAchievementsModal = function () {
    isPaused = true; SFX.click(); checkAchievements(true);
    document.getElementById("achModalProgress").textContent = `${Object.keys(SAVE.achievements).length}/${ACHIEVEMENTS.length}`;
    const g = document.getElementById("achGrid"); g.innerHTML = "";
    ACHIEVEMENTS.forEach(a => {
      const done = Boolean(SAVE.achievements[a.id]);
      const c = document.createElement("div");
      c.className = "ach-card" + (done?" unlocked":"") + (a.id==="platinum_master"?" platinum-ach":"");
      c.innerHTML = `<div class="ach-icon">${done?a.icon:"🔒"}</div><div><div class="ach-name">${a.name} ${done?"✅":""}</div><div class="ach-desc">${a.desc}</div><div class="ach-rew">+${a.coins}🪙${a.reward?` + ${a.reward.label}`:""}</div></div>`;
      if (a.id === "platinum_master") g.prepend(c); else g.appendChild(c);
    });
    document.getElementById("achievementsModal").classList.add("open");
  };

  window.openTryhardModal = function () {
    isPaused = true; SFX.click();
    const list = getOrderedList();
    const card = (k, title, mode) => {
      const st = SAVE.tryhard[k]; let off = 0;
      const floors = LEVEL_META.map(m => {
        const cnt = (LEVEL_MAP[m.id]||[]).length, s = off, e = off + cnt; off = e;
        let cls = "tower-floor"; if (st.current>=e && cnt) cls+=" cleared"; else if (st.current>=s && st.current<e) cls+=" current"; else if (st.best>s) cls+=" best";
        return `<div class="${cls}">Nv.${m.id}${m.shiny?"★":""}</div>`;
      }).join("");
      return `<div style="background:var(--panel-inner);border:3px solid ${k==="fr2es"?"#ef476f":"#c77dff"};border-radius:8px;padding:12px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong style="font-family:var(--font-pixel);font-size:10px;color:var(--accent-yellow);">${title} (${list.length})</strong>
          <button class="btn btn-red" onclick="closeModal('tryhardModal');switchGameMode('${mode}');">▶️ CONTINUAR #${st.current+1}</button>
        </div>
        <div style="font-size:19px;">📍 Actual: <strong>#${st.current+1}/${list.length}</strong> | 🏆 Récord: <strong style="color:var(--accent-yellow);">${st.best}</strong> | 💀 Intentos: <strong>${st.runs}</strong> | 🏯 Completadas: <strong>${st.clears}</strong></div>
        <div style="font-size:17px;color:#f5c2cd;margin:4px 0;">${st.lastFailWord ? `Última caída: #${st.lastFailIdx} "${st.lastFailWord}" (${st.lastFailAns})` : "Sin caídas aún."}</div>
        <div class="tower-floors">${floors}</div>
      </div>`;
    };
    document.getElementById("tryhardModalBody").innerHTML = card("fr2es","💀 TRYHARD FR → ES","tryhard_fr2es") + card("es2fr","💀 TRYHARD ES → FR","tryhard_es2fr");
    document.getElementById("tryhardModal").classList.add("open");
  };

  // Flashcards
  let fcDeck=[], fcIdx=0, fcFlip=false;
  window.openFlashcardsModal = function () { isPaused=true; SFX.click(); initFlashcards(); document.getElementById("flashcardsModal").classList.add("open"); };
  window.initFlashcards = function () {
    const f = document.getElementById("fcFilter").value, lv = LEVEL_MAP[SAVE.currentLevel]||[];
    fcDeck = f==="unmastered"?lv.filter(e=>!isCaptured(e.uid)) : f==="all_level"?[...lv] : f==="mistakes"?getMisPool() : getCapPool();
    fcIdx=0; fcFlip=false; drawFc();
  };
  function drawFc() {
    const fr = document.getElementById("fcFront"), bk = document.getElementById("fcBack");
    document.getElementById("fcCounter").textContent = fcDeck.length ? `${fcIdx+1}/${fcDeck.length}` : "0/0";
    if (!fcDeck.length) { fr.style.display="block"; bk.style.display="none"; fr.innerHTML=`<div style="color:var(--text-muted)">Sin tarjetas en este filtro.</div>`; return; }
    const e = fcDeck[fcIdx];
    fr.innerHTML = `<div style="font-family:var(--font-pixel);font-size:9px;color:var(--accent-blue);margin-bottom:8px;">NV.${e.level} (${e.cefr}) · ${e.tag}</div><div style="font-family:var(--font-word);font-weight:800;font-size:38px;color:#fff;">${e.fr}</div><div style="font-size:17px;color:var(--text-muted);margin-top:10px;">(Clic o ESPACIO para voltear)</div>`;
    bk.innerHTML = `<div style="font-family:var(--font-pixel);font-size:15px;color:var(--accent-green);margin-bottom:6px;">${e.es[0].toUpperCase()}</div>${e.es.length>1?`<div style="color:var(--text-muted)">También: ${e.es.slice(1).join(", ")}</div>`:""}`;
    fr.style.display = fcFlip?"none":"block"; bk.style.display = fcFlip?"block":"none";
  }
  window.flipFlashcard = function () { if (!fcDeck.length) return; fcFlip=!fcFlip; SFX.click(); drawFc(); if (fcFlip) speakFlashcard(); };
  window.stepFlashcard = function (d) { if (!fcDeck.length) return; fcIdx=(fcIdx+d+fcDeck.length)%fcDeck.length; fcFlip=false; SFX.click(); drawFc(); };
  window.speakFlashcard = function () { if (fcDeck.length) speakFrench(fcDeck[fcIdx].fr); };

  // Stats CEFR A1-C2
  window.openStatsModal = function () {
    isPaused = true; SFX.click();
    const acc = SAVE.stats.attempts ? Math.min(100, Math.round((SAVE.stats.hits/SAVE.stats.attempts)*100)) : 100;
    const cefrs = ["A1","A2","B1","B2","C1","C2"].map(c => {
      const all = WORD_DB.filter(e=>e.cefr===c), done = all.filter(e=>isCaptured(e.uid)).length, pct = all.length?Math.round((done/all.length)*100):0;
      return `<div class="cefr-row"><strong style="width:90px;">CEFR ${c}</strong><div class="cefr-track"><div class="cefr-fill" style="width:${pct}%"></div></div><div style="width:120px;text-align:right;font-size:17px;color:var(--accent-yellow);">${pct}% (${done}/${all.length})</div></div>`;
    }).join("");
    document.getElementById("statsModalBody").innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><div>🎯 Precisión</div><div class="stat-card-num">${acc}%</div></div>
        <div class="stat-card"><div>🇫🇷 Capturadas</div><div class="stat-card-num">${countCaptured()}/${WORD_DB.length}</div></div>
        <div class="stat-card"><div>⚡ Críticos</div><div class="stat-card-num">${SAVE.stats.crits}</div></div>
        <div class="stat-card"><div>🔥 Mejor Racha</div><div class="stat-card-num">${SAVE.bestStreak}</div></div>
        <div class="stat-card"><div>🪙 Ganadas</div><div class="stat-card-num">${SAVE.stats.totalCoinsEarned}</div></div>
        <div class="stat-card"><div>💀 Récord Tryhard</div><div class="stat-card-num">${bestTryhardMax()}</div></div>
      </div>
      <div style="font-family:var(--font-pixel);font-size:10px;color:var(--accent-blue);margin:10px 0 8px;">DOMINIO POR NIVEL CEFR</div>
      ${cefrs}
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
        <button class="btn btn-red" onclick="closeModal('statsModal');openTryhardModal();">🏰 VER TORRE TRYHARD</button>
        ${getMisPool().length ? `<button class="btn btn-primary" onclick="closeModal('statsModal');switchGameMode('mistakes');">🩺 IR A CLÍNICA DE FALLOS</button>` : ""}
      </div>`;
    document.getElementById("statsModal").classList.add("open");
  };

  /* -----------------------------------------------------------------------
     8. DESCARGADOR DE SPRITES OFFLINE + CROSS-SAVE GITHUB GIST EN ⚙️ AJUSTES
     ----------------------------------------------------------------------- */
  const SPRITE_CACHE_NAME = "pokefrancais-sprites-v1";
  let dlRun = false, dlStop = false;

  async function cacheIfNew(cache, url) {
    if (await cache.match(url)) return true;
    try { const r = await fetch(url, { mode:"cors" }); if (r && r.ok) { await cache.put(url, r.clone()); return true; } } catch {}
    return false;
  }
  window.runOfflineSpriteDownload = async function (scope) {
    if (!("caches" in window)) return;
    if (dlRun) { dlStop = true; return; }
    const map = new Map(), add = (d, s) => map.set(`${d}_${s?1:0}`, { d, s:Boolean(s) });
    if (scope === "level") { (LEVEL_MAP[SAVE.currentLevel]||[]).forEach(e=>add(e.dex,e.shiny)); add(SAVE.equipped.buddy.dex, SAVE.equipped.buddy.shiny); }
    else for (let i=1;i<=1025;i++) add(i, false);
    const list = Array.from(map.values()), anim = scope !== "portraits";
    const st = document.getElementById("spriteCacheStatus"), bar = document.getElementById("spriteDlFill"), sb = document.getElementById("btnStopSpDl");
    dlRun = true; dlStop = false; if (sb) sb.style.display = "inline-flex";
    const cache = await caches.open(SPRITE_CACHE_NAME);
    let done = 0, cur = 0;
    async function worker() {
      while (cur < list.length && !dlStop) {
        const it = list[cur++], d4 = pad4(it.d);
        const pUrl = it.s ? `${PMD_BASE}/portrait/${d4}/0000/0001/Normal.png` : `${PMD_BASE}/portrait/${d4}/Normal.png`;
        if (!(await cacheIfNew(cache, pUrl))) await cacheIfNew(cache, getPokeApiSprite(it.d, it.s));
        if (anim) {
          const base = it.s ? `${PMD_BASE}/sprite/${d4}/0000/0001` : `${PMD_BASE}/sprite/${d4}`;
          let xr = await cache.match(`${base}/AnimData.xml`);
          if (!xr) { try { const f = await fetch(`${base}/AnimData.xml`, {mode:"cors"}); if (f.ok) { await cache.put(`${base}/AnimData.xml`, f.clone()); xr = f; } } catch {} }
          if (xr) {
            try {
              const doc = new DOMParser().parseFromString(await xr.text(), "text/xml"), an = Array.from(doc.querySelectorAll("Anim"));
              const fa = n => an.find(a=>a.querySelector("Name")?.textContent===n);
              let ch = fa("Idle")||fa("Walk")||an[0]; const cp = ch?.querySelector("CopyOf")?.textContent; if (cp) ch = fa(cp)||ch;
              if (ch) await cacheIfNew(cache, `${base}/${ch.querySelector("Name")?.textContent||"Idle"}-Anim.png`);
            } catch {}
          }
        }
        done++;
        if (done%4===0 || done===list.length) { const p = Math.round((done/list.length)*100); if (st) st.textContent=`Descargando: ${done}/${list.length} (${p}%)`; if (bar) bar.style.width=p+"%"; }
      }
    }
    await Promise.all(Array.from({length:8}, worker));
    dlRun = false; if (sb) sb.style.display="none";
    if (st) st.textContent = dlStop ? `⏸️ Pausado (${done}/${list.length}).` : `✅ ¡${list.length} Pokémon listos sin conexión!`;
  };

  // Cross-Save en la nube (GitHub Secret Gist separado: pokefrancais_cloud_save.json)
  const CLOUD_KEY = "pokefrancais_cloud_cfg_v1", GIST_FILE = "pokefrancais_cloud_save.json";
  let CLOUD = Object.assign({ token:"", gistId:"", autoSync:true, lastSync:0 }, JSON.parse(localStorage.getItem(CLOUD_KEY)||"{}"));
  const saveCloud = () => localStorage.setItem(CLOUD_KEY, JSON.stringify(CLOUD));

  function mergeSaves(loc, rem) {
    if (!rem || typeof rem !== "object") return loc;
    const ln = (loc.savedAt||0) >= (rem.savedAt||0), b = JSON.parse(JSON.stringify(ln?loc:rem)), o = ln?rem:loc;
    b.progress = b.progress||{};
    Object.entries(o.progress||{}).forEach(([u,p]) => { const c = b.progress[u]; b.progress[u] = c ? { seen:c.seen||p.seen, count:Math.max(c.count||0,p.count||0), lastSeen:Math.max(c.lastSeen||0,p.lastSeen||0) } : p; });
    b.achievements = Object.assign({}, o.achievements||{}, b.achievements||{});
    b.completedLevels = Object.assign({}, o.completedLevels||{}, b.completedLevels||{});
    ["balls","themes","particles","auras","titles"].forEach(k => { b.owned[k] = Array.from(new Set([...(b.owned[k]||[]), ...((o.owned&&o.owned[k])||[])])); });
    b.xp = Math.max(b.xp||0, o.xp||0); b.bestStreak = Math.max(b.bestStreak||0, o.bestStreak||0);
    ["hits","attempts","crits","es2frHits","bestNoHintStreak","totalCoinsEarned","supremeHits","bestSupremeStreak","mistakesHealed"].forEach(k => b.stats[k] = Math.max(b.stats[k]||0, (o.stats&&o.stats[k])||0));
    if (b.tryhard && o.tryhard) ["fr2es","es2fr"].forEach(k => { if ((o.tryhard[k]?.best||0) > (b.tryhard[k]?.best||0)) { b.tryhard[k].best=o.tryhard[k].best; b.tryhard[k].bestWord=o.tryhard[k].bestWord; } b.tryhard[k].runs=Math.max(b.tryhard[k].runs||0,o.tryhard[k]?.runs||0); b.tryhard[k].clears=Math.max(b.tryhard[k].clears||0,o.tryhard[k]?.clears||0); });
    b.savedAt = Date.now(); return b;
  }

  async function ghReq(path, opts = {}) {
    const r = await fetch(`https://api.github.com${path}`, { ...opts, headers:{ Authorization:`Bearer ${CLOUD.token}`, Accept:"application/vnd.github+json", "Content-Type":"application/json" } });
    if (!r.ok) throw new Error(r.status); return r.json();
  }
  let syncBusy = false, syncTimer = null;
  window.syncFrCloud = async function (silent = false) {
    if (!CLOUD.token || !navigator.onLine || syncBusy) return;
    syncBusy = true;
    const el = document.getElementById("cloudSyncStatus");
    if (!silent && el) el.textContent = "☁️ Sincronizando...";
    try {
      if (!CLOUD.gistId) {
        const list = await ghReq("/gists?per_page=50");
        const f = list.find(g => g.files && g.files[GIST_FILE]);
        if (f) { CLOUD.gistId = f.id; saveCloud(); }
      }
      if (CLOUD.gistId) {
        const g = await ghReq(`/gists/${CLOUD.gistId}`), fl = g.files && g.files[GIST_FILE];
        if (fl) {
          const txt = fl.truncated && fl.raw_url ? await fetch(fl.raw_url).then(r=>r.text()) : fl.content;
          const mg = mergeSaves(SAVE, JSON.parse(txt));
          localStorage.setItem(SAVE_KEY, JSON.stringify(mg)); SAVE = loadSave(); buildDatabase(); applyCosmetics(); updateTopHUD();
        }
        await ghReq(`/gists/${CLOUD.gistId}`, { method:"PATCH", body:JSON.stringify({ files:{ [GIST_FILE]:{ content:JSON.stringify(SAVE) } } }) });
      } else {
        const cr = await ghReq("/gists", { method:"POST", body:JSON.stringify({ description:"POKÉFRANÇAIS Cloud Cross-Save", public:false, files:{ [GIST_FILE]:{ content:JSON.stringify(SAVE) } } }) });
        CLOUD.gistId = cr.id;
      }
      CLOUD.lastSync = Date.now(); saveCloud();
      if (el) { el.textContent = `✅ Sincronizado (${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})})`; el.style.color="var(--accent-green)"; }
      if (!silent) SFX.discover();
    } catch { if (el) { el.textContent = "❌ Error (revisa tu token 'gist')."; el.style.color="var(--accent-red)"; } }
    finally { syncBusy = false; }
  };
  window.saveFrCloudToken = function () {
    const v = (document.getElementById("cloudTokenInput")?.value||"").trim();
    if (v !== CLOUD.token) CLOUD.gistId = ""; CLOUD.token = v; saveCloud();
    if (v) syncFrCloud(false);
  };

  const _origPersist = persistSave;
  persistSave = function () {
    _origPersist();
    if (CLOUD.token && navigator.onLine) { clearTimeout(syncTimer); syncTimer = setTimeout(() => syncFrCloud(true), 18000); }
  };
  window.addEventListener("online", () => CLOUD.token && syncFrCloud(true));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && CLOUD.token && navigator.onLine) { clearTimeout(syncTimer); syncFrCloud(true); } });

  // Inyectar Sprites Offline + Cross-Save en ⚙️ AJUSTES
  document.getElementById("settingsModalBody").insertAdjacentHTML("beforeend", `
    <div class="setting-row" style="flex-direction:column;align-items:stretch;">
      <div><strong>📦 Sprites Offline (Modo Avión)</strong><br><small id="spriteCacheStatus" style="color:var(--accent-blue)">Descarga los Pokémon para verlos sin internet</small></div>
      <div class="mini-bar" style="margin:6px 0;"><div class="mini-bar-fill" id="spriteDlFill" style="width:0%"></div></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn btn-green" onclick="runOfflineSpriteDownload('level')">📥 NIVEL ACTUAL</button>
        <button class="btn btn-blue" onclick="runOfflineSpriteDownload('portraits')">📥 1025 RETRATOS</button>
        <button class="btn btn-purple" onclick="runOfflineSpriteDownload('anim')">📥 TODOS ANIMADOS</button>
        <button class="btn btn-red" id="btnStopSpDl" style="display:none;" onclick="runOfflineSpriteDownload('stop')">⏹️</button>
      </div>
    </div>
    <div class="setting-row" style="flex-direction:column;align-items:stretch;border-bottom:none;">
      <div><strong>☁️ Cross-Save PC ↔ Móvil (GitHub Gist)</strong><br><small id="cloudSyncStatus" style="color:var(--text-muted)">${CLOUD.token?"Conectado (mismo token ghp_ que PokéKanji)":"Pega tu token ghp_ con permiso 'gist'"}</small></div>
      <div style="display:flex;gap:6px;margin-top:6px;">
        <input type="password" id="cloudTokenInput" value="${CLOUD.token}" placeholder="Token ghp_..." style="flex:1;background:var(--panel-inner);color:#fff;border:2px solid #4e608f;border-radius:4px;padding:6px;">
        <button class="btn btn-green" onclick="saveFrCloudToken()">🔄 SINCRONIZAR</button>
      </div>
    </div>
  `);

  document.addEventListener("keydown", e => {
    if (document.getElementById("flashcardsModal").classList.contains("open")) {
      if (e.key === " ") { e.preventDefault(); flipFlashcard(); }
      else if (e.key === "ArrowRight") stepFlashcard(1);
      else if (e.key === "ArrowLeft") stepFlashcard(-1);
    }
  });

  // Arranque Pro
  applyCosmetics();
  checkAchievements(true);
  updateTopHUD();
  if (CLOUD.token && navigator.onLine) setTimeout(() => syncFrCloud(true), 2200);
})();