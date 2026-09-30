/* ReadWell — a digital word-family flip book.
   Left flap = onset, right page = rime. Flip the flap, read the word. */

(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const el = {
    home: $('home'), book: $('book'), stickers: $('stickers'),
    shelf: $('shelf'), stickerSheet: $('stickerSheet'), stickerTagline: $('stickerTagline'),
    back: $('backBtn'), starsBtn: $('starsBtn'), starCount: $('starCount'),
    flipbook: $('flipbook'), flap: $('flap'), picture: $('picture'),
    onset: $('onset'), rime: $('rime'), tab: $('tab'),
    prev: $('prevBtn'), next: $('nextBtn'), wordBtn: $('wordBtn'),
    say: $('sayBtn'), sound: $('soundBtn'), game: $('gameBtn'),
    gameBar: $('gameBar'), hearAgain: $('hearAgain'), gameScore: $('gameScore'),
    feedback: $('feedback'), confetti: $('confetti'), hint: $('hint'),
  };

  const HINT_BROWSE = 'Tap the word, or press \u25b2 \u25bc to flip.';

  const STORE_KEY = 'readwell:stars:v1';
  const state = {
    screen: 'home',
    family: null,
    wordIndex: 0,
    animating: false,
    stars: loadStars(),
    game: null,
  };

  /* ── Saved progress ─────────────────────────────────── */

  function loadStars() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) { return new Set(); }
  }

  function saveStars() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...state.stars])); } catch (e) {}
  }

  function awardStar(word) {
    if (state.stars.has(word)) return false;
    state.stars.add(word);
    saveStars();
    paintStarCount(true);
    return true;
  }

  function paintStarCount(pop) {
    el.starCount.textContent = state.stars.size;
    if (pop) {
      el.starsBtn.classList.remove('pop');
      void el.starsBtn.offsetWidth;      // restart the animation
      el.starsBtn.classList.add('pop');
    }
  }

  /* ── Talking ────────────────────────────────────────── */

  const speech = window.speechSynthesis;
  let voice = null;

  function pickVoice() {
    if (!speech) return;
    const voices = speech.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang));
    if (!voices.length) return;
    const preferred = ['Samantha', 'Karen', 'Google US English', 'Daniel', 'Moira'];
    voice = voices.find(v => preferred.some(p => v.name.includes(p)))
         || voices.find(v => /en-US/i.test(v.lang))
         || voices[0];
  }
  if (speech) {
    pickVoice();
    speech.addEventListener('voiceschanged', pickVoice);
  }

  function speak(text, rate = 0.9) {
    return new Promise(resolve => {
      if (!speech || !window.SpeechSynthesisUtterance) return resolve();
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        if (voice) u.voice = voice;
        u.rate = rate;
        u.pitch = 1.1;
        u.onend = resolve;
        u.onerror = resolve;
        speech.speak(u);
        // Safari occasionally drops onend; never hang the sequence.
        setTimeout(resolve, 2600);
      } catch (e) { resolve(); }
    });
  }

  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* Speech engines read bare letters as letter *names* ("bee", "see"), which is
     the opposite of what a phonics reader needs. These spellings coax the
     engine into the letter's sound instead. */
  const LETTER_SOUND = {
    b: 'buh', c: 'kuh', d: 'duh', f: 'fff', g: 'guh', h: 'huh', j: 'juh',
    k: 'kuh', l: 'lll', m: 'mmm', n: 'nnn', p: 'puh', q: 'kwuh', r: 'rrr',
    s: 'sss', t: 'tuh', v: 'vvv', w: 'wuh', x: 'ks', y: 'yuh', z: 'zzz',
  };
  const CLUSTER_SOUND = {
    ch: 'chuh', sh: 'shhh', th: 'thh', wh: 'wuh', qu: 'kwuh',
    kn: 'nnn', ph: 'fff', sch: 'sk',
  };
  const RIME_SOUND = {
    ay: 'ayy', ake: 'ayk', ice: 'ice', ine: 'ine', ail: 'ale',
    eep: 'eep', ing: 'ing', ell: 'ell', ick: 'ick', ock: 'ock',
    uck: 'uck', and: 'and', ain: 'ane', ight: 'ite', ee: 'eee',
    ool: 'oool', oon: 'oon', oat: 'oat',
  };

  function onsetSound(on) {
    if (CLUSTER_SOUND[on]) return CLUSTER_SOUND[on];
    // A flap holding a whole syllable ("ball" in balloon) is read as a word;
    // blends never contain a vowel, so this test separates the two cleanly.
    if (/[aeiou]/.test(on)) return on;
    // Blends: sound each letter, but keep known digraphs whole (e.g. "shr").
    const parts = [];
    for (let i = 0; i < on.length; i++) {
      const pair = on.slice(i, i + 2);
      if (CLUSTER_SOUND[pair]) { parts.push(CLUSTER_SOUND[pair]); i++; }
      else parts.push(LETTER_SOUND[on[i]] || on[i]);
    }
    return parts.join(' ');
  }

  const rimeSound = rime => RIME_SOUND[rime] || rime;

  /* ── Screens ────────────────────────────────────────── */

  function show(screen) {
    state.screen = screen;
    el.home.classList.toggle('hidden', screen !== 'home');
    el.book.classList.toggle('hidden', screen !== 'book');
    el.stickers.classList.toggle('hidden', screen !== 'stickers');
    el.back.classList.toggle('hidden', screen === 'home');
    window.scrollTo(0, 0);
  }

  function buildHome() {
    el.shelf.innerHTML = '';
    LEVELS.forEach(level => {
      const families = FAMILIES.filter(f => f.level === level.id);
      if (!families.length) return;

      const box = document.createElement('section');
      box.className = 'level';
      const h2 = document.createElement('h2');
      h2.textContent = level.name;
      if (level.hint) {
        const small = document.createElement('small');
        small.textContent = level.hint;
        h2.appendChild(small);
      }
      box.appendChild(h2);

      const grid = document.createElement('div');
      grid.className = 'tabs';
      families.forEach(family => {
        const known = family.words.filter(w => state.stars.has(w.text)).length;
        const card = document.createElement('button');
        card.className = 'tab-card';
        card.style.setProperty('--c', family.color);
        card.innerHTML =
          `<span class="rime-name">-${family.rime}</span>` +
          `<span class="peek">${family.words.slice(0, 3).map(w => w.emoji).join('')}</span>` +
          (known ? `<span class="done">${known}/${family.words.length}</span>` : '');
        card.addEventListener('click', () => openBook(family));
        grid.appendChild(card);
      });
      box.appendChild(grid);
      el.shelf.appendChild(box);
    });
  }

  function openBook(family) {
    state.family = family;
    state.wordIndex = 0;
    endGame(false);
    document.documentElement.style.setProperty('--family', family.color);
    el.tab.textContent = '-' + family.rime;
    el.rime.textContent = family.rime;
    show('book');
    paintFlap();   // must run after the screen is visible, or it measures zero
  }

  const currentWord = () => state.family.words[state.wordIndex];

  function paintFlap() {
    const w = currentWord();
    el.picture.textContent = w.emoji;
    el.onset.textContent = w.on;
    fitLetters();
  }

  /* Long words ("spring", "-ock") must shrink to stay on the page. Both halves
     get the same size, so the word still reads as one word. */
  function fitLetters() {
    el.onset.style.fontSize = '';
    el.rime.style.fontSize = '';
    const base = parseFloat(getComputedStyle(el.onset).fontSize) || 84;
    const room = node => {
      const avail = node.parentElement.clientWidth - 18;
      const width = node.scrollWidth;
      return width > 0 && avail > 0 ? avail / width : 1;
    };
    const size = Math.max(26, base * Math.min(1, room(el.onset), room(el.rime)));
    el.onset.style.fontSize = size + 'px';
    el.rime.style.fontSize = size + 'px';
  }

  function flip(step) {
    if (state.animating) return;
    const words = state.family.words;
    const next = (state.wordIndex + step + words.length) % words.length;
    const up = step > 0;
    const outClass = up ? 'flip-out-up' : 'flip-out-down';
    const inClass = up ? 'flip-in-up' : 'flip-in-down';

    state.animating = true;
    clearFeedback();
    el.flap.classList.add(outClass);
    setTimeout(() => {
      state.wordIndex = next;
      paintFlap();
      el.flap.classList.remove(outClass);
      el.flap.classList.add(inClass);
      setTimeout(() => {
        el.flap.classList.remove(inClass);
        state.animating = false;
      }, 190);
    }, 170);
  }

  /* ── Saying the current word ────────────────────────── */

  function sayWord() {
    const w = currentWord();
    if (speech) speech.cancel();
    el.onset.classList.add('lit');
    el.rime.classList.add('lit');
    setTimeout(() => {
      el.onset.classList.remove('lit');
      el.rime.classList.remove('lit');
    }, 500);
    speak(w.text, 0.85);
    if (awardStar(w.text)) flashFeedback('⭐ New word!');
  }

  async function soundOut() {
    const w = currentWord();
    if (speech) speech.cancel();

    el.onset.classList.add('lit');
    await speak(onsetSound(w.on), 0.65);
    el.onset.classList.remove('lit');
    await wait(120);

    el.rime.classList.add('lit');
    await speak(rimeSound(state.family.rime), 0.65);
    el.rime.classList.remove('lit');
    await wait(180);

    el.onset.classList.add('lit');
    el.rime.classList.add('lit');
    await speak(w.text, 0.75);
    el.onset.classList.remove('lit');
    el.rime.classList.remove('lit');

    if (awardStar(w.text)) flashFeedback('⭐ New word!');
  }

  function flashFeedback(text, oops) {
    el.feedback.textContent = text;
    el.feedback.classList.toggle('oops', !!oops);
    clearTimeout(flashFeedback.timer);
    flashFeedback.timer = setTimeout(clearFeedback, 1800);
  }

  function clearFeedback() {
    el.feedback.textContent = '';
    el.feedback.classList.remove('oops');
  }

  /* ── "Find the word" game ───────────────────────────── */

  const ROUNDS = 5;

  function startGame() {
    const pool = state.family.words.slice();
    for (let i = pool.length - 1; i > 0; i--) {           // shuffle
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.game = { queue: pool.slice(0, Math.min(ROUNDS, pool.length)), round: 0, hits: 0 };
    el.gameBar.classList.remove('hidden');
    el.game.textContent = '✋ Stop game';
    el.say.classList.add('hidden');
    el.sound.classList.add('hidden');
    el.hint.textContent = 'Flip until you see the word, then tap it!';
    nextRound();
  }

  function nextRound() {
    const g = state.game;
    if (!g) return;
    if (g.round >= g.queue.length) return finishGame();
    el.gameScore.textContent = `${g.round + 1}/${g.queue.length}`;
    sayTarget();
  }

  function sayTarget() {
    const g = state.game;
    if (!g) return;
    if (speech) speech.cancel();
    speak('Find the word ' + g.queue[g.round].text, 0.8);
  }

  function checkGuess() {
    const g = state.game;
    if (!g) return;
    const target = g.queue[g.round];
    if (currentWord().text === target.text) {
      g.hits++;
      g.round++;
      awardStar(target.text);
      burstConfetti();
      flashFeedback('🎉 Yes! ' + target.text);
      speak('Yes! ' + target.text, 0.85);
      setTimeout(nextRound, 1500);
    } else {
      flashFeedback('Keep flipping!', true);
      el.flipbook.classList.add('shake');
      setTimeout(() => el.flipbook.classList.remove('shake'), 420);
      sayTarget();
    }
  }

  function finishGame() {
    const hits = state.game ? state.game.hits : 0;
    burstConfetti(28);
    flashFeedback(`🏆 You read ${hits} words!`);
    speak(`Great reading! You found ${hits} words.`, 0.9);
    endGame(true);
  }

  function endGame(keepFeedback) {
    state.game = null;
    el.gameBar.classList.add('hidden');
    el.game.textContent = '🎯 Play a game';
    el.say.classList.remove('hidden');
    el.sound.classList.remove('hidden');
    el.hint.textContent = HINT_BROWSE;
    if (!keepFeedback) clearFeedback();
  }

  function burstConfetti(count = 16) {
    const pieces = ['⭐', '🎉', '✨', '🌈', '💛', '🎈'];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.textContent = pieces[Math.floor(Math.random() * pieces.length)];
      s.style.left = Math.random() * 96 + 'vw';
      s.style.animationDelay = (Math.random() * .35) + 's';
      s.style.animationDuration = (1.1 + Math.random() * .8) + 's';
      el.confetti.appendChild(s);
      setTimeout(() => s.remove(), 2200);
    }
  }

  /* ── Sticker book ───────────────────────────────────── */

  function buildStickers() {
    const total = FAMILIES.reduce((n, f) => n + f.words.length, 0);
    const got = FAMILIES.flatMap(f => f.words.filter(w => state.stars.has(w.text)));

    el.stickerTagline.textContent = got.length
      ? `I can read ${got.length} of ${total} words!`
      : 'Read a word to win your first sticker!';

    el.stickerSheet.innerHTML = '';

    if (!got.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = '⭐ Open a flip book and tap "Say it" to collect stickers.';
      el.stickerSheet.appendChild(empty);
    } else {
      const grid = document.createElement('div');
      grid.className = 'sticker-grid';
      got.forEach(w => {
        const family = FAMILIES.find(f => f.rime === w.family);
        const d = document.createElement('div');
        d.className = 'sticker';
        d.style.setProperty('--c', family.color);
        d.innerHTML = `<div class="em">${w.emoji}</div><div class="tx">${w.text}</div>`;
        grid.appendChild(d);
      });
      el.stickerSheet.appendChild(grid);
    }

    // A compact progress row per flip book — tap one to jump straight in.
    const h = document.createElement('h3');
    h.className = 'progress-title';
    h.textContent = 'My flip books';
    el.stickerSheet.appendChild(h);

    FAMILIES.forEach(family => {
      const known = family.words.filter(w => state.stars.has(w.text)).length;
      const row = document.createElement('button');
      row.className = 'progress-row';
      row.style.setProperty('--c', family.color);
      row.innerHTML =
        `<span class="pr-name">-${family.rime}</span>` +
        `<span class="pr-bar"><i style="width:${Math.round(known / family.words.length * 100)}%"></i></span>` +
        `<span class="pr-count">${known}/${family.words.length}</span>`;
      row.addEventListener('click', () => openBook(family));
      el.stickerSheet.appendChild(row);
    });
  }

  /* ── Wiring ─────────────────────────────────────────── */

  el.next.addEventListener('click', () => flip(1));
  el.prev.addEventListener('click', () => flip(-1));
  el.wordBtn.addEventListener('click', () => (state.game ? checkGuess() : sayWord()));
  el.say.addEventListener('click', sayWord);
  el.sound.addEventListener('click', soundOut);
  el.hearAgain.addEventListener('click', sayTarget);
  el.game.addEventListener('click', () => (state.game ? endGame(false) : startGame()));

  el.starsBtn.addEventListener('click', () => { buildStickers(); show('stickers'); });
  el.back.addEventListener('click', () => {
    if (speech) speech.cancel();
    endGame(false);
    buildHome();
    show('home');
  });

  document.addEventListener('keydown', e => {
    if (state.screen !== 'book') return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { flip(1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { flip(-1); e.preventDefault(); }
    if (e.key === ' ' || e.key === 'Enter') { state.game ? checkGuess() : sayWord(); e.preventDefault(); }
  });

  // Swipe the book up/down to flip, like turning the real paper flap.
  let touchY = null;
  el.flipbook.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
  el.flipbook.addEventListener('touchend', e => {
    if (touchY === null) return;
    const dy = e.changedTouches[0].clientY - touchY;
    touchY = null;
    if (Math.abs(dy) > 45) flip(dy < 0 ? 1 : -1);
  }, { passive: true });

  window.addEventListener('resize', () => { if (state.family) fitLetters(); });

  paintStarCount(false);
  buildHome();
  show('home');

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
