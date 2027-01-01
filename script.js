
(() => {

  // =====================================
  // A DATE WITH NANDU ❤️
  // CAT EDITION 🐱
  // =====================================

  const pages = [...document.querySelectorAll('.page')];

  const music = document.getElementById('backgroundMusic');
  const musicToggle = document.getElementById('musicToggle');
  const toastEl = document.getElementById('toast');

  const state = {
    colour: '',
    customColour: '',
    location: '',
    date: '',
    dance: ''
  };

  let toastTimer;
  let musicStarted = false;

  // =====================================
  // SAVE AND RESTORE ANSWERS
  // =====================================

  try {
    const saved = JSON.parse(
      localStorage.getItem('nanduDatePlan') || '{}'
    );

    Object.assign(state, saved);

  } catch (error) {
    console.log('Could not restore saved answers.');
  }

  function persist() {
    try {
      localStorage.setItem(
        'nanduDatePlan',
        JSON.stringify(state)
      );
    } catch (error) {
      console.log('Could not save answers.');
    }
  }

  // =====================================
  // TOAST NOTIFICATIONS
  // =====================================

  function toast(message) {

    toastEl.textContent = message;

    toastEl.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2300);

  }

  // =====================================
  // PAGE NAVIGATION
  // =====================================

  function showPage(number) {

    pages.forEach(page => {

      page.classList.toggle(
        'active',
        Number(page.dataset.page) === number
      );

    });

    if (number === 8) {
      renderSummary();
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }

  // =====================================
  // BACKGROUND MUSIC 🎵
  // =====================================

  async function playMusic() {

    if (
      !music.getAttribute('src') ||
      music.getAttribute('src') === 'SSS1'
    ) {
      toast('Add your music file in place of SSS1 🎵');
      return;
    }

    try {

      await music.play();

      musicStarted = true;

      musicToggle.classList.add('playing');

    } catch (error) {

      toast('Could not play music. Check your audio file.');

    }

  }

  function startMusic() {

    if (musicStarted) return;

    playMusic();

  }

  // Start music after the first interaction,
  // except when the music button itself is clicked.

  document.addEventListener('pointerdown', (event) => {

    if (event.target.closest('#musicToggle')) return;

    startMusic();

  }, { once: true });

  musicToggle.addEventListener('click', async () => {

    if (music.paused) {

      await playMusic();

    } else {

      music.pause();

      musicStarted = false;

      musicToggle.classList.remove('playing');

    }

  });

  // =====================================
  // PAGE 1: FOUR SECOND LOADING SCREEN
  // =====================================

  let alreadyOpened = false;

  try {

    alreadyOpened =
      localStorage.getItem('nanduIntroSeen') === 'yes';

  } catch (error) {}

  if (alreadyOpened) {

    showPage(2);

  } else {

    setTimeout(() => {

      try {

        localStorage.setItem('nanduIntroSeen', 'yes');

      } catch (error) {}

      showPage(2);

    }, 4000);

  }

  // =====================================
  // NEXT BUTTONS
  // =====================================

  document.querySelectorAll('[data-next]').forEach(button => {

    button.addEventListener('click', () => {

      const nextPage = Number(button.dataset.next);

      showPage(nextPage);

    });

  });

  // =====================================
  // BACK BUTTONS
  // =====================================

  document.querySelectorAll('[data-back]').forEach(button => {

    button.addEventListener('click', () => {

      const previousPage = Number(button.dataset.back);

      showPage(previousPage);

    });

  });

  // =====================================
  // PAGE 3: FAVOURITE COLOUR 🎨
  // =====================================

  const colourGrid = document.getElementById('colourGrid');

  const otherColour = document.getElementById('otherColour');

  function selectColour(value) {

    state.colour = value;

    persist();

    document.querySelectorAll('.colour-option').forEach(button => {

      button.classList.toggle(
        'selected',
        button.dataset.colour === value
      );

    });

    otherColour.classList.toggle(
      'hidden',
      value !== 'Other'
    );

    if (value === 'Other') {
      otherColour.focus();
    }

  }

  // Colour selection

  colourGrid.querySelectorAll('.colour-option').forEach(button => {

    button.addEventListener('click', () => {

      selectColour(button.dataset.colour);

    });

  });

  // Restore previously selected colour

  const predefinedColours = [
    'Baby Pink',
    'Red',
    'Lavender',
    'Black',
    'White',
    'Blue',
    'Purple',
    'Green',
    'Other'
  ];

  if (state.colour) {

    if (predefinedColours.includes(state.colour)) {

      selectColour(state.colour);

      if (state.colour === 'Other') {
        otherColour.value = state.customColour || '';
      }

    } else {

      otherColour.classList.remove('hidden');

      otherColour.value = state.colour;

    }

  }

  // Custom colour input

  otherColour.addEventListener('input', () => {

    state.customColour = otherColour.value.trim();

    state.colour = state.customColour || 'Other';

    persist();

  });

  // Continue to next page

  document.getElementById('colourNext')
    .addEventListener('click', () => {

      if (!state.colour) {

        toast('Choose your favourite colour first 💗');

        return;

      }

      const selectedOther =
        document.querySelector('.colour-option.selected')
          ?.dataset.colour === 'Other';

      if (state.colour === 'Other' || selectedOther) {

        const custom = otherColour.value.trim();

        if (!custom) {

          toast('Tell us which colour you love 💕');

          otherColour.focus();

          return;

        }

        state.colour = custom;

        state.customColour = custom;

      }

      persist();

      showPage(4);

    });

  // =====================================
  // PAGE 4: DATE LOCATION 📍
  // =====================================

  const locationInput =
    document.getElementById('locationInput');

  locationInput.value = state.location || '';

  locationInput.addEventListener('input', () => {

    state.location = locationInput.value.trim();

    persist();

  });

  // Suggested Bangalore locations

  document.querySelectorAll('[data-place]').forEach(chip => {

    chip.addEventListener('click', () => {

      locationInput.value = chip.dataset.place;

      state.location = chip.dataset.place;

      persist();

      document.querySelectorAll('[data-place]').forEach(item => {

        item.classList.toggle(
          'selected',
          item === chip
        );

      });

    });

  });

  // Continue

  document.getElementById('locationNext')
    .addEventListener('click', () => {

      state.location = locationInput.value.trim();

      if (!state.location) {

        toast('Choose your dream date place 📍');

        locationInput.focus();

        return;

      }

      persist();

      showPage(5);

    });

  // =====================================
  // PAGE 5: DATE AVAILABILITY 📅
  // =====================================

  const dateInput = document.getElementById('dateInput');

  dateInput.value = state.date || '';

  dateInput.addEventListener('input', () => {

    state.date = dateInput.value.trim();

    persist();

  });

  document.getElementById('dateNext')
    .addEventListener('click', () => {

      state.date = dateInput.value.trim();

      if (!state.date) {

        toast('When are you free, pretty girl? 📅');

        dateInput.focus();

        return;

      }

      persist();

      showPage(6);

    });

  // =====================================
  // PAGE 6: DANCING PREFERENCE 💃
  // =====================================

  const danceCards =
    document.querySelectorAll('[data-dance]');

  danceCards.forEach(card => {

    card.classList.toggle(
      'selected',
      card.dataset.dance === state.dance
    );

    card.addEventListener('click', () => {

      state.dance = card.dataset.dance;

      persist();

      danceCards.forEach(item => {

        item.classList.toggle(
          'selected',
          item === card
        );

      });

    });

  });

  document.getElementById('danceNext')
    .addEventListener('click', () => {

      if (!state.dance) {

        toast('Pick your favourite dancing vibe 💃');

        return;

      }

      persist();

      showPage(7);

    });

  // =====================================
  // PAGE 8: FINAL DATE PLAN ❤️
  // =====================================

  function renderSummary() {

    document.getElementById('summaryColour')
      .textContent = state.colour || '—';

    document.getElementById('summaryLocation')
      .textContent = state.location || '—';

    document.getElementById('summaryDate')
      .textContent = state.date || '—';

    document.getElementById('summaryDance')
      .textContent = state.dance || '—';

  }

  // =====================================
  // DOWNLOAD DATE PLAN AS PNG 📸
  // =====================================

  document.getElementById('downloadBtn')
    .addEventListener('click', () => {

      const canvas = document.createElement('canvas');

      canvas.width = 1200;

      canvas.height = 1500;

      const ctx = canvas.getContext('2d');

      // Background gradient

      const bg = ctx.createLinearGradient(
        0, 0, 1200, 1500
      );

      bg.addColorStop(0, '#ffe8f0');

      bg.addColorStop(0.55, '#fff8fb');

      bg.addColorStop(1, '#eee7ff');

      ctx.fillStyle = bg;

      ctx.fillRect(0, 0, 1200, 1500);

      // Main card

      ctx.fillStyle = '#ffffff';

      ctx.globalAlpha = 0.9;

      roundRect(ctx, 75, 70, 1050, 1360, 42);

      ctx.fill();

      ctx.globalAlpha = 1;

      // Card border

      ctx.strokeStyle = '#e9a9c0';

      ctx.lineWidth = 5;

      roundRect(ctx, 95, 90, 1010, 1320, 34);

      ctx.stroke();

      // Heading

      ctx.textAlign = 'center';

      ctx.fillStyle = '#d0446c';

      ctx.font = 'bold 58px Georgia';

      ctx.fillText(
        '♡ YOUR DREAM DATE ♡',
        600,
        205
      );

      ctx.font = 'bold 64px Georgia';

      ctx.fillText(
        'WITH NANDU ❤️',
        600,
        290
      );

      ctx.fillStyle = '#9c6b80';

      ctx.font = '28px Arial';

      ctx.fillText(
        "Here's what you've planned!",
        600,
        355
      );

      // Answers

      const rows = [

        ['🎨 Favourite Colour', state.colour],

        ['📍 Dream Date Location', state.location],

        ['📅 Available Day', state.date],

        ['💃 Dancing Preference', state.dance]

      ];

      let y = 440;

      rows.forEach(([label, value]) => {

        ctx.fillStyle = '#fff0f5';

        roundRect(ctx, 150, y, 900, 150, 22);

        ctx.fill();

        ctx.textAlign = 'left';

        ctx.fillStyle = '#a43b60';

        ctx.font = 'bold 27px Arial';

        ctx.fillText(
          label,
          190,
          y + 52
        );

        ctx.fillStyle = '#583849';

        ctx.font = '30px Arial';

        wrapText(
          ctx,
          String(value || '—'),
          190,
          y + 105,
          820,
          38
        );

        y += 175;

      });

      // Footer

      ctx.textAlign = 'center';

      ctx.fillStyle = '#9d3c60';

      ctx.font = 'bold 31px Georgia';

      ctx.fillText(
        'Get ready for a beautiful day with Nandu. ❤️',
        600,
        1215
      );

      ctx.fillStyle = '#92677a';

      ctx.font = '25px Arial';

      ctx.fillText(
        'One girl. One special date. Countless memories.',
        600,
        1280
      );

      ctx.font = '28px Georgia';

      ctx.fillText(
        "Can't wait to see you, pretty girl! 💗",
        600,
        1350
      );

      // Download PNG

      const link = document.createElement('a');

      link.download = 'A-Date-With-Nandu.png';

      link.href = canvas.toDataURL('image/png');

      link.click();

      toast('Your date plan is ready to save! 💗');

    });

  // =====================================
  // HELPER: ROUNDED RECTANGLE
  // =====================================

  function roundRect(ctx, x, y, w, h, r) {

    ctx.beginPath();

    ctx.moveTo(x + r, y);

    ctx.arcTo(x + w, y, x + w, y + h, r);

    ctx.arcTo(x + w, y + h, x, y + h, r);

    ctx.arcTo(x, y + h, x, y, r);

    ctx.arcTo(x, y, x + w, y, r);

    ctx.closePath();

  }

  // =====================================
  // HELPER: WRAP LONG TEXT
  // =====================================

  function wrapText(
    ctx,
    text,
    x,
    y,
    maxWidth,
    lineHeight
  ) {

    const words = text.split(' ');

    let line = '';

    let lineY = y;

    words.forEach(word => {

      const test = line
        ? line + ' ' + word
        : word;

      if (
        ctx.measureText(test).width > maxWidth &&
        line
      ) {

        ctx.fillText(line, x, lineY);

        line = word;

        lineY += lineHeight;

      } else {

        line = test;

      }

    });

    if (line) {

      ctx.fillText(line, x, lineY);

    }

  }

  // =====================================
  // RESTORE INPUT VALUES
  // =====================================

  locationInput.value = state.location || '';

  dateInput.value = state.date || '';

})();
