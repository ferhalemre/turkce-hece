# turkce-hece

Türkçe sözcükleri hecelerine ayıran, hece sayan küçük bir JavaScript kütüphanesi. Bağımlılığı yoktur; Node.js 18+ ve tarayıcıda çalışır.

*Zero-dependency Turkish syllabifier and syllable counter for JavaScript.*

## Kurulum

```bash
npm install github:ferhalemre/turkce-hece
```

## Kullanım

```js
import { hecele, heceSayisi, heceleMetin, dizeHeceSayisi } from 'turkce-hece';

hecele('sözlük');            // ['söz', 'lük']
hecele('elektrik');          // ['e', 'lekt', 'rik']
hecele('İstanbul');          // ['İs', 'tan', 'bul']

heceSayisi('merhaba');       // 3

heceleMetin('Merhaba, dünya!');      // 'Mer-ha-ba, dün-ya!'
heceleMetin('güzel kitap', '·');     // 'gü·zel ki·tap'

dizeHeceSayisi('Uzun ince bir yoldayım');   // 8 (hece ölçüsü)
```

## Nasıl çalışır?

Türkçede her hecede tek ünlü bulunur. Bir ünlüden önceki son ünsüz o ünlünün hecesine geçer, aradaki diğer ünsüzler önceki hecede kalır (`kont-rol`, `prog-ram`, `türk-çe`, `sa-at`). Sözcük başındaki ünsüz kümesi ilk hecede kalır (`tren`, `spor`). Büyük/küçük harf ve düzeltme işaretli ünlüler (`â î û`) korunur.

Ayırma yazım kuralına göre yapılır; birleşik sözcüklerde de sese göre böler (`il-ko-kul`).

## API

- `hecele(sozcuk)` → `string[]`
- `heceSayisi(sozcuk)` → `number`
- `heceleMetin(metin, ayrac = '-')` → `string` — noktalama ve boşluklar korunur
- `dizeHeceSayisi(dize)` → `number` — dizedeki toplam hece

## Test

```bash
npm test
```

## Lisans

MIT

---

[2W Sözlük](https://2w.com.tr) katkısıyla.
