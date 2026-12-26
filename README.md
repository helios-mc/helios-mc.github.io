# Helios-Site

Статический сайт лаунчера **Helios** (HTML + CSS + vanilla JS, self-hosted шрифты и реальные скриншоты).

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
- **Свой VPS (Nginx / Caddy)**: скопируйте папку в `/var/www/helios-site`.

Сайт сам подтягивает последний релиз из `mikkya2123-ship-it/Helios-Releases` (версия, размер, ссылка на установщик и `SHA-256`) с резервным значением `v1.0.0`.
