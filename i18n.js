/* Minimal RU / EN switcher for Perihel-Site (formerly Helios-Site; caches original Russian DOM text/HTML). */

(() => {
  const STORAGE_KEY = 'helios-site-lang';

  const EN_TEXT = {
    // Shared header & footer
    'nav.screenshots': 'Screenshots',
    'nav.features': 'Features',
    'nav.styles': 'Themes',
    'nav.compare': 'Compare',
    'nav.home': 'Home',
    'nav.privacy': 'Privacy',
    'nav.terms': 'Terms',
    'nav.download': 'Download',
    'nav.source': 'Source code',
    'nav.releases': 'Releases',
    'footer.note': 'Unofficial Minecraft: Java Edition launcher (formerly Helios). Not affiliated with Mojang Studios, Microsoft, Modrinth, CurseForge, Fabric, Quilt, Forge, NeoForge, or dscalzi/HeliosLauncher.',

    // index.html meta & hero
    'home.title': 'Perihel — Minecraft: Java Edition launcher',
    'home.hero.title': 'Minecraft launcher for Windows',
    'home.hero.lead': 'Runs Vanilla, Fabric, Quilt, Forge, and NeoForge from 1.7.10 to 26.x. Mods from Modrinth and CurseForge, skins, worlds, and crash analysis in one window.',
    'home.hero.cta': 'Download',
    'home.hero.shots': 'Screenshots',
    'home.hero.rename': 'Formerly Helios',
    'home.hero.renameLink': 'why we renamed',

    // Screenshots
    'home.shots.h2': 'Inside the app',
    'home.shots.sub': 'Real screenshots from Perihel.',
    'home.shots.tab.play': 'Play',
    'home.shots.tab.worlds': 'Worlds & backups',
    'home.shots.tab.skins': 'Skins',
    'home.shots.tab.crashes': 'Crashes',
    'home.shots.caption': 'Launch screen with sidebar navigation, active instance, and mod picks matched to its version.',

    // Features
    'home.feat.h2': 'Features',
    'home.feat.sub': 'What Perihel includes.',
    'home.feat.1.h3': 'Install missing mods right from the crash window',
    'home.feat.1.p1': 'When the game exits with an error, Perihel reads the latest log and explains what failed in plain language. For known missing dependencies, a one-click <strong>“Fix automatically”</strong> button appears right in the dialog.',
    'home.feat.1.p2': 'Detects MixinBooter, Fabric API, Cloth Config, Architectury API, GeckoLib, Curios, Fabric Language Kotlin, low memory, and wrong Java version. Installing any mod pulls in its required dependencies too.',
    'home.feat.2.h3': 'Skins in singleplayer',
    'home.feat.2.p1': 'In Prism and Modrinth App, local skins require installing OfflineSkins and placing files manually. In Perihel, pick a skin from Crafty or MineSkin, or upload your own PNG.',
    'home.feat.2.p2': 'If CustomSkinLoader or OfflineSkins is already installed, the file is copied there. Otherwise, Perihel builds a <code>HeliosSkin.zip</code> resource pack for Minecraft 1.12.2 through 26.x. Each instance can use its own skin.',
    'home.feat.3.h3': 'Worlds, backups, and screenshots',
    'home.feat.3.p1': 'Each instance lists your worlds with mode, version, size, and a click-to-copy seed. On 1.20+, you can launch straight into a chosen world.',
    'home.feat.3.p2': 'Before updating all mods, Perihel saves old <code>.jar</code> files for rollback and backs up your worlds. In-game screenshots open in a grid, zoom in, and copy straight to the Windows clipboard.',
    'home.fact.1.h4': 'Servers & mod checks',
    'home.fact.1.p': 'Aternos, exaroton, Pterodactyl, SFTP/folder, and local servers with live ping, console, and pre-launch mod sync. Fixes mismatches in one click.',
    'home.fact.2.h4': 'Cleanup & mods tab',
    'home.fact.2.p': 'Spots broken archives, duplicates, wrong loaders, and leftover libraries, moving them to <code>.helios/disabled_mods</code> with rollback. Every instance has its own Mods tab.',
    'home.fact.3.h4': 'Faster downloads',
    'home.fact.3.p': 'Unified download queue for client, libraries, assets, and Java, parallel mod updates, HTTP/2, and verified-file caching for instant repeat launches.',
    'home.fact.4.h4': 'Legacy Forge',
    'home.fact.4.p': 'Before running the Forge 1.12.2 installer, libraries are pre-fetched over modern TLS with SHA-1 checks so older Java 8 doesn’t time out.',
    'home.fact.5.h4': 'Mod presets & .mrpack',
    'home.fact.5.p': 'When creating an instance, toggle “More FPS”, “Shaders”, or “Play with friends” (e4mc). Export and import instances as <code>.mrpack</code> files.',
    'home.fact.6.h4': 'Updates & language',
    'home.fact.6.p': 'Russian and English UI (switch in Settings). When a new release drops, the version in the titlebar glows, verifies SHA-256, and runs the update.',
    'home.fact.7.h4': 'Native optimization engine',
    'home.fact.7.p': 'Four profiles (Off, Min, Balanced, Max) without extra mods: smart GC and JVM flags, discrete GPU pinning and EcoQoS off on Windows, gentle options.txt tuning with rollback, and sleeping WebGL effects while playing.',
    'home.fact.8.h4': 'Imports, share codes & Discord',
    'home.fact.8.p': 'Import instances from Prism, Freesm, Modrinth App, TLauncher, and Legacy Launcher, CurseForge <code>.zip</code> packs, <code>PERIHEL1-...</code> share codes (legacy <code>HELIOS1-...</code> supported), and automatic world backups.',

    // Styles
    'home.styles.h2': 'Three UI themes',
    'home.styles.sub': 'Switches fonts, textures, button shapes, and the launch screen backdrop.',
    'home.styles.obs': 'Observatory',
    'home.styles.ny': 'New Year',
    'home.styles.caption': '<strong>Observatory:</strong> dark canvas, Golos Text and Geist, rounded panels, and a live black hole WebGL shader (can switch back to ANSI art in Settings).',

    // Compare
    'home.cmp.h2': 'Comparison',
    'home.cmp.sub': 'How Perihel compares to Modrinth App and Prism Launcher.',
    'home.cmp.r1.k': 'Windows installer',
    'home.cmp.r1.m': 'Compact (Tauri)',
    'home.cmp.r1.p': '~20–40 MB (Qt)',
    'home.cmp.r2.k': 'Ads in UI',
    'home.cmp.r2.h': '<span class="yes">None</span>',
    'home.cmp.r2.m': 'Sidebar banner (removed in Modrinth+)',
    'home.cmp.r2.p': '<span class="yes">None</span>',
    'home.cmp.r3.k': 'Crash diagnosis + auto-install mod',
    'home.cmp.r3.h': '<span class="yes">Included</span>',
    'home.cmp.r3.m': 'No',
    'home.cmp.r3.p': 'No',
    'home.cmp.r4.k': 'Local skin in singleplayer',
    'home.cmp.r4.h': '<span class="yes">Auto-configured</span>',
    'home.cmp.r4.m': 'Manual via mod',
    'home.cmp.r4.p': 'Manual via mod',
    'home.cmp.r5.k': 'Forge 1.12.2 library pre-fetch',
    'home.cmp.r5.h': '<span class="yes">Included</span>',
    'home.cmp.r5.m': 'Depends on installer',
    'home.cmp.r5.p': 'Standard downloader',
    'home.cmp.r6.k': 'Mod sources',
    'home.cmp.r6.h': '<strong>Modrinth, CurseForge</strong> (with API key)',
    'home.cmp.r7.k': 'Mod sandboxing',
    'home.cmp.r7.h': 'Isolated instance folders',
    'home.cmp.r7.m': '<strong>Optional</strong>',
    'home.cmp.r7.p': 'Isolated instance folders',
    'home.cmp.r8.k': 'Source code',
    'home.cmp.r8.h': '<span class="yes">Open (GPL-3.0)</span>',
    'home.cmp.r8.m': 'Open (GPL-3.0)',
    'home.cmp.r8.p': 'Open (GPL-3.0)',
    'home.cmp.r9.k': 'Platforms',

    // Download card
    'home.dl.kicker': 'Release',
    'home.dl.h2': 'Download for Windows',
    'home.dl.sub': 'Single installer, no background services. Anonymized error reports (without nickname, UUID, tokens, IP, server addresses, or Windows username) can be inspected and turned off in Settings. Local profiles work offline or on <code>online-mode=false</code> servers; licensed servers require Microsoft sign-in and Minecraft: Java Edition.',
    'home.dl.all': 'All releases',
    'home.dl.sys': 'System',
    'home.dl.size': 'File size',
    'home.dl.copy': 'Copy',

    // Rename note
    'home.rename.h2': 'Why Perihel',
    'home.rename.p1': 'We genuinely didn’t want to drop the name <strong>Helios</strong>, but discovered an established Electron Minecraft launcher sharing the same name (<code>dscalzi/HeliosLauncher</code>). To avoid confusion or any impression of copying, the project moved to <strong>Perihel</strong>.',
    'home.rename.p2': 'Everything is written from scratch in Rust + Tauri. Upgrading is seamless: existing instances, worlds, mods, settings, and <code>HELIOS1-...</code> share codes continue to work automatically.',

    // Privacy page
    'priv.title': 'Privacy Policy — Perihel',
    'priv.crumb': 'Privacy Policy',
    'priv.h1': 'Privacy Policy',
    'priv.lead': 'Plain and honest summary of what Perihel (formerly Helios) stores on your PC, which third-party services it contacts, and what goes into crash reports. No hidden tracking or fine print.',
    'priv.meta.upd': 'Updated <strong>January 1, 2027</strong>',
    'priv.meta.lic': 'License <strong>GPL-3.0</strong>',
    'priv.tldr.1.h3': 'No ads or data sales',
    'priv.tldr.1.p': 'Neither the launcher nor this site runs ad networks, analytics trackers, or user profiling.',
    'priv.tldr.2.h3': 'Secrets encrypted locally',
    'priv.tldr.2.p': 'API keys (CurseForge, server panels) are protected with Windows DPAPI and stay on your PC.',
    'priv.tldr.3.h3': 'Tokens in memory only',
    'priv.tldr.3.p': 'Microsoft access/refresh tokens are never written to disk and clear when the window closes.',
    'priv.tldr.4.h3': 'Opt-out error reports',
    'priv.tldr.4.p': 'Crash reports scrub nickname, UUID, tokens, IP, and paths before sending. Disable in one toggle.',
    'priv.j.1': 'Scope',
    'priv.j.2': 'Local data',
    'priv.j.3': 'Accounts',
    'priv.j.4': 'Error reports',
    'priv.j.5': 'Discord & import',
    'priv.j.6': 'APIs & services',
    'priv.j.7': 'Cookies',
    'priv.j.8': 'Deletion',
    'priv.j.9': 'Contacts',
    'priv.s1.h2': '1. Who we are and scope',
    'priv.s1.p1': 'This policy applies to the <strong>Perihel</strong> (formerly <strong>Helios</strong>) desktop app for Windows (source code open at <a href="https://github.com/mikkya2123-ship-it/Perihel" target="_blank" rel="noopener noreferrer">mikkya2123-ship-it/Perihel</a>) and this official website.',
    'priv.s1.p2': 'Perihel is an independent, unofficial open-source project under <strong>GPL-3.0</strong> maintained by <code>mikkya2123-ship-it</code>. It was renamed from Helios to avoid overlapping with the existing <code>dscalzi/HeliosLauncher</code> project. It is not affiliated with Mojang Studios, Microsoft, Modrinth, CurseForge (Overwolf), Fabric, Quilt, MinecraftForge, NeoForged, Discord, or dscalzi/HeliosLauncher.',
    'priv.s2.h2': '2. What is stored locally on your PC',
    'priv.s2.p1': 'All launcher data lives in <code>%APPDATA%\\Perihel</code> (or the existing <code>%APPDATA%\\Helios</code> when upgrading, or the directory set by <code>PERIHEL_HOME</code> / <code>HELIOS_HOME</code>). Perihel installs no background services and never uploads this folder to the author.',
    'priv.s2.l1': '<strong>Settings & instances</strong> (<code>perihel.json</code> or existing <code>helios.json</code>): instance list, versions, RAM, Java path, theme, language, playtime, saved servers, and local profile (nickname and UUID, no tokens).',
    'priv.s2.l2': '<strong>Encrypted secrets</strong> (<code>server_secrets.bin</code>): optional CurseForge API keys, server panel tokens, and SFTP credentials are encrypted with Windows <strong>DPAPI</strong>, tied to your Windows account.',
    'priv.s2.l3': '<strong>Game data</strong>: mods, worlds, world backups (<code>.helios/world_backups</code>), screenshots, configs, logs, shared libraries, assets, and Mojang Java runtimes.',
    'priv.s2.l4': '<strong>Share exports</strong> (<code>PERIHEL1-...</code> codes, legacy <code>HELIOS1-...</code> supported, and <code>.hpack</code> files): generated locally only when you ask, without tokens, API keys, passwords, worlds, or <code>.helios/</code> files.',
    'priv.s3.h2': '3. Accounts and sign-in',
    'priv.s3.h3a': 'Microsoft account (OAuth device-code)',
    'priv.s3.p1': 'Sign-in uses your own public Microsoft Entra ID app (Azure Client ID). Your password is entered only on Microsoft’s official page (<code>microsoft.com/link</code>) — Perihel never sees or handles it.',
    'priv.s3.p2': 'Xbox Live, XSTS, and Minecraft Services tokens are used solely to verify Java Edition ownership and launch the game. <strong>Access and refresh tokens stay strictly in memory</strong> until you close Perihel and are not saved to disk.',
    'priv.s3.h3b': 'Local offline profile',
    'priv.s3.p3': 'When using a local profile, Perihel stores only the nickname and UUID (derived via standard <code>OfflinePlayer</code> rules or imported from Prism / Freesm). No auth data is sent to Perihel servers.',
    'priv.s4.h2': '4. Anonymized error reports',
    'priv.s4.p1': 'To diagnose launch failures and mod crashes faster, Perihel can send anonymized reports (on game crash or server kick) to a Supabase Edge Function: <code>oitrufyaqysmojkvnmro.supabase.co/functions/v1/report</code>.',
    'priv.s4.b1.h4': 'What may be sent',
    'priv.s4.b1.l1': 'Event type and crash category (e.g. <code>missing_mod</code>)',
    'priv.s4.b1.l2': 'Process exit code and Perihel version',
    'priv.s4.b1.l3': 'OS and architecture (e.g. <code>windows-x86_64</code>)',
    'priv.s4.b1.l4': 'Minecraft version, loader, and loader version',
    'priv.s4.b1.l5': 'Short cause summary and missing mod IDs',
    'priv.s4.b1.l6': 'Scrubbed log tail (up to 16 KB)',
    'priv.s4.b2.h4': 'Automatically scrubbed before sending',
    'priv.s4.b2.l1': 'Player nickname (including <code>Setting user</code> and <code>GameProfile</code>)',
    'priv.s4.b2.l2': 'All UUIDs and Windows / POSIX username paths',
    'priv.s4.b2.l3': 'JWT, Bearer/Basic tokens, and API keys (<code>sk-</code>, <code>ghp_</code>, <code>AKIA</code>, <code>AIza</code>, etc.)',
    'priv.s4.b2.l4': '<code>password=</code>, <code>api_key=</code>, <code>access_token=</code>, and <code>session_id=</code> values',
    'priv.s4.b2.l5': 'Email addresses and IPv4 addresses',
    'priv.s4.b2.l6': 'Hostnames matching <code>*.aternos.me</code>, <code>*.aternos.host</code>, <code>*.exaroton.me</code>',
    'priv.s4.call.t': 'Full control in Settings',
    'priv.s4.call.p': 'Open <strong>Settings → Error reporting</strong> at any time to click <strong>“What is sent?”</strong> and preview the exact JSON sample, or turn reporting off completely with one switch. Supabase still processes standard HTTPS transport metadata like any web host.',
    'priv.s5.h2': '5. Discord Rich Presence and launcher import',
    'priv.s5.p1': '<strong>Discord Rich Presence</strong> talks strictly locally over a standard Windows Named Pipe (<code>\\\\.\\pipe\\discord-ipc-0..9</code>) to your running Discord desktop app. Only instance name, Minecraft version, loader, and start time are sent (only when enabled with your Discord Application ID). Nothing goes to Perihel servers.',
    'priv.s5.p2': '<strong>Importing from other launchers</strong> (Prism Launcher, Freesm Launcher, Modrinth App, TLauncher, Legacy Launcher, or a folder you pick) happens completely locally. When reading Prism / Freesm <code>accounts.json</code>, Perihel reads <strong>only offline profiles</strong> (name and UUID) — Microsoft tokens from other launchers are ignored and never copied.',
    'priv.s6.h2': '6. Third-party services and APIs',
    'priv.s6.p1': 'To download game files, mods, skins, and updates, Perihel connects directly from your PC to the official services below. Each follows its own privacy policy:',
    'priv.s6.th1': 'Service',
    'priv.s6.th2': 'Why Perihel calls it',
    'priv.s6.th3': 'What is sent',
    'priv.s6.r1.c2': 'Account sign-in, ownership check, client, libraries, assets, and Java downloads',
    'priv.s6.r1.c3': 'OAuth device-code, auth tokens, HTTPS file requests',
    'priv.s6.r2.c2': 'Loader metadata/installers and local server jar',
    'priv.s6.r2.c3': 'Standard HTTPS requests without account data',
    'priv.s6.r3.c2': 'Mod/modpack catalog, downloads, and SHA-1 lookup on share export',
    'priv.s6.r3.c3': 'Search queries, MC/loader versions, SHA-1 hashes of <code>.jar</code> files',
    'priv.s6.r4.c2': 'Extra mod catalog and <code>.zip</code> modpack import (when key is set)',
    'priv.s6.r4.c3': 'Your <code>x-api-key</code> header, search queries, and file IDs',
    'priv.s6.r5.c2': 'Skin catalog and preview textures',
    'priv.s6.r5.c3': 'The search query, nickname, or texture you open',
    'priv.s6.r6.c2': 'Checking new Perihel releases and downloading the installer',
    'priv.s6.r6.c3': 'Request to <code>Perihel-Releases/releases/latest</code>',
    'priv.s6.r7.c1': 'Supabase (reports)',
    'priv.s6.r7.c2': 'Receiving anonymized error reports (when enabled)',
    'priv.s6.r7.c3': 'Scrubbed JSON report (see section 4)',
    'priv.s6.r8.c1': 'Your servers (exaroton, Pterodactyl, SFTP)',
    'priv.s6.r8.c2': 'Only if you manually add a server integration',
    'priv.s6.r8.c3': 'Requests to the host you configured with your DPAPI-stored keys',
    'priv.s6.p2': 'External links (CurseForge, Telegram, GitHub, Discord Developer Portal) open in your default browser under each site’s own terms.',
    'priv.s7.h2': '7. Website and cookies',
    'priv.s7.p1': 'This website sets <strong>no first-party cookies</strong>, ad pixels, Google Analytics, Yandex Metrica, or tracking forms. All fonts are self-hosted.',
    'priv.s7.p2': 'The only automatic external request on the homepage goes to the public <code>api.github.com</code> endpoint to display the latest release version, size, and SHA-256 hash. As with any website, Netlify and GitHub may log standard HTTP metadata (IP, timestamp, User-Agent) for reliability and abuse prevention.',
    'priv.s8.h2': '8. Security, age, and data deletion',
    'priv.s8.p1': 'Game and mod downloads are checked with SHA-1 / SHA-512 hashes, update installers with SHA-256, and modpack / <code>.hpack</code> archives enforce file-count, size, and path-traversal limits.',
    'priv.s8.p2': 'Because Perihel has no cloud user accounts, deleting your data is completely in your hands:',
    'priv.s8.l1': 'Delete <code>%APPDATA%\\Perihel</code> (or legacy <code>%APPDATA%\\Helios</code> / your <code>PERIHEL_HOME</code> folder) to remove all local settings, keys, cache, and instances.',
    'priv.s8.l2': 'Click “Remove” inside the CurseForge API card in Settings to delete only your saved CurseForge key.',
    'priv.s8.l3': 'Toggle off “Send anonymized error reports” in Settings to stop telemetry immediately.',
    'priv.s8.p3': 'Perihel does not knowingly collect personal data from children and requires no launcher account registration. Minors should use Perihel and third-party services (Microsoft, Modrinth, CurseForge, Discord) with parental or guardian consent.',
    'priv.s9.h2': '9. Policy updates and contacts',
    'priv.s9.p1': 'When features or data practices change, this page is updated with a new date at the top. Full change history is public on GitHub.',
    'priv.s9.p2': 'For privacy or security questions, reach out via:',
    'priv.s9.l1': 'GitHub Issues: <a href="https://github.com/mikkya2123-ship-it/Perihel/issues" target="_blank" rel="noopener noreferrer">github.com/mikkya2123-ship-it/Perihel/issues</a>',
    'priv.s9.l2': 'Official Telegram channel: <a href="https://t.me/perihel_launcher" target="_blank" rel="noopener noreferrer">t.me/perihel_launcher</a>',
    'priv.s9.call.t': 'Plain note',
    'priv.s9.call.p': 'This document reflects the actual behavior of Perihel’s (formerly Helios’s) open-source code and is not formal legal advice. If you build or distribute a fork, you are responsible for your own changes and endpoints.',
    'priv.cross1.k': 'Next document',
    'priv.cross1.v': 'Terms of Use <span aria-hidden="true">→</span>',
    'priv.cross1.d': 'GPL-3.0 license, Minecraft and mod rules, and warranty disclaimer.',
    'priv.cross2.k': 'Verify yourself',
    'priv.cross2.v': 'Source code on GitHub <span aria-hidden="true">↗</span>',
    'priv.cross2.d': 'Telemetry scrubbing, DPAPI storage, and OAuth code are all open for audit.',

    // Terms page
    'terms.title': 'Terms of Use — Perihel',
    'terms.crumb': 'Terms of Use',
    'terms.h1': 'Terms of Use',
    'terms.lead': 'Straightforward rules for using Perihel (formerly Helios): what GPL-3.0 allows, how the project respects Mojang and mod authors, and what each side is responsible for.',
    'terms.meta.upd': 'Updated <strong>January 1, 2027</strong>',
    'terms.meta.lic': 'License <strong>GPL-3.0-only</strong>',
    'terms.tldr.1.h3': 'Open source GPL-3.0',
    'terms.tldr.1.p': 'Free to use, study, and fork — as long as derivative works stay open under GPL-3.0.',
    'terms.tldr.2.h3': 'Minecraft license required',
    'terms.tldr.2.p': 'Perihel does not sell, redistribute, or crack the game. Trademarks belong to Mojang and Microsoft.',
    'terms.tldr.3.h3': 'Provided “as is”',
    'terms.tldr.3.p': 'Keep backups of important worlds: the launcher ships without warranty under GPL-3.0.',
    'terms.tldr.4.h3': 'Respect for mod authors',
    'terms.tldr.4.p': 'CurseForge and Modrinth limits are respected: restricted API downloads are never bypassed.',
    'terms.j.1': 'Acceptance',
    'terms.j.2': 'License',
    'terms.j.3': 'Minecraft',
    'terms.j.4': 'Mods & APIs',
    'terms.j.5': 'Rules',
    'terms.j.6': 'Keys',
    'terms.j.7': 'Warranty',
    'terms.j.8': 'Updates',
    'terms.j.9': 'Contacts',
    'terms.s1.h2': '1. Accepting these terms',
    'terms.s1.p1': 'By downloading, installing, or running <strong>Perihel</strong> (formerly <strong>Helios</strong>), or using this site, you agree to these Terms of Use and our <a href="./privacy">Privacy Policy</a>.',
    'terms.s1.p2': 'If you disagree with any part of these terms, do not install or use the app. Users under 18 should use Perihel and third-party services with consent from a parent or legal guardian.',
    'terms.s2.h2': '2. License and project status',
    'terms.s2.p1': 'Perihel source code is licensed under <strong>GNU General Public License v3.0 (GPL-3.0-only)</strong>. Full text is available in <a href="https://github.com/mikkya2123-ship-it/Perihel/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">LICENSE on GitHub</a>.',
    'terms.s2.l1': 'You may download, inspect, modify, and redistribute Perihel free of charge under GPL-3.0.',
    'terms.s2.l2': 'Public forks and modified builds must remain open source under GPL-3.0 with attribution to <code>mikkya2123-ship-it</code>.',
    'terms.s2.l3': 'Perihel is an <strong>unofficial</strong> project (formerly named Helios; renamed to avoid confusion with <code>dscalzi/HeliosLauncher</code>) and is not affiliated with Mojang Studios, Microsoft, Modrinth, CurseForge, Overwolf, Fabric, Quilt, MinecraftForge, NeoForged, Discord, or dscalzi/HeliosLauncher.',
    'terms.s2.l4': '“Minecraft”, game assets, and related trademarks belong to <strong>Mojang Synergies AB</strong> and <strong>Microsoft Corporation</strong>.',
    'terms.s3.h2': '3. Minecraft and accounts',
    'terms.s3.p1': 'Playing Minecraft: Java Edition requires a <strong>valid license</strong> purchased from Mojang / Microsoft and compliance with the official <a href="https://www.minecraft.net/en-us/usage-guidelines" target="_blank" rel="noopener noreferrer">Minecraft Usage Guidelines</a> and EULA.',
    'terms.s3.p2': 'Perihel bundles no game files, bypasses no licensing checks, and grants no free access to online-mode servers. Local offline profiles (including UUIDs imported from Prism / Freesm) are intended for singleplayer, LAN, and private <code>online-mode=false</code> servers and do not replace owning a license.',
    'terms.s4.h2': '4. Mods, packs, and third-party APIs',
    'terms.s4.p1': 'Mods, shaders, resource packs, data packs, modpacks, and skins are downloaded directly from third-party platforms (Modrinth, CurseForge, Crafty, MineSkin, etc.) and remain the work of their respective authors.',
    'terms.s4.l1': '<strong>CurseForge:</strong> when an author disables third-party API distribution (<code>allowModDistribution: false</code>), Perihel does not bypass it — it gives you a direct manual download link to the official page.',
    'terms.s4.l2': '<strong>Shared packs (<code>.mrpack</code>, <code>.zip</code>, <code>.hpack</code>, and <code>PERIHEL1-...</code> / legacy <code>HELIOS1-...</code> codes):</strong> verify the source before installing packs from strangers. Codes and files do not guarantee safety or compatibility.',
    'terms.s4.l3': '<strong>External rules:</strong> when using Microsoft, Modrinth, CurseForge, exaroton, Pterodactyl, or Discord, you agree to follow their own terms and API limits.',
    'terms.s5.h2': '5. Acceptable use',
    'terms.s5.p1': 'When using Perihel, you agree <strong>not</strong> to:',
    'terms.s5.l1': 'Use the launcher or pack formats (<code>.hpack</code> / <code>.mrpack</code>) to distribute malware, phishing, or leaked secrets.',
    'terms.s5.l2': 'Attempt to bypass mod author distribution limits, API protections, or third-party server security.',
    'terms.s5.l3': 'Abuse public endpoints (including error reporting, Modrinth, CurseForge, and GitHub) with automated spam or harmful traffic.',
    'terms.s5.l4': 'Represent modified forks of Perihel as official releases from <code>mikkya2123-ship-it</code>.',
    'terms.s6.h2': '6. Your API keys, tokens, and servers',
    'terms.s6.p1': 'Some features use credentials you supply yourself: Azure Client ID for Microsoft sign-in, CurseForge API key, Discord Application ID, server panel tokens (exaroton / Pterodactyl), or SFTP logins.',
    'terms.s6.p2': 'You are responsible for protecting your own keys, server permissions, and complying with each provider’s rules. Never share your <code>server_secrets.bin</code> file or screenshots showing API keys.',
    'terms.s7.h2': '7. Disclaimer of warranties and liability',
    'terms.s7.call.t': 'Provided “as is” (AS IS)',
    'terms.s7.call.p': 'Under sections 15 and 16 of GPL-3.0, Perihel is provided without warranty of any kind, express or implied, including merchantability, fitness for a particular purpose, or error-free operation.',
    'terms.s7.p1': 'The author and contributors are not liable for lost worlds or files caused by mod bugs, game updates, or hardware issues, bans on third-party servers, actions of third-party mod/pack authors, or outages in external APIs (Mojang, Microsoft, Modrinth, CurseForge, GitHub, etc.).',
    'terms.s7.p2': 'Even though Perihel supports automatic world backups, keep your own separate copies of important worlds before major updates.',
    'terms.s8.h2': '8. Updates and termination',
    'terms.s8.p1': 'Perihel can check GitHub Releases for new versions and offer to install them after SHA-256 verification. Updates only run after your explicit confirmation — there are no silent background installs.',
    'terms.s8.p2': 'Features and third-party integrations may change or stop working at any time (for example, if external APIs change). You may stop using Perihel at any time by uninstalling it and removing <code>%APPDATA%\\Perihel</code> (or legacy <code>%APPDATA%\\Helios</code>).',
    'terms.s9.h2': '9. Changes and contacts',
    'terms.s9.p1': 'These terms may be updated alongside new releases. The latest version is always published here with the updated date at the top. Continuing to use Perihel after updates constitutes acceptance.',
    'terms.s9.l1': 'Report bugs or legal inquiries: <a href="https://github.com/mikkya2123-ship-it/Perihel/issues" target="_blank" rel="noopener noreferrer">github.com/mikkya2123-ship-it/Perihel/issues</a>',
    'terms.s9.l2': 'Official Telegram channel: <a href="https://t.me/perihel_launcher" target="_blank" rel="noopener noreferrer">t.me/perihel_launcher</a>',
    'terms.s9.l3': 'Releases & history: <a href="https://github.com/mikkya2123-ship-it/Perihel-Releases/releases" target="_blank" rel="noopener noreferrer">github.com/mikkya2123-ship-it/Perihel-Releases/releases</a>',
    'terms.s9.p2': 'If you have a trademark, linking, or content concern, open an issue on GitHub and we will review it promptly.',
    'terms.cross1.k': 'Related document',
    'terms.cross1.v': 'Privacy Policy <span aria-hidden="true">→</span>',
    'terms.cross1.d': 'What stays local, how crash reports are scrubbed, and which APIs are called.',
    'terms.cross2.k': 'Full license text',
    'terms.cross2.v': 'GNU GPL v3.0 <span aria-hidden="true">↗</span>',
    'terms.cross2.d': 'Official open-source license for Perihel on GitHub.',
  };

  const ruCache = new Map();
  const ruHtmlCache = new Map();
  let ruTitle = document.title;

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ru') return saved;
    } catch { /* ignore */ }
    return 'ru';
  }

  let currentLang = detectInitialLang();

  function applyLang(lang, save = false) {
    currentLang = lang === 'en' ? 'en' : 'ru';
    window.heliosSiteLang = currentLang;
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!ruCache.has(el)) ruCache.set(el, el.textContent);
      if (currentLang === 'en' && EN_TEXT[key] !== undefined) {
        el.textContent = EN_TEXT[key];
      } else {
        el.textContent = ruCache.get(el);
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (!ruHtmlCache.has(el)) ruHtmlCache.set(el, el.innerHTML);
      if (currentLang === 'en' && EN_TEXT[key] !== undefined) {
        el.innerHTML = EN_TEXT[key];
      } else {
        el.innerHTML = ruHtmlCache.get(el);
      }
    });

    const titleKey = document.body?.dataset?.titleKey;
    if (titleKey) {
      document.title = currentLang === 'en' && EN_TEXT[titleKey] ? EN_TEXT[titleKey] : ruTitle;
    }

    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      const on = btn.dataset.setLang === currentLang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    if (save) {
      try { localStorage.setItem(STORAGE_KEY, currentLang); } catch { /* ignore */ }
    }
    document.dispatchEvent(new CustomEvent('helios:lang-change', { detail: { lang: currentLang } }));
  }

  document.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-set-lang]');
    if (!btn) return;
    const next = btn.dataset.setLang;
    if (next && next !== currentLang) applyLang(next, true);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      ruTitle = document.title;
      applyLang(currentLang, false);
    }, { once: true });
  } else {
    applyLang(currentLang, false);
  }
})();
