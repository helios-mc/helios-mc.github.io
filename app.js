/* Perihel-Site (formerly Helios-Site) interactions: header scroll state, screenshot tabs, GitHub Releases sync, RU/EN captions */

const RELEASES_API = 'https://api.github.com/repos/mikkya2123-ship-it/Perihel-Releases/releases/latest';
const DEFAULT_RELEASE = {
  version: '1.0.9',
  tag: 'v1.0.9',
  assetName: 'Perihel_1.0.9_x64-setup.exe',
  downloadUrl: 'https://github.com/mikkya2123-ship-it/Perihel-Releases/releases/download/v1.0.9/Perihel_1.0.9_x64-setup.exe',
  sizeBytes: 4517269,
  sha256: '879e51a33dd86897f6755a305a4336386f9866301f833409cd27aa7348f57885',
};

const SHOTS = {
  'launch-observatory': {
    src: './assets/screenshots/launch-observatory.png',
    alt: { ru: 'Экран запуска Perihel', en: 'Perihel launch screen' },
    caption: {
      ru: 'Экран запуска с боковым меню, активной сборкой и подборкой модов под её версию.',
      en: 'Launch screen with sidebar navigation, active instance, and mod picks matched to its version.',
    },
  },
  mods: {
    src: './assets/screenshots/mods.png',
    alt: { ru: 'Каталог SolsticeMods в Perihel', en: 'SolsticeMods catalog in Perihel' },
    caption: {
      ru: 'Единый поиск по Modrinth и CurseForge (с ключом API из console.curseforge.com) под версию и загрузчик выбранной сборки. В установленных есть обновление всех модов и откаты.',
      en: 'Unified search across Modrinth and CurseForge (with an API key from console.curseforge.com) matched to your instance version and loader. Includes bulk updates and rollbacks.',
    },
  },
  'instances-worlds': {
    src: './assets/screenshots/instances-worlds.png',
    alt: { ru: 'Вкладка Миры и копии в Инстансах Perihel', en: 'Worlds & backups tab in Perihel Instances' },
    caption: {
      ru: 'Время в игре, список миров с копированием сида, запуск прямо в мир и резервные копии.',
      en: 'Playtime tracking, world list with click-to-copy seeds, direct world launch, and backups.',
    },
  },
  skins: {
    src: './assets/screenshots/skins.png',
    alt: { ru: 'Каталог скинов Perihel', en: 'Perihel skin catalog' },
    caption: {
      ru: 'Каталог Crafty и MineSkin, поиск по нику и тегам, импорт своего PNG.',
      en: 'Crafty and MineSkin catalog, search by nickname or tags, and custom PNG upload.',
    },
  },
  'crash-autofix': {
    src: './assets/screenshots/crash-autofix.png',
    alt: { ru: 'Окно разбора вылета с кнопкой Исправить автоматически', en: 'Crash analyzer dialog with Fix automatically button' },
    caption: {
      ru: 'Разбор ошибки по-русски и кнопка установки недостающего мода с зависимостями.',
      en: 'Clear crash diagnosis and a button to install the missing mod with its dependencies.',
    },
  },
};

const THEME_SHOTS = {
  observatory: {
    src: './assets/screenshots/launch-observatory.png',
    alt: { ru: 'Стиль Обсерватория в Perihel', en: 'Observatory theme in Perihel' },
    caption: {
      ru: '<strong>Обсерватория:</strong> тёмный фон, Golos Text и Geist, скруглённые панели и живой WebGL-шейдер чёрной дыры (в настройках можно вернуть ANSI-арт).',
      en: '<strong>Observatory:</strong> dark canvas, Golos Text and Geist, rounded panels, and a live black hole WebGL shader (can switch back to ANSI art in Settings).',
    },
  },
  minecraft: {
    src: './assets/screenshots/launch-minecraft.png',
    alt: { ru: 'Стиль Minecraft в Perihel', en: 'Minecraft theme in Perihel' },
    caption: {
      ru: '<strong>Minecraft:</strong> квадратные рамки, текстуры земли и камня, шрифт Monocraft и вращающийся 3D-остров с водопадом и светлячками (в 1.0.5, можно выключить).',
      en: '<strong>Minecraft:</strong> sharp borders, dirt and stone textures, Monocraft font, and a rotating 3D island with waterfall and fireflies (toggleable in Settings).',
    },
  },
  newyear: {
    src: './assets/screenshots/launch-newyear.png',
    alt: { ru: 'Стиль Новый год в Perihel', en: 'New Year theme in Perihel' },
    caption: {
      ru: '<strong>Новый год:</strong> зимний фон, гирлянда под шапкой и WebGL-шейдер северного сияния (в 1.0.5, в настройках можно вернуть ANSI-ёлку).',
      en: '<strong>New Year:</strong> winter backdrop, fairy lights under the titlebar, and a northern lights WebGL shader (can switch back to the ANSI tree in Settings).',
    },
  },
};

let currentRelease = DEFAULT_RELEASE;
let currentShotKey = 'launch-observatory';
let currentThemeKey = 'observatory';

function siteLang() {
  return window.heliosSiteLang === 'en' ? 'en' : 'ru';
}

function bindImageTabs(groupId, imgId, capId, map, attrName, onPick) {
  const group = document.getElementById(groupId);
  const img = document.getElementById(imgId);
  const cap = document.getElementById(capId);
  if (!group || !img || !cap) return;

  group.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const key = btn.getAttribute(attrName);
    const data = map[key];
    if (!data) return;

    group.querySelectorAll('.tab').forEach((t) => {
      const on = t === btn;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    onPick?.(key);

    img.classList.add('is-swapping');
    const pre = new Image();
    pre.onload = () => {
      const lang = siteLang();
      img.src = data.src;
      img.alt = data.alt[lang];
      cap.innerHTML = data.caption[lang];
      img.classList.remove('is-swapping');
    };
    pre.onerror = () => {
      img.classList.remove('is-swapping');
    };
    pre.src = data.src;
  });
}

function fmtMb(bytes) {
  const val = (Number(bytes) / (1024 * 1024)).toFixed(2);
  return siteLang() === 'en' ? `${val} MB` : `${val} МБ`;
}

function applyReleaseInfo(info) {
  currentRelease = info;
  document.querySelectorAll('[data-download-link]').forEach((a) => {
    if (typeof info.downloadUrl === 'string' && info.downloadUrl.startsWith('https://github.com/')) {
      a.setAttribute('href', info.downloadUrl);
    }
  });
  document.querySelectorAll('[data-release-tag]').forEach((el) => (el.textContent = info.tag));
  const mb = fmtMb(info.sizeBytes);
  document.querySelectorAll('[data-release-size-full]').forEach((el) => (el.textContent = mb));
  const dlLabel = document.querySelector('[data-download-label]');
  if (dlLabel && info.assetName) {
    dlLabel.textContent = siteLang() === 'en'
      ? `Download ${info.assetName}`
      : `Скачать ${info.assetName}`;
  }
  const shaEl = document.getElementById('release-sha256');
  if (shaEl && info.sha256) shaEl.textContent = info.sha256;
}

function syncLocalizedDynamicText() {
  const lang = siteLang();
  const shot = SHOTS[currentShotKey];
  const sImg = document.getElementById('showcase-img');
  const sCap = document.getElementById('showcase-caption');
  if (shot && sImg && sCap) {
    sImg.alt = shot.alt[lang];
    sCap.innerHTML = shot.caption[lang];
  }
  const th = THEME_SHOTS[currentThemeKey];
  const tImg = document.getElementById('style-img');
  const tCap = document.getElementById('style-caption');
  if (th && tImg && tCap) {
    tImg.alt = th.alt[lang];
    tCap.innerHTML = th.caption[lang];
  }
  applyReleaseInfo(currentRelease);
}

async function syncLatestRelease() {
  try {
    const resp = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!resp.ok) return;
    const json = await resp.json();
    const asset = (json.assets || []).find((a) => typeof a.name === 'string' && a.name.endsWith('-setup.exe'))
      || (json.assets || []).find((a) => typeof a.name === 'string' && a.name.endsWith('.exe'));
    if (!asset || !asset.browser_download_url) return;
    const tag = String(json.tag_name || DEFAULT_RELEASE.tag);
    const ver = tag.replace(/^v/i, '');
    const digest = typeof asset.digest === 'string' ? asset.digest.replace(/^sha256:/i, '') : DEFAULT_RELEASE.sha256;
    applyReleaseInfo({
      version: ver,
      tag,
      assetName: asset.name,
      downloadUrl: asset.browser_download_url,
      sizeBytes: asset.size || DEFAULT_RELEASE.sizeBytes,
      sha256: digest,
    });
  } catch {
    // Keep static fallback silently when offline or rate-limited.
  }
}

function initCopySha() {
  const btn = document.getElementById('copy-sha');
  const code = document.getElementById('release-sha256');
  if (!btn || !code) return;
  btn.addEventListener('click', async () => {
    const isEn = siteLang() === 'en';
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      btn.textContent = isEn ? 'Copied' : 'Скопировано';
      setTimeout(() => (btn.textContent = siteLang() === 'en' ? 'Copy' : 'Копировать'), 1800);
    } catch {
      btn.textContent = isEn ? 'Failed' : 'Не вышло';
      setTimeout(() => (btn.textContent = siteLang() === 'en' ? 'Copy' : 'Копировать'), 1800);
    }
  });
}

function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  sync();
  window.addEventListener('scroll', sync, { passive: true });
}

document.addEventListener('helios:lang-change', syncLocalizedDynamicText);

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  bindImageTabs('shot-tabs', 'showcase-img', 'showcase-caption', SHOTS, 'data-shot', (key) => {
    currentShotKey = key;
  });
  bindImageTabs('theme-tabs', 'style-img', 'style-caption', THEME_SHOTS, 'data-theme-pick', (key) => {
    currentThemeKey = key;
    document.getElementById('style-stage')?.setAttribute('data-active-theme', key);
  });
  initCopySha();
  applyReleaseInfo(DEFAULT_RELEASE);
  syncLocalizedDynamicText();
  void syncLatestRelease();
});
