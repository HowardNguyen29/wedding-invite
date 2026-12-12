const page = document.getElementById('page');
const hero = document.getElementById('hero');
const heroPhoto = document.getElementById('heroPhoto');
const heroUpload = document.getElementById('heroUpload');
const heroUploadBtn = document.getElementById('heroUploadBtn');
const sectionImageUpload = document.getElementById('sectionImageUpload');
const announcementPhoto = document.getElementById('announcementPhoto');
const announcementUploadBtn = document.getElementById('announcementUploadBtn');
const storyPhotoTop = document.getElementById('storyPhotoTop');
const storyPhotoBottom = document.getElementById('storyPhotoBottom');
const storyTopUploadBtn = document.getElementById('storyTopUploadBtn');
const storyBottomUploadBtn = document.getElementById('storyBottomUploadBtn');
const rsvpArt = document.getElementById('rsvpArt');
const rsvpUploadBtn = document.getElementById('rsvpUploadBtn');
const countdownArt = document.getElementById('countdownArt');
const calendarGrid = document.getElementById('calendarGrid');
const giftBoxBtn = document.getElementById('giftBoxBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalCard = document.getElementById('modalCard');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const heartLayer = document.getElementById('heart-layer');
const heartBtn = document.getElementById('heartBtn');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const toast = document.getElementById('toast');
let galleryCards = [];
const albumMainArt = document.getElementById('albumMainArt');
const blessingList = document.getElementById('blessingList');
const rsvpStatus = document.getElementById('rsvpStatus');
const galleryTrack = document.getElementById('galleryTrack');
const apiBaseUrl = '';
const blessingsApiUrl = `${apiBaseUrl}/api/blessings`;
const rsvpApiUrl = `${apiBaseUrl}/api/rsvp`;
const blessingWindowSize = 7;
const blessingRotationStep = 3;
const blessingRotationIntervalMs = 5000;
const musicSource = './assets/Váy Cưới.mp3';

let blessingsState = [];
let blessingRotationStart = 0;
let blessingRotationTimer = null;
let blessingFadeTimer = null;

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

const galleryState = {
  active: 0,
};

let musicOn = true;
let rsvpSubmittedThisLoad = false;

const scrollMotionTargets = [
  ['#hero .hero-stage', 0],
  ['#house .house-card', 80],
  ['#announcement .announcement-card', 80],
  ['#invite-summary .invite-heading', 0],
  ['#invite-summary .invite-card', 100],
  ['#calendar .section-head', 0],
  ['#calendar .calendar-card', 90],
  ['#story .story-panel', 0],
  ['#rsvp .rsvp-stage', 0],
  ['#gift .section-head', 0],
  ['#gift .gift-card-panel', 90],
  ['#album .album-shell', 0],
  ['#blessings .section-head', 0],
  ['#blessings .blessing-form', 150],
  ['#thanks .thanks-card', 0],
];

if (bgMusic) {
  bgMusic.src = encodeURI(musicSource);
  bgMusic.loop = true;
  bgMusic.preload = 'none';
}

const weddingDate = new Date('2027-01-16T09:30:00+07:00');
const heroStorageKey = 'wedding-invite-hero-photo';
const assetDefaults = {
  hero: ['./assets/1.webp', './assets/1.webp', './assets/1.webp', './assets/1.webp'],
  announcement: ['./assets/2.webp', './assets/2.webp', './assets/2.webp', './assets/2.webp'],
  countdown: ['./assets/3.webp', './assets/3.webp', './assets/3.webp', './assets/3.webp'],
  storyTop: ['./assets/cr.webp', './assets/cr.JPG', './assets/cr.jpg', './assets/4.webp', './assets/4.webp'],
  storyBottom: ['./assets/cd.webp', './assets/cd.JPG', './assets/cd.jpg', './assets/5.webp', './assets/5.webp'],
  rsvp: ['./assets/6.webp', './assets/6.webp', './assets/6.webp', './assets/6.webp'],
};
const albumAssetCandidates = Array.from({ length: 12 }, (_, index) => {
  const albumIndex = index + 1;
  return [
    `./assets/album${albumIndex}.webp`,
    `./assets/album${albumIndex}.webp`,
    `./assets/album${albumIndex}.webp`,
    `./assets/album${albumIndex}.webp`,
  ];
});
const sectionImageSlots = {
  countdown: {
    element: countdownArt,
    storageKey: 'wedding-invite-countdown-photo',
    overlay: 'linear-gradient(180deg, rgba(255,255,255,.56) 0%, rgba(255,255,255,.22) 18%, rgba(255,255,255,0) 46%)',
    position: 'center 95%',
  },
  storyTop: {
    element: storyPhotoTop,
    storageKey: 'wedding-invite-story-photo-top',
    overlay: 'linear-gradient(180deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,.03) 100%)',
    position: 'center center',
  },
  storyBottom: {
    element: storyPhotoBottom,
    storageKey: 'wedding-invite-story-photo-bottom',
    overlay: 'linear-gradient(180deg, rgba(255,255,255,.08) 0%, rgba(255,255,255,.02) 100%)',
    position: 'center center',
  },
  announcement: {
    element: announcementPhoto,
    storageKey: 'wedding-invite-announcement-photo',
    overlay: 'none',
    position: 'center -150px',
  },
  rsvp: {
    element: rsvpArt,
    storageKey: 'wedding-invite-rsvp-photo',
    overlay: 'linear-gradient(180deg, rgba(255,255,255,.18) 0%, rgba(255,255,255,.08) 42%, rgba(255,255,255,.26) 100%)',
    position: 'center top',
  },
};

let pendingSectionImageSlot = null;

const mapTargets = {
  'nha-gai': {
    title: 'Nhà gái',
    address: '212/115 ĐT5, ấp 5, xã Đông Thạnh, huyện Hóc Môn, TP.HCM',
    embedUrl: 'https://www.google.com/maps?q=212%2F115%20%C4%90T5%2C%20%E1%BA%A5p%205%2C%20x%C3%A3%20%C4%90%C3%B4ng%20Th%E1%BA%A1nh%2C%20huy%E1%BB%87n%20H%C3%B3c%20M%C3%B4n%2C%20TP.HCM&z=18&iwloc=addr&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=212%2F115%20%C4%90T5%2C%20%E1%BA%A5p%205%2C%20x%C3%A3%20%C4%90%C3%B4ng%20Th%E1%BA%A1nh%2C%20huy%E1%BB%87n%20H%C3%B3c%20M%C3%B4n%2C%20TP.HCM',
  },
  'nha-trai': {
    title: 'Nhà hàng tiệc cưới Luxury Palace',
    address: '171 Nguyễn Thái Sơn, phường Hạnh Thông, TP. HCM',
    embedUrl: 'https://www.google.com/maps?q=171%20Nguy%E1%BB%85n%20Th%C3%A1i%20S%C6%A1n%2C%20ph%C6%B0%E1%BB%9Dng%20H%E1%BA%A1nh%20Th%C3%B4ng%2C%20TP.%20HCM&z=18&iwloc=addr&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=171%20Nguy%E1%BB%85n%20Th%C3%A1i%20S%C6%A1n%2C%20ph%C6%B0%E1%BB%9Dng%20H%E1%BA%A1nh%20Th%C3%B4ng%2C%20TP.%20HCM',
  },
};

const giftTargets = {
  bride: {
    badge: 'WEDDING GIFT',
    title: 'Team Nhà gái',
    subtitle: 'Góc nhỏ dành cho team Nhà gái',
    note: 'Thông tin gửi quà mừng đến cô dâu 💗',
    qrSrc: './assets/cd-qr.webp',
    qrSeed: 3,
    bankName: 'Techcombank (TCB)',
    bankBranch: 'Chi nhánh Hốc Môn',
    accountName: 'LE THI NGOC',
    accountNumber: 'xxxx xxxx xxxx 1234',
  },
  groom: {
    badge: 'WEDDING GIFT',
    title: 'Team Nhà trai',
    subtitle: 'Góc nhỏ dành cho team Nhà trai',
    note: 'Thông tin gửi quà mừng đến chú rể 💗',
    qrSrc: './assets/cr-qr.webp',
    qrSeed: 11,
    bankName: 'Techcombank (TCB)',
    bankBranch: 'Chi nhánh Đỗ Xuân Hợp',
    accountName: 'NGUYEN TRUNG HAU',
    accountNumber: '1907 5338 4060 11',
  },
};

function buildQrPattern(seed = 0) {
  const size = 14;
  const cells = [];

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const inTopLeft = row < 7 && col < 7;
      const inTopRight = row < 7 && col >= size - 7;
      const inBottomLeft = row >= size - 7 && col < 7;

      let on = false;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const r = row < 7 ? row : row - (size - 7);
        const c = col < 7 ? col : col - (size - 7);
        const edge = r === 0 || c === 0 || r === 6 || c === 6;
        const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        on = edge || center;
      } else {
        on = ((row * 7 + col * 11 + seed) % 6 === 0) || (((row + col + seed) % 5 === 0) && row % 2 === 0);
      }

      cells.push(`<span class="qr-cell ${on ? 'on' : ''}"></span>`);
    }
  }

  return cells.join('');
}

function openModal(html) {
  if (!modalBackdrop || !modalContent) return;
  modalContent.innerHTML = html;
  modalBackdrop.hidden = false;
  document.body.classList.add('modal-open');
}

function closeModal() {
  if (!modalBackdrop || !modalContent) return;
  modalBackdrop.hidden = true;
  modalContent.innerHTML = '';
  document.body.classList.remove('modal-open');
}

function buildMapModal(targetKey) {
  const target = mapTargets[targetKey];
  if (!target) return;

  openModal(`
    <div class="map-layout map-modal">
      <div>
        <h3 class="modal-title" id="modalTitle">Xem chỉ đường</h3>
        <p class="modal-subtitle">${target.title} • ${target.address}</p>
        <iframe
          class="map-frame"
          src="${target.embedUrl}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Bản đồ ${target.title}"></iframe>
      </div>
      <div class="map-meta">
        <div class="info">
          <strong>${target.title}</strong>
          <p>${target.address}</p>
        </div>
        <div class="map-actions">
          <a class="modal-link" href="${target.directionsUrl}" target="_blank" rel="noreferrer">Mở Google Maps</a>
        </div>
      </div>
    </div>
  `);
}

function buildGiftChooserModal() {
  openModal(`
    <div class="gift-choice-layout">
      <div class="qr-intro gift-choice-intro">
        <p class="qr-eyebrow">Wedding gift</p>
        <h3 class="modal-title" id="modalTitle">Quý khách là team Nhà trai hay team Nhà gái?</h3>
        <p class="modal-subtitle">Cùng chọn team để gửi quà mừng đến cô dâu chú rể nhé 🤵👰!</p>
      </div>
      <div class="gift-choice-grid" role="group" aria-label="Chọn phía gia đình">
        <button class="gift-choice-card" type="button" data-gift-target="bride">
          <span class="gift-choice-tag">Cô dâu</span>
          <strong class="gift-choice-title">👰 Team Nhà gái</strong>
          <span class="gift-choice-note">Gửi yêu thương đúng địa chỉ nhà cô dâu 💌.</span>
        </button>

        <button class="gift-choice-card" type="button" data-gift-target="groom">
          <span class="gift-choice-tag">Chú rể</span>
          <strong class="gift-choice-title">🤵 Team Nhà trai</strong>
          <span class="gift-choice-note">Gửi yêu thương đúng địa chỉ nhà chú rể 💌.</span>
        </button>
      </div>
    </div>
  `);
}

function buildGiftQrModal(targetKey) {
  const target = giftTargets[targetKey];
  if (!target) return;

  openModal(`
    <div class="gift-qr-modal">
      <div class="gift-badge">${target.badge}</div>
      <p class="gift-modal-subtitle">${target.subtitle}</p>

      <div class="gift-qr-panel">
        <div class="gift-qr-frame">
          <div class="gift-qr-fallback" aria-hidden="true">${buildQrPattern(target.qrSeed)}</div>
          <img class="gift-qr-image" src="${target.qrSrc}" alt="${target.title} QR" loading="lazy" decoding="async" onerror="this.hidden=true;" onload="this.previousElementSibling.hidden=true;" />
        </div>

        <div class="gift-bank-name">${target.bankName}</div>
        <div class="gift-bank-branch">${target.bankBranch}</div>
        <div class="gift-account-name">${target.accountName}</div>
        <div class="gift-account-box">${target.accountNumber}</div>
        <p class="gift-qr-note">${target.note}</p>

        <div class="gift-qr-actions">
          <button class="modal-button gift-back-btn" type="button" data-gift-back>Quay lại</button>
          <button class="modal-link" type="button" data-modal-close>Đóng</button>
        </div>
      </div>
    </div>
  `);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function isValidGuestName(value) {
  const name = String(value ?? '').trim().replace(/\s+/g, ' ');
  if (!name) return false;
  if (name.length < 2 || name.length > 50) return false;
  return /^[\p{L}][\p{L}\p{M}.'\- ]*$/u.test(name);
}

function buildCalendarHeartStamp() {
  return `
    <svg class="event-heart" viewBox="0 0 64 54" aria-hidden="true" focusable="false">
      <path
        class="event-heart-base"
        d="M32 49.6C29.8 47.8 27.8 46.1 25.8 44.4C14.9 35.2 4.6 27 4.6 14.9C4.6 8.4 9.5 3.1 15.8 3.1C20.3 3.1 24.4 5.7 27.1 9.4C29.6 12.7 31 16 32 18.1C33 16 34.4 12.7 36.9 9.4C39.6 5.7 43.7 3.1 48.2 3.1C54.5 3.1 59.4 8.4 59.4 14.9C59.4 27 49.1 35.2 38.2 44.4C36.2 46.1 34.2 47.8 32 49.6Z"
      />
      <path
        class="event-heart-highlight"
        d="M16 17.5C20.1 13.6 25.3 11.6 31.2 11.6"
      />
      <path
        class="event-heart-highlight"
        d="M18.2 23.2C22.5 18.8 27.8 16.7 33.8 16.7"
      />
      <path
        class="event-heart-highlight"
        d="M20.8 29.3C25.1 25 30.3 23 36.4 23"
      />
      <path
        class="event-heart-highlight"
        d="M47.8 17.5C43.7 13.6 38.5 11.6 32.6 11.6"
      />
      <path
        class="event-heart-highlight"
        d="M45.6 23.2C41.3 18.8 36 16.7 30 16.7"
      />
      <path
        class="event-heart-highlight"
        d="M43 29.3C38.7 25 33.5 23 27.4 23"
      />
      <path
        class="event-heart-shadow"
        d="M32 49.6C29.8 47.8 27.8 46.1 25.8 44.4C14.9 35.2 4.6 27 4.6 14.9C4.6 8.4 9.5 3.1 15.8 3.1C20.3 3.1 24.4 5.7 27.1 9.4C29.6 12.7 31 16 32 18.1C33 16 34.4 12.7 36.9 9.4C39.6 5.7 43.7 3.1 48.2 3.1C54.5 3.1 59.4 8.4 59.4 14.9C59.4 27 49.1 35.2 38.2 44.4C36.2 46.1 34.2 47.8 32 49.6Z"
      />
    </svg>
  `;
}

function renderCalendar() {
  if (!calendarGrid) return;

  const year = 2027;
  const month = 0; // January
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const eventDays = new Set([16, 17]);
  const cells = [];

  for (let index = 0; index < firstDay; index += 1) {
    cells.push('<div class="calendar-day empty" aria-hidden="true"></div>');
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const event = eventDays.has(day);
    cells.push(`
      <div class="calendar-day ${event ? 'event' : ''}"${event ? ` aria-label="Ngày ${day} có sự kiện"` : ''}>
        <span class="day-num">${day}</span>
        ${event ? buildCalendarHeartStamp() : ''}
      </div>
    `);
  }

  while (cells.length % 7 !== 0) {
    cells.push('<div class="calendar-day empty" aria-hidden="true"></div>');
  }

  calendarGrid.innerHTML = cells.join('');
}

function openHeroUpload() {
  heroUpload?.click();
}

function setHeroImage(dataUrl, options = {}) {
  if (!heroPhoto || !hero) return;
  heroPhoto.style.backgroundImage = `url(${dataUrl})`;
  hero.classList.add('has-image');
  if (!options.silent) {
    showToast('Đã gắn ảnh của bạn vào template.');
  }
}

function setSectionImage(slotName, dataUrl, options = {}) {
  const slot = sectionImageSlots[slotName];
  if (!slot?.element) return;
  slot.element.style.backgroundImage = `${slot.overlay}, url(${dataUrl})`;
  slot.element.style.backgroundSize = slot.size || 'cover';
  slot.element.style.backgroundPosition = slot.position;
  slot.element.classList.add('has-image');
  if (!options.silent) {
    showToast(options.message || 'Đã gắn ảnh cho section.');
  }
}

function loadSavedSectionImage(slotName) {
  const slot = sectionImageSlots[slotName];
  if (!slot?.storageKey) return;
  try {
    const saved = localStorage.getItem(slot.storageKey);
    if (saved) {
      setSectionImage(slotName, saved, { silent: true });
    }
  } catch {
    // Ignore storage errors.
  }
}

function normalizeBlessing(entry, index = 0) {
  if (!entry || typeof entry !== 'object') return null;
  const name = String(entry.name ?? '').trim();
  const message = String(entry.message ?? '').trim();
  if (!name || !message) return null;
  const createdAtValue = Number(entry.createdAt);
  const createdAt = Number.isFinite(createdAtValue)
    ? createdAtValue
    : Date.now() - (index * 60_000);
  return { name, message, createdAt };
}

async function loadBlessingsFromServer() {
  try {
    const response = await fetch(blessingsApiUrl, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    if (!payload || !Array.isArray(payload.blessings)) return [];
    return payload.blessings.map((entry, index) => normalizeBlessing(entry, index)).filter(Boolean);
  } catch {
    return [];
  }
}

async function saveBlessings(blessings) {
  const response = await fetch(blessingsApiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(blessings[0] || {}),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const payload = await response.json();
  return normalizeBlessing(payload.blessing || blessings[0] || {});
}

function formatBlessingTimestamp(value) {
  const date = new Date(Number(value));
  if (Number.isNaN(date.getTime())) return { datePart: '', timePart: '' };

  const datePart = new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);

  const timePart = new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);

  return { datePart, timePart };
}

function clearBlessingRotationTimer() {
  if (blessingRotationTimer) {
    window.clearInterval(blessingRotationTimer);
    blessingRotationTimer = null;
  }

  if (blessingFadeTimer) {
    window.clearTimeout(blessingFadeTimer);
    blessingFadeTimer = null;
  }
}

function createBlessingElement(blessing) {
  const item = document.createElement('article');
  item.className = 'blessing-item';

  const content = document.createElement('div');
  content.className = 'blessing-item-content';

  const name = document.createElement('strong');
  name.textContent = blessing.name;

  const message = document.createElement('span');
  message.textContent = blessing.message;
  message.style.whiteSpace = 'pre-wrap';

  const timestamp = formatBlessingTimestamp(blessing.createdAt);
  const time = document.createElement('time');
  time.className = 'blessing-item-time';
  time.dateTime = new Date(Number(blessing.createdAt) || Date.now()).toISOString();
  const dateSpan = document.createElement('span');
  dateSpan.textContent = timestamp.datePart;
  const timeSpan = document.createElement('span');
  timeSpan.textContent = timestamp.timePart;
  time.append(dateSpan, timeSpan);

  content.append(name, message);
  item.append(content, time);
  return item;
}

function getVisibleBlessings(blessings, startIndex = 0) {
  if (blessings.length <= blessingWindowSize) {
    return blessings;
  }

  return blessings.slice(startIndex, startIndex + blessingWindowSize);
}

function getNextBlessingStart(currentStart, totalBlessings) {
  const maxStart = Math.max(0, totalBlessings - blessingWindowSize);
  if (maxStart === 0) return 0;

  const proposedStart = currentStart + blessingRotationStep;
  if (proposedStart > maxStart) {
    return currentStart === maxStart ? 0 : maxStart;
  }

  return proposedStart;
}

function renderBlessings(blessings, options = {}) {
  if (!blessingList) return;

  const { startIndex = 0, animate = false } = options;
  const visibleBlessings = getVisibleBlessings(blessings, startIndex);

  const draw = () => {
    blessingList.innerHTML = '';

    visibleBlessings.forEach((blessing) => {
      blessingList.append(createBlessingElement(blessing));
    });
  };

  if (!animate) {
    blessingList.classList.remove('is-fading');
    draw();
    return;
  }

  blessingList.classList.add('is-fading');
  if (blessingFadeTimer) {
    window.clearTimeout(blessingFadeTimer);
  }

  blessingFadeTimer = window.setTimeout(() => {
    draw();
    requestAnimationFrame(() => {
      blessingList.classList.remove('is-fading');
    });
  }, 260);
}

function syncBlessingsCarousel({ animate = false } = {}) {
  clearBlessingRotationTimer();
  blessingRotationStart = 0;
  renderBlessings(blessingsState, { startIndex: blessingRotationStart, animate });

  if (blessingsState.length <= blessingWindowSize) {
    return;
  }

  blessingRotationTimer = window.setInterval(() => {
    if (blessingsState.length <= blessingWindowSize) {
      clearBlessingRotationTimer();
      blessingRotationStart = 0;
      renderBlessings(blessingsState);
      return;
    }

    blessingRotationStart = getNextBlessingStart(blessingRotationStart, blessingsState.length);
    renderBlessings(blessingsState, { startIndex: blessingRotationStart, animate: true });
  }, blessingRotationIntervalMs);
}

async function initBlessings() {
  blessingsState = await loadBlessingsFromServer();
  syncBlessingsCarousel();
}

function openSectionImageUpload(slotName) {
  pendingSectionImageSlot = slotName;
  if (sectionImageUpload) {
    sectionImageUpload.value = '';
    sectionImageUpload.click();
  }
}

function loadSavedHeroImage() {
  try {
    const saved = localStorage.getItem(heroStorageKey);
    if (saved) setHeroImage(saved, { silent: true });
  } catch {
    // Ignore storage errors.
  }
}

function tryLoadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(src);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function loadFirstAvailableImage(sources) {
  for (const src of sources) {
    const matched = await tryLoadImage(src);
    if (matched) return matched;
  }
  return null;
}

async function loadDefaultAssets() {
  const [heroSource, announcementSource] = await Promise.all([
    loadFirstAvailableImage(assetDefaults.hero),
    loadFirstAvailableImage(assetDefaults.announcement),
  ]);

  if (heroSource && !localStorage.getItem(heroStorageKey)) {
    setHeroImage(heroSource, { silent: true });
  }

  if (announcementSource && !localStorage.getItem(sectionImageSlots.announcement.storageKey)) {
    setSectionImage('announcement', announcementSource, { silent: true });
  }
}

async function loadDeferredAssets() {
  const [countdownSource, storyTopSource, storyBottomSource, rsvpSource] = await Promise.all([
    loadFirstAvailableImage(assetDefaults.countdown),
    loadFirstAvailableImage(assetDefaults.storyTop),
    loadFirstAvailableImage(assetDefaults.storyBottom),
    loadFirstAvailableImage(assetDefaults.rsvp),
  ]);

  const defaultSourcesBySlot = {
    countdown: countdownSource,
    storyTop: storyTopSource,
    storyBottom: storyBottomSource,
    rsvp: rsvpSource,
  };

  for (const [slotName, defaultSource] of Object.entries(defaultSourcesBySlot)) {
    const slot = sectionImageSlots[slotName];
    if (!slot?.storageKey) continue;
    if (localStorage.getItem(slot.storageKey)) continue;
    if (defaultSource) {
      setSectionImage(slotName, defaultSource, { silent: true });
    }
  }

  const albumSources = [];
  for (const candidateGroup of albumAssetCandidates) {
    const matched = await loadFirstAvailableImage(candidateGroup);
    if (matched) albumSources.push(matched);
  }

  if (galleryTrack && albumSources.length > 0) {
    galleryTrack.innerHTML = '';
    albumSources.forEach((source, index) => {
      const card = document.createElement('article');
      card.className = 'photo-card';
      if (index === 0) card.classList.add('is-active');
      card.addEventListener('click', () => setGalleryActive(index));

      const art = document.createElement('div');
      art.className = 'photo-art';
      art.setAttribute('aria-hidden', 'true');
      art.style.backgroundImage = `url(${source})`;
      art.style.backgroundSize = 'cover';
      art.style.backgroundPosition = 'center';

      const caption = document.createElement('p');
      caption.textContent = `Photo ${index + 1}`;

      card.append(art, caption);
      galleryTrack.appendChild(card);
    });
    galleryCards = [...galleryTrack.querySelectorAll('.photo-card')];
    galleryState.active = 0;
  }
}

function scheduleDeferredAssets() {
  const run = () => {
    void loadDeferredAssets().catch((error) => {
      console.error('Failed to load deferred assets', error);
    });
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(run, { timeout: 4000 });
    return;
  }

  window.setTimeout(run, 1200);
}

function initScrollMotion() {
  const motionElements = [];

  scrollMotionTargets.forEach(([selector, baseDelay]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty('--motion-delay', `${baseDelay + index * 60}ms`);
      motionElements.push(element);
    });
  });

  if (!motionElements.length) return;

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    motionElements.forEach((element) => {
      element.classList.add('in-view');
    });
    return;
  }

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      observerInstance.unobserve(entry.target);
    });
  }, {
    threshold: 0.18,
    rootMargin: '0px 0px -10% 0px',
  });

  motionElements.forEach((element) => {
    observer.observe(element);
  });
}

function spawnHeartAt(x, y, color = '#ef8ba2', options = {}) {
  if (!heartLayer) return;

  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  const drift = options.drift ?? (Math.random() * 180 - 90);
  const rise = options.rise ?? (220 + Math.random() * 140);
  const duration = options.duration ?? (3.8 + Math.random() * 1.2);
  const size = options.size ?? (10 + Math.random() * 6);

  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.style.setProperty('--color', color);
  heart.style.setProperty('--drift', `${drift}px`);
  heart.style.setProperty('--rise', `${rise}px`);
  heart.style.setProperty('--duration', `${duration}s`);
  heart.style.setProperty('--size', `${size}px`);
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), (duration * 1000) + 600);
}

function spawnHeart(x = Math.random() * 88 + 6, color = '#ef8ba2') {
  const layerRect = heartLayer?.getBoundingClientRect();
  if (!layerRect) return;

  const startX = layerRect.width * (x / 100);
  const startY = layerRect.height - 24;
  spawnHeartAt(startX, startY, color);
}

function spawnHeartBurstFromButton(button, count = 7) {
  if (!button || !heartLayer) return;

  const rect = button.getBoundingClientRect();
  const baseX = rect.left + rect.width / 2;
  const baseY = rect.top + rect.height / 2;

  Array.from({ length: count }).forEach((_, index) => {
    window.setTimeout(() => {
      const spreadX = (Math.random() - 0.5) * Math.min(rect.width * 0.9, 30);
      const spreadY = (Math.random() - 0.5) * Math.min(rect.height * 0.6, 18);
      const color = index % 3 === 0 ? '#ef8ba2' : index % 3 === 1 ? '#ffb4c1' : '#f8c6d1';
      spawnHeartAt(
        baseX + spreadX,
        baseY + spreadY,
        color,
        {
          drift: (Math.random() * 160 - 80),
          rise: 240 + Math.random() * 180,
          duration: 3.4 + Math.random() * 1.3,
          size: 10 + Math.random() * 6,
        },
      );
    }, index * 70);
  });
}

async function startMusic() {
  if (!bgMusic || !musicOn || !bgMusic.src) return;
  try {
    await bgMusic.play();
  } catch {
    // Autoplay may be blocked; retry on the next user gesture.
  }
}

function syncMusicButton() {
  if (!musicBtn) return;
  const isPlaying = Boolean(bgMusic && musicOn && !bgMusic.paused && !bgMusic.ended);
  musicBtn.classList.toggle('is-playing', isPlaying);
  musicBtn.setAttribute('aria-pressed', String(isPlaying));
  musicBtn.setAttribute('aria-label', isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền');
}

function setMusicEnabled(enabled) {
  musicOn = enabled;
  if (musicOn) {
    startMusic();
  } else if (bgMusic) {
    bgMusic.pause();
  }
  syncMusicButton();
}

function activateMusicOnUserAction() {
  if (musicOn) {
    startMusic();
  }
}

function pulseSection(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  target.classList.remove('pulse');
  void target.offsetWidth;
  target.classList.add('pulse');
  setTimeout(() => target.classList.remove('pulse'), 500);
}

function scrollToTarget(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  pulseSection(selector);
}

function setGalleryActive(index) {
  if (!galleryCards.length) return;
  galleryState.active = (index + galleryCards.length) % galleryCards.length;
  renderGallery({ scrollIntoView: true });
}

function renderGallery(options = {}) {
  if (!galleryCards.length) return;
  galleryCards.forEach((card, index) => {
    card.classList.toggle('is-active', index === galleryState.active);
  });
  const activeCard = galleryCards[galleryState.active];
  const activeArt = activeCard?.querySelector('.photo-art');
  if (albumMainArt && activeArt) {
    const styles = getComputedStyle(activeArt);
    albumMainArt.style.backgroundImage = styles.backgroundImage;
    albumMainArt.style.backgroundPosition = styles.backgroundPosition;
    albumMainArt.style.backgroundRepeat = 'no-repeat';
  }

  if (options.scrollIntoView) {
    activeCard?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

function updateCountdown() {
  const now = new Date();
  const diff = Math.max(0, weddingDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = String(days).padStart(2, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
}

async function addBlessing(name, message, options = {}) {
  const blessing = normalizeBlessing({ name, message });
  if (!blessing) {
    throw new Error('INVALID_BLESSING');
  }
  blessing.createdAt = blessing.createdAt ?? Date.now();

  if (options.persist !== false) {
    try {
      const saved = await saveBlessings([blessing]);
      blessingsState = [saved, ...blessingsState];
    } catch {
      blessingsState = [blessing, ...blessingsState];
    }
    syncBlessingsCarousel({ animate: true });
    return;
  }

  if (!blessingList) return;

  blessingList.prepend(createBlessingElement(blessing));
}

async function appendRsvpCsvRow(row) {
  const response = await fetch(rsvpApiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(row),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

document.getElementById('galleryPrev')?.addEventListener('click', () => {
  if (!galleryCards.length) return;
  setGalleryActive(galleryState.active - 1);
});

document.querySelectorAll('[data-map]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.getAttribute('data-map');
    if (key) {
      buildMapModal(key);
      showToast('Đã mở bản đồ chỉ đường.');
    }
  });
});

heroPhoto?.addEventListener('click', openHeroUpload);
heroPhoto?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openHeroUpload();
  }
});

heroUploadBtn?.addEventListener('click', openHeroUpload);

heroUpload?.addEventListener('change', async () => {
  const file = heroUpload.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    setHeroImage(dataUrl);
    try {
      localStorage.setItem(heroStorageKey, dataUrl);
    } catch {
      // Ignore storage errors.
    }
  };
  reader.readAsDataURL(file);
});

heroPhoto?.addEventListener('dragover', (event) => {
  event.preventDefault();
  hero?.classList.add('drag-over');
});

heroPhoto?.addEventListener('dragleave', () => {
  hero?.classList.remove('drag-over');
});

heroPhoto?.addEventListener('drop', (event) => {
  event.preventDefault();
  hero?.classList.remove('drag-over');
  const file = event.dataTransfer?.files?.[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    setHeroImage(dataUrl);
    try {
      localStorage.setItem(heroStorageKey, dataUrl);
    } catch {
      // Ignore storage errors.
    }
  };
  reader.readAsDataURL(file);
});

storyTopUploadBtn?.addEventListener('click', () => openSectionImageUpload('storyTop'));
storyBottomUploadBtn?.addEventListener('click', () => openSectionImageUpload('storyBottom'));
announcementUploadBtn?.addEventListener('click', () => openSectionImageUpload('announcement'));
rsvpUploadBtn?.addEventListener('click', () => openSectionImageUpload('rsvp'));

sectionImageUpload?.addEventListener('change', () => {
  const file = sectionImageUpload.files?.[0];
  const slotName = pendingSectionImageSlot;
  pendingSectionImageSlot = null;
  if (!file || !slotName || !file.type.startsWith('image/')) return;
  const slot = sectionImageSlots[slotName];
  if (!slot?.storageKey) return;

  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    setSectionImage(slotName, dataUrl, {
      message: slotName === 'rsvp'
        ? 'Đã gắn ảnh cho phần xác nhận.'
        : slotName === 'announcement'
          ? 'Đã gắn ảnh cho phần trân trọng báo tin.'
          : 'Đã gắn ảnh cho phần story.',
    });
    try {
      localStorage.setItem(slot.storageKey, dataUrl);
    } catch {
      // Ignore storage errors.
    }
  };
  reader.readAsDataURL(file);
});

document.getElementById('galleryNext')?.addEventListener('click', () => {
  if (!galleryCards.length) return;
  setGalleryActive(galleryState.active + 1);
});

giftBoxBtn?.addEventListener('click', () => {
  buildGiftChooserModal();
});

modalBackdrop?.addEventListener('click', (event) => {
  const choiceButton = event.target.closest('[data-gift-target]');
  if (choiceButton) {
    const targetKey = choiceButton.getAttribute('data-gift-target');
    buildGiftQrModal(targetKey);
    return;
  }

  if (event.target.closest('[data-gift-back]')) {
    buildGiftChooserModal();
    return;
  }

  if (event.target.closest('[data-modal-close]')) {
    closeModal();
  }
});

document.querySelectorAll('[data-jump]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.getAttribute('data-jump');
    if (target) scrollToTarget(target);
  });
});

document.getElementById('rsvpForm')?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (rsvpSubmittedThisLoad) {
    rsvpStatus.textContent = 'Bạn đã gửi rồi.';
    showToast('Bạn đã gửi rồi.');
    return;
  }

  const nameInput = document.getElementById('guestName');
  const rawName = nameInput?.value ?? '';
  const name = rawName.trim().replace(/\s+/g, ' ');
  if (!isValidGuestName(name)) {
    rsvpStatus.textContent = 'Vui lòng nhập tên hợp lệ.';
    showToast(name ? 'Tên không phù hợp, vui lòng nhập lại.' : 'Vui lòng nhập tên của bạn.');
    nameInput?.focus();
    nameInput?.select?.();
    return;
  }

  const countValue = Number(document.getElementById('attendeeCount')?.value || 1);
  const count = Number.isFinite(countValue) && countValue > 0 ? countValue : 1;
  const attendance = document.querySelector('input[name="attendance"]:checked')?.value || 'Có, tôi sẽ tham dự';
  const side = document.querySelector('input[name="side"]:checked')?.value || 'Nhà trai';
  const isJoin = attendance === 'Có, tôi sẽ tham dự';
  const fromBride = side === 'Nhà gái';

  appendRsvpCsvRow({
    name,
    is_join: isJoin,
    quantity: count,
    from_bride: fromBride,
  })
    .then(() => {
      rsvpSubmittedThisLoad = true;
      const submitBtn = document.querySelector('#rsvpForm .primary-btn');
      if (submitBtn) submitBtn.disabled = true;
      rsvpStatus.textContent = `${name} • ${attendance} • ${count} • ${side}`;
      showToast('Đã gửi rồi.');
      spawnHeart(36, '#d15a70');
      spawnHeart(64, '#ef8ba2');
    })
    .catch((error) => {
      console.error('Failed to append RSVP CSV', error);
      showToast('Không thể ghi CSV, thử lại nhé.');
    });
});

document.getElementById('blessingForm')?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const nameInput = document.getElementById('blessingName');
  const messageInput = document.getElementById('blessingMessage');
  const name = nameInput?.value.trim().replace(/\s+/g, ' ') || '';
  const message = messageInput?.value.trim() || '';

  if (!isValidGuestName(name)) {
    showToast(name ? 'Tên không phù hợp, vui lòng nhập lại.' : 'Vui lòng nhập tên của bạn.');
    nameInput?.focus();
    nameInput?.select?.();
    return;
  }

  if (!message) {
    showToast('Mời quý khách nhập lời chúc cho cô dâu chú rể');
    messageInput?.focus();
    return;
  }

  try {
    await addBlessing(name, message);
    showToast('Đã gửi lời chúc.');
    spawnHeart();
    spawnHeart();
    event.target.reset();
  } catch (error) {
    console.error('Failed to save blessing', error);
    showToast('Không thể lưu lời chúc, thử lại nhé.');
  }
});

heartBtn?.addEventListener('click', () => {
  spawnHeartBurstFromButton(heartBtn, 8);
  showToast('Bắn tim!');
});

musicBtn?.addEventListener('click', () => {
  setMusicEnabled(!musicOn);
});

window.setInterval(() => {
  updateCountdown();
}, 1000);

window.addEventListener('pointerdown', () => {
  activateMusicOnUserAction();
}, { passive: true });

document.addEventListener('pointerdown', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.closest('button, a, input, textarea, select, label')) return;
  activateMusicOnUserAction();
}, { passive: true, capture: true });

window.addEventListener('scroll', activateMusicOnUserAction, { passive: true });

bgMusic?.addEventListener('play', syncMusicButton);
bgMusic?.addEventListener('pause', syncMusicButton);

window.addEventListener('resize', renderGallery);

modalBackdrop?.addEventListener('click', (event) => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

modalClose?.addEventListener('click', closeModal);

modalBackdrop?.addEventListener('click', (event) => {
  const target = event.target;
  if (target instanceof HTMLElement && target.hasAttribute('data-modal-close')) {
    closeModal();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
    closeModal();
  }
});

(async () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  loadSavedHeroImage();
  loadSavedSectionImage('announcement');
  loadSavedSectionImage('countdown');
  loadSavedSectionImage('storyTop');
  loadSavedSectionImage('storyBottom');
  loadSavedSectionImage('rsvp');
  initScrollMotion();
  renderCalendar();
  renderGallery({ scrollIntoView: false });
  syncMusicButton();
  startMusic();
  updateCountdown();

  void loadDefaultAssets().catch((error) => {
    console.error('Failed to load default assets', error);
  });

  void initBlessings().catch((error) => {
    console.error('Failed to load blessings', error);
  });

  scheduleDeferredAssets();
})();

const blessingSuggestionButtons = document.querySelectorAll('[data-blessing-suggestion]');
const blessingMessageInput = document.getElementById('blessingMessage');
blessingSuggestionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const suggestion = button.getAttribute('data-blessing-suggestion') || '';
    if (!blessingMessageInput) return;
    blessingMessageInput.value = suggestion;
    blessingMessageInput.focus();
  });
});
