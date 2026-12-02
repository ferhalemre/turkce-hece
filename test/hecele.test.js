import test from 'node:test';
import assert from 'node:assert/strict';
import { hecele, heceSayisi, heceleMetin, dizeHeceSayisi } from '../index.js';

const ornekler = {
  kitap: 'ki-tap', araba: 'a-ra-ba', saat: 'sa-at', sözlük: 'söz-lük',
  türkçe: 'türk-çe', elektrik: 'e-lekt-rik', program: 'prog-ram', sürpriz: 'sürp-riz', kontrol: 'kont-rol',
  tren: 'tren', spor: 'spor', İstanbul: 'İs-tan-bul', ağaç: 'a-ğaç',
  şiir: 'şi-ir', kâğıt: 'kâ-ğıt', öğretmen: 'öğ-ret-men',
  ilkokul: 'il-ko-kul', çekoslovakya: 'çe-kos-lo-vak-ya', a: 'a', o: 'o',
  IŞIK: 'I-ŞIK', sanat: 'sa-nat', altmış: 'alt-mış', korkmak: 'kork-mak',
};

test('sözcükleri heceler', () => {
  for (const [sozcuk, beklenen] of Object.entries(ornekler)) {
    assert.equal(hecele(sozcuk).join('-'), beklenen, sozcuk);
  }
});

test('sınır durumları', () => {
  assert.deepEqual(hecele(''), []);
  assert.deepEqual(hecele('brr'), ['brr']);
  assert.throws(() => hecele(null), TypeError);
  assert.equal(hecele('kâğıt'.normalize('NFD')).join('-'), 'kâ-ğıt');
});

test('hece sayısı', () => {
  assert.equal(heceSayisi('merhaba'), 3);
  assert.equal(heceSayisi('tren'), 1);
});

test('metni heceler, noktalamayı korur', () => {
  assert.equal(heceleMetin('Merhaba, dünya!'), 'Mer-ha-ba, dün-ya!');
  assert.equal(heceleMetin('güzel kitap', '·'), 'gü·zel ki·tap');
});

test('dize hece sayısı (11\'li hece ölçüsü)', () => {
  assert.equal(dizeHeceSayisi('Ben giderim adım kalır, dostlar beni hatırlasın'), 16);
  assert.equal(dizeHeceSayisi('Uzun ince bir yoldayım'), 8);
  assert.equal(dizeHeceSayisi(''), 0);
});
