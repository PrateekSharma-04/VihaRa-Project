# Images still needed

Every item below still shows the placeholder (name on a green tile). To add a picture:

1. Convert it to WebP (quality about 78) and put it in `client/src/assets/Images/`.
2. Import it at the top of the data file and replace `null` with the import.
3. Add real alt text if the default (the name) is not enough.

Target: each file under 200 KB.

## District hero images

Data file: `client/src/data/districts.js`, field `heroImage` on the district.

| Item | File name to use | Where to register | Suggested size |
|---|---|---|---|
| Bilaspur district hero | `bilaspur-hero.webp` | `districts.js` > district `bilaspur` > `heroImage` | 1920 x 1080 px |
| Hamirpur district hero | `hamirpur-hero.webp` | `districts.js` > district `hamirpur` > `heroImage` | 1920 x 1080 px |
| Mandi district hero | `mandi-hero.webp` | `districts.js` > district `mandi` > `heroImage` | 1920 x 1080 px |
| Sirmaur district hero | `sirmaur-hero.webp` | `districts.js` > district `sirmaur` > `heroImage` | 1920 x 1080 px |
| Solan district hero | `solan-hero.webp` | `districts.js` > district `solan` > `heroImage` | 1920 x 1080 px |
| Una district hero | `una-hero.webp` | `districts.js` > district `una` > `heroImage` | 1920 x 1080 px |

## Place images

Data file: `client/src/data/districts.js`, field `image` on each entry of the district's `places` list.

| Item | File name to use | Where to register | Suggested size |
|---|---|---|---|
| Gobind Sagar (Bilaspur) | `gobind-sagar.webp` | `districts.js` > district `bilaspur` > places > `gobind-sagar` > `image` | 900 x 600 px |
| Naina Devi (Bilaspur) | `naina-devi.webp` | `districts.js` > district `bilaspur` > places > `naina-devi` > `image` | 900 x 600 px |
| Khajjiar (Chamba) | `khajjiar.webp` | `districts.js` > district `chamba` > places > `khajjiar` > `image` | 900 x 600 px |
| Manimahesh (Chamba) | `manimahesh.webp` | `districts.js` > district `chamba` > places > `manimahesh` > `image` | 900 x 600 px |
| Sujanpur Tira (Hamirpur) | `sujanpur-tira.webp` | `districts.js` > district `hamirpur` > places > `sujanpur-tira` > `image` | 900 x 600 px |
| Nadaun (Hamirpur) | `nadaun.webp` | `districts.js` > district `hamirpur` > places > `nadaun` > `image` | 900 x 600 px |
| McLeod Ganj (Kangra) | `mcleod-ganj.webp` | `districts.js` > district `kangra` > places > `mcleod-ganj` > `image` | 900 x 600 px |
| Pong Dam wetland (Kangra) | `pong-dam.webp` | `districts.js` > district `kangra` > places > `pong-dam` > `image` | 900 x 600 px |
| Palampur (Kangra) | `palampur.webp` | `districts.js` > district `kangra` > places > `palampur` > `image` | 900 x 600 px |
| Chitkul (Kinnaur) | `chitkul.webp` | `districts.js` > district `kinnaur` > places > `chitkul` > `image` | 900 x 600 px |
| Key Monastery (Lahaul Spiti) | `key-monastery.webp` | `districts.js` > district `lahaul-spiti` > places > `key-monastery` > `image` | 900 x 600 px |
| Tabo (Lahaul Spiti) | `tabo.webp` | `districts.js` > district `lahaul-spiti` > places > `tabo` > `image` | 900 x 600 px |
| Janjehli (Mandi) | `janjehli.webp` | `districts.js` > district `mandi` > places > `janjehli` > `image` | 900 x 600 px |
| Rewalsar (Mandi) | `rewalsar.webp` | `districts.js` > district `mandi` > places > `rewalsar` > `image` | 900 x 600 px |
| Mashobra (Shimla) | `mashobra.webp` | `districts.js` > district `shimla` > places > `mashobra` > `image` | 900 x 600 px |
| Renuka Lake (Sirmaur) | `renuka-lake.webp` | `districts.js` > district `sirmaur` > places > `renuka-lake` > `image` | 900 x 600 px |
| Nahan (Sirmaur) | `nahan.webp` | `districts.js` > district `sirmaur` > places > `nahan` > `image` | 900 x 600 px |
| Kasauli (Solan) | `kasauli.webp` | `districts.js` > district `solan` > places > `kasauli` > `image` | 900 x 600 px |
| Chail (Solan) | `chail.webp` | `districts.js` > district `solan` > places > `chail` > `image` | 900 x 600 px |
| Chintpurni (Una) | `chintpurni.webp` | `districts.js` > district `una` > places > `chintpurni` > `image` | 900 x 600 px |

## Story cover images

Data file: `client/src/data/stories.js`, field `coverImage` on the story. The same file is used on the story card and the story page header.

| Item | File name to use | Where to register | Suggested size |
|---|---|---|---|
| Traditional Himachali Cuisine | `himachali-cuisine.webp` | `stories.js` > story `himachali-cuisine` > `coverImage` | 1600 x 900 px |
| Wool Weaving and Handicrafts | `wool-weaving-handicrafts.webp` | `stories.js` > story `wool-weaving-handicrafts` > `coverImage` | 1600 x 900 px |
