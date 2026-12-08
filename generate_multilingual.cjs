const fs = require('fs');
const path = require('path');
const { SUPPORTED_LANGS, runAllUpdates } = require('./scripts/update_seo_i18n.cjs');
const { updateSitemapFile } = require('./scripts/sitemap_generator.cjs');

// Run SEO and clean i18n update on all source files first
runAllUpdates();

const languages = SUPPORTED_LANGS.map(l => ({
  code: l.code,
  name: l.label,
  gtCode: l.code === 'en-GB' || l.code === 'en' ? 'en' : l.code,
  isDefault: l.isDefault || false
}));

const baseUrl = 'https://timetablecreator.online';

// Helper to remove obsolete directories (ru, ar, zh, en)
const obsoleteLangs = ['ru', 'ar', 'zh', 'en'];
function cleanObsoleteDirs(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (obsoleteLangs.includes(entry.name)) {
        fs.rmSync(fullPath, { recursive: true, force: true });
        console.log(`Cleaned obsolete directory: ${fullPath}`);
      } else {
        cleanObsoleteDirs(fullPath);
      }
    }
  }
}

cleanObsoleteDirs('public');

// Collect all base pages to generate language variants for
function getBlogFiles(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      const isLangFolder = languages.some(l => l.code === file);
      if (!isLangFolder) {
        results = results.concat(getBlogFiles(fullPath));
      }
    } else if (file === 'index.html') {
      results.push(fullPath);
    }
  });
  return results;
}

const blogFiles = getBlogFiles('public/blog');

const pagesToVersion = [
  {
    sourceFile: 'index.html',
    destDir: 'public',
    canonicalBase: 'https://timetablecreator.online/'
  },
  {
    sourceFile: 'public/timetable-generator-online-for-students/index.html',
    destDir: 'public/timetable-generator-online-for-students',
    canonicalBase: 'https://timetablecreator.online/timetable-generator-online-for-students/'
  },
  {
    sourceFile: 'public/study-timetable-creator/index.html',
    destDir: 'public/study-timetable-creator',
    canonicalBase: 'https://timetablecreator.online/study-timetable-creator/'
  },
  {
    sourceFile: 'public/workout-timetable-creator/index.html',
    destDir: 'public/workout-timetable-creator',
    canonicalBase: 'https://timetablecreator.online/workout-timetable-creator/'
  },
  {
    sourceFile: 'public/how-to-use/index.html',
    destDir: 'public/how-to-use',
    canonicalBase: 'https://timetablecreator.online/how-to-use/'
  },
  {
    sourceFile: 'public/faqs/index.html',
    destDir: 'public/faqs',
    canonicalBase: 'https://timetablecreator.online/faqs/'
  },
  {
    sourceFile: 'public/html-sitemap/index.html',
    destDir: 'public/html-sitemap',
    canonicalBase: 'https://timetablecreator.online/html-sitemap/'
  }
];

for (const bFile of blogFiles) {
  const dir = path.dirname(bFile);
  let rel = path.relative('public', bFile).replace(/index\.html$/, '').replace(/\\/g, '/');
  if (!rel.startsWith('/')) rel = '/' + rel;
  if (!rel.endsWith('/')) rel = rel + '/';
  pagesToVersion.push({
    sourceFile: bFile,
    destDir: dir,
    canonicalBase: baseUrl + rel
  });
}

console.log(`\nGenerating language versions for ${pagesToVersion.length} base pages across 10 languages...`);

let generatedCount = 0;

// Indexed multilingual page overrides (exceptions to site-wide noindex)
const INDEXED_LANG_CONFIG = {
  'https://timetablecreator.online/::ja': {
    title: '無料オンライン時間割メーカー＆AIスケジュール作成ツール | Timetable Creator',
    description: '無料のオンライン時間割メーカー・AIスケジュール作成ツールで、週間予定表や授業時間割を数秒で作成。PDF・PNG形式で無料ダウンロード可能。',
    ogTitle: '無料オンライン時間割メーカー＆AIスケジュール作成ツール',
    ogDescription: '無料のオンライン時間割メーカー・AIスケジュール作成ツールで、週間予定表や授業時間割を数秒で作成。PDF・PNG形式で無料ダウンロード可能。',
    ogLocale: 'ja_JP',
    hreflangs: [
      { hreflang: 'en', href: 'https://timetablecreator.online/' },
      { hreflang: 'ja', href: 'https://timetablecreator.online/ja' },
      { hreflang: 'x-default', href: 'https://timetablecreator.online/' }
    ]
  },
  'https://timetablecreator.online/study-timetable-creator/::es': {
    title: 'Creador de Horarios de Estudio Gratis - Generador Automático de Horarios de Estudio',
    description: 'Creador de horarios de estudio gratis y generador automático de rutinas diarias. Diseña tu horario de estudio personalizado e imprímelo en PDF o descárgalo en CSV.',
    keywords: 'creador de horarios de estudio gratis, generador automático de horarios de estudio, creador de horarios de estudio, planificador de estudio semanal, horario de estudio diario',
    ogTitle: 'Creador de Horarios de Estudio Gratis - Generador Automático de Horarios',
    ogDescription: 'Genera rutinas diarias de estudio equilibradas con nuestro creador de horarios de estudio gratis y generador automático. Bloques espaciados, metas y PDF.',
    ogLocale: 'es_ES',
    hreflangs: [
      { hreflang: 'en', href: 'https://timetablecreator.online/study-timetable-creator/' },
      { hreflang: 'es', href: 'https://timetablecreator.online/study-timetable-creator/es' },
      { hreflang: 'x-default', href: 'https://timetablecreator.online/study-timetable-creator/' }
    ]
  }
};

for (const page of pagesToVersion) {
  if (!fs.existsSync(page.sourceFile)) continue;
  const sourceHtml = fs.readFileSync(page.sourceFile, 'utf8');

  for (const lang of languages) {
    const cleanBase = page.canonicalBase.replace(/\/$/, '');
    const pageLangUrl = `${cleanBase}/${lang.code}`;
    const targetDir = path.join(page.destDir, lang.code);
    fs.mkdirSync(targetDir, { recursive: true });

    let langHtml = sourceHtml;
    const indexedCfg = INDEXED_LANG_CONFIG[`${page.canonicalBase}::${lang.code}`] || null;

    // Set html lang attribute
    langHtml = langHtml.replace(/<html(\s+[^>]*)?>/i, (match) => {
      let m = match.replace(/\blang="[^"]*"/, `lang="${lang.code}"`);
      if (!m.includes('lang=')) m = m.replace('<html', `<html lang="${lang.code}"`);
      return m;
    });

    // Set canonical to this specific clean language URL
    const langCanonicalTag = `<link rel="canonical" href="${pageLangUrl}" />`;
    langHtml = langHtml.replace(/<link rel="canonical"[^>]*>/, langCanonicalTag);

    // Strip any alternate hreflang links first
    langHtml = langHtml.replace(/\s*<link\s+rel=["']alternate["'][^>]*hreflang=["'][^"']*["'][^>]*>\s*/gi, '\n    ');

    if (indexedCfg) {
      // Indexed language page: inject index, follow + reciprocal hreflang tags + localized metadata
      const hreflangTags = indexedCfg.hreflangs
        .map(h => `<link rel="alternate" hreflang="${h.hreflang}" href="${h.href}" />`)
        .join('\n    ');
      const indexRobotsTag = '<meta name="robots" content="index, follow" />';
      if (/<meta\s+name=["']robots["'][^>]*>/i.test(langHtml)) {
        langHtml = langHtml.replace(/<meta\s+name=["']robots["'][^>]*>/i, indexRobotsTag);
        langHtml = langHtml.replace(/<link\s+rel=["']canonical["'][^>]*>/i, (m) => `${m}\n    ${hreflangTags}`);
      } else if (/<link\s+rel=["']canonical["'][^>]*>/i.test(langHtml)) {
        langHtml = langHtml.replace(/<link\s+rel=["']canonical["'][^>]*>/i, (m) => `${m}\n    ${hreflangTags}\n    ${indexRobotsTag}`);
      } else if (langHtml.includes('</head>')) {
        langHtml = langHtml.replace('</head>', `    ${hreflangTags}\n    ${indexRobotsTag}\n  </head>`);
      }

      if (indexedCfg.title) {
        langHtml = langHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${indexedCfg.title}</title>`);
      }
      if (indexedCfg.description) {
        langHtml = langHtml.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${indexedCfg.description}" />`);
      }
      if (indexedCfg.keywords) {
        langHtml = langHtml.replace(/<meta\s+name=["']keywords["'][^>]*>/i, `<meta name="keywords" content="${indexedCfg.keywords}" />`);
      }
      if (indexedCfg.ogTitle) {
        langHtml = langHtml.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${indexedCfg.ogTitle}" />`);
        langHtml = langHtml.replace(/<meta\s+(?:name|property)=["']twitter:title["'][^>]*>/i, (m) =>
          m.includes('property=')
            ? `<meta property="twitter:title" content="${indexedCfg.ogTitle}" />`
            : `<meta name="twitter:title" content="${indexedCfg.ogTitle}" />`
        );
      }
      if (indexedCfg.ogDescription) {
        langHtml = langHtml.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${indexedCfg.ogDescription}" />`);
        langHtml = langHtml.replace(/<meta\s+(?:name|property)=["']twitter:description["'][^>]*>/i, (m) =>
          m.includes('property=')
            ? `<meta property="twitter:description" content="${indexedCfg.ogDescription}" />`
            : `<meta name="twitter:description" content="${indexedCfg.ogDescription}" />`
        );
      }
      if (/<meta\s+property=["']og:url["'][^>]*>/i.test(langHtml)) {
        langHtml = langHtml.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${pageLangUrl}" />`);
      } else if (/<meta\s+property=["']og:type["'][^>]*>/i.test(langHtml)) {
        langHtml = langHtml.replace(/<meta\s+property=["']og:type["'][^>]*>/i, (m) => `${m}\n    <meta property="og:url" content="${pageLangUrl}" />`);
      }
      if (indexedCfg.ogLocale && !/<meta\s+property=["']og:locale["'][^>]*>/i.test(langHtml)) {
        langHtml = langHtml.replace(/<meta\s+property=["']og:type["'][^>]*>/i, (m) => `${m}\n    <meta property="og:locale" content="${indexedCfg.ogLocale}" />`);
      }
      if (page.canonicalBase === 'https://timetablecreator.online/study-timetable-creator/') {
        langHtml = langHtml.replace(/"url":\s*"https:\/\/timetablecreator\.online\/study-timetable-creator\/"/g, `"url": "${pageLangUrl}"`);
      }
    } else {
      // Ensure non-default language pages are explicitly marked noindex, follow
      const noindexMetaTag = '<meta name="robots" content="noindex, follow" />';
      if (/<meta\s+name=["']robots["'][^>]*>/i.test(langHtml)) {
        langHtml = langHtml.replace(/<meta\s+name=["']robots["'][^>]*>/i, noindexMetaTag);
      } else if (/<link\s+rel=["']canonical["'][^>]*>/i.test(langHtml)) {
        langHtml = langHtml.replace(/<link\s+rel=["']canonical["'][^>]*>/i, (m) => `${m}\n    ${noindexMetaTag}`);
      } else if (langHtml.includes('</head>')) {
        langHtml = langHtml.replace('</head>', `    ${noindexMetaTag}\n  </head>`);
      }
    }

    // Inject clean auto-translate script in head (NO #googtrans hash!)
    const autoTranslateScript = `
    <!-- Multi-language Auto-Translate for ${lang.name} (${lang.code}) -->
    <script>
      (function() {
        // Clean any hash that might exist or get appended
        function cleanGoogtransHash() {
          if (window.location.hash && window.location.hash.indexOf('googtrans') !== -1) {
            try {
              history.replaceState(null, '', window.location.pathname + window.location.search);
            } catch(e) {}
          }
        }
        cleanGoogtransHash();
        window.addEventListener('hashchange', cleanGoogtransHash);
        var _hTimer = setInterval(cleanGoogtransHash, 400);
        setTimeout(function() { clearInterval(_hTimer); }, 8000);

        var langCode = "${lang.code}";
        var gtCode = "${lang.gtCode}";
        if (langCode && langCode !== 'en-GB') {
          document.cookie = "googtrans=/en/" + gtCode + "; path=/; SameSite=None; Secure";
          var domain = window.location.hostname;
          if (domain) {
            document.cookie = "googtrans=/en/" + gtCode + "; path=/; domain=" + domain + "; SameSite=None; Secure";
            var parts = domain.split('.');
            if (parts.length >= 2) {
              document.cookie = "googtrans=/en/" + gtCode + "; path=/; domain=." + parts.slice(-2).join('.') + "; SameSite=None; Secure";
            }
          }
        } else {
          document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        }
      })();
    </script>
`;
    // Insert after canonical or right before </head>
    if (langHtml.includes('</head>')) {
      langHtml = langHtml.replace('</head>', autoTranslateScript + '  </head>');
    }

    const targetFile = path.join(targetDir, 'index.html');
    fs.writeFileSync(targetFile, langHtml, 'utf8');
    generatedCount++;
  }
}

console.log(`Successfully generated ${generatedCount} clean multilingual pages!`);

// Generate complete updated multilingual sitemap.xml
updateSitemapFile('public/sitemap.xml');
console.log('Successfully updated multilingual public/sitemap.xml');
