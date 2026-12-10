# Schrijfwijzer voor het nieuws van MountainMate

Dit bestand is de opdracht voor wie (of wat) de artikelen schrijft. De app toont alleen artikelen die aan deze regels voldoen; `node controleer.cjs` loopt ze na.

## Wat we schrijven
- Nieuws dat een bergsporter iets oplevert: alpinisme en expedities, klimmen, skitoeren, trailrunning, materiaal en veiligheid. De Alpen eerst, de rest van de wereld als het groot of leerzaam is.
- Twee tot vier nieuwe artikelen per dag, verdeeld over de categorieën. Liever twee goede dan vier dunne.
- Geen reclame, geen prijsvragen, geen roddel. Over ongelukken schrijven we alleen de feiten en wat ervan te leren is, zonder sensatie en zonder namen van slachtoffers die de bron niet noemt.

## Hoe we schrijven
- Elk artikel is gebaseerd op één bron die je zelf hebt gelezen. Alle feiten (namen, data, hoogtes, graden, aantallen) komen uit die bron. Niets erbij verzinnen; bij twijfel weglaten.
- In eigen woorden. Geen zinnen overnemen en geen citaten van meer dan een paar woorden. Een artikel is een korte, zelfstandige samenvatting, geen vertaling van het origineel.
- Drie talen, alle drie verplicht: Nederlands (`nl`), Engels (`en`) en Duits (`de`), met dezelfde inhoud. In het Duits spreek je de lezer aan met "du".
- Helder en rustig: korte zinnen, geen uitroeptekens, geen lange streepjes. Getallen zoals de lezer ze gewend is (nl/de: 6.050 meter, en: 6,050 metres).
- Opbouw: een titel (hooguit 140 tekens), een intro van één of twee zinnen met het nieuws zelf (hooguit 400 tekens) en twee of drie alinea's met de details en de achtergrond (elk 80 tot 900 tekens).

## Vorm van een artikel
```json
{
  "id": "korte-naam-met-streepjes-2026",
  "datum": "2026-12-05",
  "geplaatst": "2026-12-05T09:30:00Z",
  "categorie": "expedities",
  "foto": "x:ebc3",
  "bron": { "naam": "Naam van de bron", "url": "https://..." },
  "nl": { "titel": "...", "intro": "...", "tekst": ["alinea 1", "alinea 2"] },
  "en": { "titel": "...", "intro": "...", "tekst": ["...", "..."] },
  "de": { "titel": "...", "intro": "...", "tekst": ["...", "..."] }
}
```
- `datum`: de datum waarop de bron het nieuws bracht.
- `geplaatst`: het moment waarop je het artikel in dit bestand zet, in UTC, als `2026-12-10T12:07:00Z`. De app sorteert hierop en toont dit als de datum van het artikel; `datum` staat erbij als "nieuws van …". Zo staat een vandaag geschreven artikel bovenaan, ook als het nieuws zelf een paar dagen oud is.
- `categorie`: alpinisme, expedities, klimmen, skitour, trail, gear of veiligheid.
- `foto`: precies één sleutel uit `fotosleutels.json` waarvan de beschrijving bij het onderwerp past. Past er geen enkele echt, kies dan de foto van het juiste gebergte of de juiste activiteit; nooit een foto die iets anders laat zien dan waar het artikel over gaat.
- `bron.url`: het adres van het artikel zelf, niet van de voorpagina. Elke bron-url komt maar één keer voor.

## Het bestand
- Nieuwe artikelen komen bovenaan in `artikelen.json`. Het bestand houdt hooguit 80 artikelen; de oudste gaan eraf.
- Zet `bijgewerkt` op de datum van vandaag.
- Draai `node controleer.cjs` voordat je vastlegt. Pas als dat "in orde" zegt, leg je vast op `main`.
