// turkce-hece — Türkçe sözcükleri hecelerine ayırır. Bağımlılığı yoktur.

const UNLULER = new Set('aeıioöuüâîûAEIİOÖUÜÂÎÛ');
const HARF = /\p{L}/u;
const SOZCUK = /[\p{L}\p{M}]+/gu;

const unluMu = (harf) => UNLULER.has(harf);

/**
 * Tek bir sözcüğü hecelerine ayırır.
 * Kural: bir ünlüden önceki son ünsüz o ünlünün hecesine geçer,
 * aradaki diğer ünsüzler önceki hecede kalır. Sözcük başındaki
 * ünsüz kümesi (tren, spor) ilk hecede kalır.
 * @param {string} sozcuk
 * @returns {string[]}
 */
export function hecele(sozcuk) {
  if (typeof sozcuk !== 'string') throw new TypeError('sozcuk bir metin olmalı');
  const harfler = Array.from(sozcuk.normalize('NFC'));
  if (harfler.length === 0) return [];

  const sinirlar = [];
  let oncekiUnlu = -1;
  for (let i = 0; i < harfler.length; i++) {
    if (!unluMu(harfler[i])) continue;
    if (oncekiUnlu !== -1) {
      const unsuzVar = i - 1 > oncekiUnlu && HARF.test(harfler[i - 1]);
      sinirlar.push(unsuzVar ? i - 1 : i);
    }
    oncekiUnlu = i;
  }

  const heceler = [];
  let bas = 0;
  for (const s of sinirlar) {
    heceler.push(harfler.slice(bas, s).join(''));
    bas = s;
  }
  heceler.push(harfler.slice(bas).join(''));
  return heceler;
}

/**
 * Sözcükteki hece sayısı (ünlü sayısına eşittir; ünlüsüz sözcük 1 sayılır).
 * @param {string} sozcuk
 * @returns {number}
 */
export function heceSayisi(sozcuk) {
  return hecele(sozcuk).length;
}

/**
 * Bir metindeki bütün sözcükleri heceler; noktalama ve boşluklar korunur.
 * @param {string} metin
 * @param {string} [ayrac='-']
 * @returns {string}
 */
export function heceleMetin(metin, ayrac = '-') {
  if (typeof metin !== 'string') throw new TypeError('metin bir metin olmalı');
  return metin.normalize('NFC').replace(SOZCUK, (s) => hecele(s).join(ayrac));
}

/**
 * Bir dizenin (ör. şiir dizesi) toplam hece sayısı — hece ölçüsü için.
 * @param {string} dize
 * @returns {number}
 */
export function dizeHeceSayisi(dize) {
  if (typeof dize !== 'string') throw new TypeError('dize bir metin olmalı');
  const sozcukler = dize.normalize('NFC').match(SOZCUK) ?? [];
  return sozcukler.reduce((t, s) => t + heceSayisi(s), 0);
}

export default hecele;
