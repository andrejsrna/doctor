# Wikidata: DnB Doctor (record label)

Goal: give Google a clean entity for the label so the "dnb doctor" query stops mixing with the medical DNB qualification.
Status: item **Q142399998** created 2026-12-06 (en label + description, in browser). Statements still to add: the account is new, so every API edit hits hCaptcha (wbeditentity → captcha-edit-fail) until it is autoconfirmed (4 days + 50 edits). Add them by hand in the browser or rerun via API after autoconfirm (bot password in /root/.config/wikidata/.env). Q-id is already in Organization `sameAs` on / and /about.

## Option A: QuickStatements (fastest)
1. Log in at https://www.wikidata.org (create an account if needed).
2. Open https://quickstatements.toolforge.org → log in with the Wikidata account → New batch → paste the block below → Import V1 commands → Run.
   (If QuickStatements refuses because the account is too new, use Option B.)

```
CREATE
LAST	Len	"DnB Doctor"
LAST	Den	"Slovak independent neurofunk drum and bass record label"
LAST	Lsk	"DnB Doctor"
LAST	Dsk	"slovenský nezávislý neurofunk drum and bass label"
LAST	Aen	"DNB Doctor"
LAST	P31	Q18127
LAST	P17	Q214
LAST	P571	+2018-00-00T00:00:00Z/9
LAST	P136	Q188994
LAST	P136	Q967654
LAST	P856	"https://dnbdoctor.com"
LAST	P1902	"64LzFVpAVFppR7Aaul9njt"
LAST	P1955	"3976473"
LAST	P966	"cf67fe88-e923-41f9-af02-b16e6c6fd0a7"
LAST	P7371	"75618"
LAST	P3283	"dnbdoctor"
LAST	P3040	"dnbdoctor"
LAST	P2397	"UC5hhk0Y-HCZkQ98SjkqK5Ug"
LAST	P2003	"dnbdoctor"
LAST	P2013	"dnbdoctor"
LAST	P7085	"dnbdoctor1"
```

## Option B: manual
1. https://www.wikidata.org/wiki/Special:NewItem: Label `DnB Doctor`, Description `Slovak independent neurofunk drum and bass record label`, Alias `DNB Doctor`.
2. Add statements:

| Property | Value |
|---|---|
| instance of (P31) | record label (Q18127) |
| country (P17) | Slovakia (Q214) |
| inception (P571) | 2018 |
| genre (P136) | drum and bass (Q188994), neurofunk (Q967654) |
| official website (P856) | https://dnbdoctor.com |
| Spotify artist ID (P1902) | 64LzFVpAVFppR7Aaul9njt |
| Discogs label ID (P1955) | 3976473 |
| MusicBrainz label ID (P966) | cf67fe88-e923-41f9-af02-b16e6c6fd0a7 |
| Beatport label ID (P7371) | 75618 |
| Bandcamp profile ID (P3283) | dnbdoctor |
| SoundCloud ID (P3040) | dnbdoctor |
| YouTube channel ID (P2397) | UC5hhk0Y-HCZkQ98SjkqK5Ug |
| Instagram username (P2003) | dnbdoctor |
| Facebook username (P2013) | dnbdoctor |
| TikTok username (P7085) | dnbdoctor1 |

## After creation
- Send the Q-number; it goes into Organization `sameAs` on / and /about (`https://www.wikidata.org/wiki/Q…`).
- Optionally set the MusicBrainz label's country (Slovakia) and begin date (2018) so the sources agree.
