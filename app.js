/* Helios-Site interactions: header scroll state, real screenshot tabs, GitHub Releases sync */

const RELEASES_API = 'https://api.github.com/repos/mikkya2123-ship-it/Helios-Releases/releases/latest';
const DEFAULT_RELEASE = {
  version: '1.0.6',
  tag: 'v1.0.6',
  assetName: 'Helios_1.0.6_x64-setup.exe',
  downloadUrl: 'https://github.com/mikkya2123-ship-it/Helios-Releases/releases/download/v1.0.6/Helios_1.0.6_x64-setup.exe',
  sizeBytes: 3728862,
  sha256: 'ed6d1b4df903e3eba289d032e94299d0b50124a756852472add88bc40c3038fc',
};

const SHOTS = {
  'launch-observatory': {
    src: './assets/screenshots/launch-observatory.png',
    alt: 'Экран запуска Helios',
    caption: 'Экран запуска с боковым меню, активной сборкой и подборкой модов под её версию.',
  },
  mods: {
    src: './assets/screenshots/mods.png',
    alt: 'Каталог SolsticeMods в Helios',
    caption: 'Единый поиск по Modrinth и CurseForge (с ключом API из console.curseforge.com) под версию и загрузчик выбранной сборки. В установленных есть обновление всех модов и откаты.',
  },
  'instances-worlds': {
    src: './assets/screenshots/instances-worlds.png',
    alt: 'Вкладка Миры и копии в Инстансах Helios',
    caption: 'Время в игре, список миров с копированием сида, запуск прямо в мир и резервные копии.',
  },
  skins: {
    src: './assets/screenshots/skins.png',
    alt: 'Каталог скинов Helios',
    caption: 'Каталог Crafty и MineSkin, поиск по нику и тегам, импорт своего PNG.',
  },
  'crash-autofix': {
    src: './assets/screenshots/crash-autofix.png',
    alt: 'Окно разбора вылета с кнопкой Исправить автоматически',
    caption: 'Разбор ошибки по-русски и кнопка установки недостающего мода с зависимостями.',
  },
};

const THEME_SHOTS = {
  observatory: {
    src: './assets/screenshots/launch-observatory.png',
    alt: 'Стиль Обсерватория в Helios',
    caption: '<strong>Обсерватория:</strong> тёмный фон, Golos Text и Geist, скруглённые панели и живой WebGL-шейдер чёрной дыры (в настройках можно вернуть ANSI-арт).',
  },
  minecraft: {
    src: './assets/screenshots/launch-minecraft.png',
    alt: 'Стиль Minecraft в Helios',
    caption: '<strong>Minecraft:</strong> квадратные рамки, текстуры земли и камня, шрифт Monocraft и вращающийся 3D-остров с водопадом и светлячками (в 1.0.5, можно выключить).',
  },
  newyear: {
    src: './assets/screenshots/launch-newyear.png',
    alt: 'Стиль Новый год в Helios',
    caption: '<strong>Новый год:</strong> зимний фон, гирлянда под шапкой и WebGL-шейдер северного сияния (в 1.0.5, в настройках можно вернуть ANSI-ёлку).',
  },
};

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
      img.src = data.src;
      img.alt = data.alt;
      cap.innerHTML = data.caption;
      img.classList.remove('is-swapping');
    };
    pre.onerror = () => {
      img.classList.remove('is-swapping');
    };
    pre.src = data.src;
  });
}

function fmtMb(bytes) {
  return `${(Number(bytes) / (1024 * 1024)).toFixed(2)} МБ`;
}

function applyReleaseInfo(info) {
  document.querySelectorAll('[data-download-link]').forEach((a) => {
    if (typeof info.downloadUrl === 'string' && info.downloadUrl.startsWith('https://github.com/')) {
      a.setAttribute('href', info.downloadUrl);
    }
  });
  document.querySelectorAll('[data-release-tag]').forEach((el) => (el.textContent = info.tag));
  const mb = fmtMb(info.sizeBytes);
  document.querySelectorAll('[data-release-size-full]').forEach((el) => (el.textContent = mb));
  const dlLabel = document.querySelector('[data-download-label]');
  if (dlLabel && info.assetName) dlLabel.textContent = `Скачать ${info.assetName}`;
  const shaEl = document.getElementById('release-sha256');
  if (shaEl && info.sha256) shaEl.textContent = info.sha256;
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
    // Keep static v1.0.6 fallback silently when offline or rate-limited.
  }
}

function initCopySha() {
  const btn = document.getElementById('copy-sha');
  const code = document.getElementById('release-sha256');
  if (!btn || !code) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      btn.textContent = 'Скопировано';
      setTimeout(() => (btn.textContent = 'Копировать'), 1800);
    } catch {
      btn.textContent = 'Не вышло';
      setTimeout(() => (btn.textContent = 'Копировать'), 1800);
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

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  bindImageTabs('shot-tabs', 'showcase-img', 'showcase-caption', SHOTS, 'data-shot');
  bindImageTabs('theme-tabs', 'style-img', 'style-caption', THEME_SHOTS, 'data-theme-pick', (key) => {
    document.getElementById('style-stage')?.setAttribute('data-active-theme', key);
  });
  initCopySha();
  applyReleaseInfo(DEFAULT_RELEASE);
  void syncLatestRelease();
});
