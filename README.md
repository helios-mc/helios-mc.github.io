# Perihel Site (formerly Helios-Site)

Статический сайт лаунчера **Perihel** (ранее **Helios**; переименован из-за совпадения с `dscalzi/HeliosLauncher`). HTML + CSS + vanilla JS, self-hosted шрифты и реальные скриншоты.

Telegram: https://t.me/perihel_launcher

## Локальный просмотр
Любой статический сервер в папке `D:\Project\Helios-Site`, например:
```powershell
npx serve .
```
или через Python:
```powershell
python -m http.server 8080
```

## Деплой (когда будете готовы)
- **Cloudflare Pages / GitHub Pages / Netlify**: бесплатно — просто загрузите содержимое этой папки (без сборки).
- **Свой VPS (Nginx / Caddy)**: скопируйте папку в `/var/www/perihel-site`.

Сайт сам подтягивает последний релиз из `mikkya2123-ship-it/Perihel-Releases` (версия, размер, ссылка на установщик и `SHA-256`).
