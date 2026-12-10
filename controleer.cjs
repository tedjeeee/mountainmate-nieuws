// Controleert artikelen.json voordat het wordt vastgelegd: node controleer.cjs
// Zelfde regels als de app (src/lib/redactie.js): een artikel dat hier niet door komt, toont de app niet.
const fs = require('fs');
const pad = require('path');
const json = JSON.parse(fs.readFileSync(pad.join(__dirname, 'artikelen.json'), 'utf8'));
const fotos = JSON.parse(fs.readFileSync(pad.join(__dirname, 'fotosleutels.json'), 'utf8')).sleutels;
const CATEGORIEEN = ['alpinisme', 'expedities', 'klimmen', 'skitour', 'trail', 'gear', 'veiligheid'];
const fouten = [];
const ids = new Set(); const urls = new Set();
if (!json || !Array.isArray(json.artikelen)) { console.error('artikelen.json heeft geen lijst "artikelen"'); process.exit(1); }
if (json.artikelen.length > 80) fouten.push(`te veel artikelen (${json.artikelen.length}): houd er hooguit 80 en haal de oudste weg`);
json.artikelen.forEach((a, i) => {
  const wie = a && a.id ? a.id : 'artikel ' + (i + 1);
  const fout = (m) => fouten.push(wie + ': ' + m);
  if (!a || typeof a !== 'object') return fout('geen object');
  if (!/^[a-z0-9-]{6,80}$/.test(a.id || '')) fout('id moet kleine letters, cijfers en streepjes zijn (6 tot 80 tekens)');
  if (ids.has(a.id)) fout('id komt twee keer voor'); ids.add(a.id);
  if (a.datum !== null && !/^\d{4}-\d{2}-\d{2}$/.test(a.datum || '')) fout('datum moet JJJJ-MM-DD zijn (de datum van de bron)');
  if (a.datum && a.datum > new Date(Date.now() + 86400000).toISOString().slice(0, 10)) fout('datum ligt in de toekomst');
  // geplaatst: het moment waarop het artikel in dit bestand kwam (UTC). De app sorteert hierop.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(a.geplaatst || '')) fout('geplaatst ontbreekt of is geen tijdstip als 2026-12-10T12:07:00Z');
  else if (Date.parse(a.geplaatst) > Date.now() + 600000) fout('geplaatst ligt in de toekomst');
  if (!CATEGORIEEN.includes(a.categorie)) fout('categorie moet een van: ' + CATEGORIEEN.join(', '));
  if (!a.foto || !(a.foto in fotos) && !/^[a-z]{1,2}:/.test(a.foto)) fout('foto moet een sleutel uit fotosleutels.json zijn');
  if (!a.bron || !a.bron.naam || !/^https:\/\/[^\s"'<>]+$/.test(a.bron.url || '')) fout('bron moet een naam en een https-adres hebben');
  else { if (urls.has(a.bron.url)) fout('deze bron is al gebruikt voor een ander artikel'); urls.add(a.bron.url); }
  for (const taal of ['nl', 'en', 'de']) {
    const v = a[taal];
    if (!v) { fout('taal ' + taal + ' ontbreekt'); continue; }
    if (!v.titel || v.titel.length > 140) fout(taal + ': titel ontbreekt of is langer dan 140 tekens');
    if (!v.intro || v.intro.length > 400) fout(taal + ': intro ontbreekt of is langer dan 400 tekens');
    if (!Array.isArray(v.tekst) || v.tekst.length < 2 || v.tekst.length > 6) fout(taal + ': tekst moet 2 tot 6 alinea\'s zijn');
    else for (const p of v.tekst) if (typeof p !== 'string' || p.length < 80 || p.length > 900) fout(taal + ': een alinea moet 80 tot 900 tekens zijn');
    if (/[<>]/.test(JSON.stringify(v))) fout(taal + ': geen < of > in de tekst');
    if (/—/.test(JSON.stringify(v))) fout(taal + ': geen lange streepjes (—); gebruik een komma of dubbele punt');
  }
});
if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
console.log(json.artikelen.length + ' artikelen in orde');
