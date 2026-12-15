# Dom 27

Interaktívna prehliadka jednopodlažného domu s pôdorysom 27,00 × 10,45 m. Interiér, zariadenie a záhrada sú vizualizácie vytvorené v Blenderi.

Kliknutím na náhľad si otvoríte celý záber v rozlíšení 3 840 × 2 560 px.

| Deň | Večer |
| --- | --- |
| [![Obývacia izba cez deň](previews/day-living.webp)](photos/day-living.webp) | [![Obývacia izba večer](previews/dusk-living.webp)](photos/dusk-living.webp) |
| [![Jedáleň s kuchyňou cez deň](previews/day-dining.webp)](photos/day-dining.webp) | [![Jedáleň s kuchyňou večer](previews/dusk-dining.webp)](photos/dusk-dining.webp) |
| [![Terasa cez deň](previews/day-terrace.webp)](photos/day-terrace.webp) | [![Terasa večer](previews/dusk-terrace.webp)](photos/dusk-terrace.webp) |
| [![Dom z výšky cez deň](previews/day-aerial.webp)](photos/day-aerial.webp) | [![Dom z výšky večer](previews/dusk-aerial.webp)](photos/dusk-aerial.webp) |

## Prehliadka

- **360° prehliadka** prepája 18 miest v dome a okolo neho. Pohľad otočíte ťahaním. Šípky priamo v priestore vás prenesú k susednému stanovišťu.
- **Voľný pohyb v 3D** umožňuje chodiť po dome pomocou klávesov W A S D alebo šípok. Na mobile použite ľavý kruhový ovládač a druhým prstom sa rozhliadajte. V nadhľade sa dá skryť strecha.
- **Galéria** obsahuje 14 pohľadov v dvoch svetelných podmienkach. Medzi zábermi sa pohybujte šípkami alebo potiahnutím. Ikona rozdeleného obrázka vedľa mesiaca umožňuje porovnať deň a večer na jednom zábere potiahnutím deliacej čiary.
- **Deň a večer** sa prepínajú ikonami slnka a mesiaca. Pri zmene svetla zostane pohľad zachovaný.
- **Pôdorys** umožňuje skok do vybranej miestnosti. Adresa stránky obsahuje vybraný režim, stanovište a osvetlenie, takže môžete poslať odkaz na konkrétny pohľad.

Ak sa v panoráme otočíte ku konkrétnemu detailu, po prepnutí do 3D sa naň budete pozerať z rovnakého miesta. Ak ste sa už v 3D prešli ďalej, návrat do panorámy otvorí pripravený záber aktuálnej miestnosti. Výber tej istej miestnosti na pôdoryse vás vráti na jej stanovište.

## Priame odkazy

Za adresu zverejneného webu môžete doplniť napríklad

- `#pano/living/day` pre dennú panorámu obývačky
- `#pano/terrace/dusk` pre večerný výhľad z terasy
- `#walk/kitchen/day` pre voľný pohyb z kuchyne
- `#gallery/dining/day/compare` pre porovnanie svetla v jedálni

## Ovládanie na počítači

| Kláves | Funkcia |
| --- | --- |
| M | Pôdorys |
| L | Zmena svetla |
| H | Skrytie alebo zobrazenie rozhrania |
| P | 360° prehliadka |
| 3 | Voľný pohyb |
| G | Galéria a návrat do panorámy |
| C | Porovnanie denného a večerného svetla v galérii |
| F, Esc | Zachytenie a uvoľnenie myši pri chôdzi v podporovanom prehliadači |
| +, − | Priblíženie a oddialenie |

Voľná chôdza potrebuje WebGL 2. Prepínač 4K načíta päť detailných povrchov dreva, ľanu a betónu. Na zariadeniach s menšou pamäťou sa odporúča základné rozlíšenie.

## Spustenie

Ide o statický web. Všetky obrázky, písma, knižnice a 3D model sú v tomto priečinku. Stačí ho zverejniť na statickom hostingu s koreňovým súborom `index.html`. Na lokálnu kontrolu môžete z koreňa projektu spustiť `python3 -m http.server 8000 --bind 127.0.0.1` a otvoriť [lokálny náhľad](http://127.0.0.1:8000).

Pri kontrole cez Netlify môžete použiť [náhľad vetvy](https://docs.netlify.com/deploy/deploy-types/branch-deploys/) s názvom `studio-preview`. Produkčná vetva zostáva `main`. Publikovaný priečinok je `.` a príkaz na zostavenie ostáva prázdny.

Zoznam použitých modelov, materiálov a licencií nájdete v súbore [zdroje.txt](zdroje.txt).
