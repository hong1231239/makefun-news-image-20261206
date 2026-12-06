# The World in One Day — Sunday 6 December 2026

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/hong1231239/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![Reward](https://make.fun/badge/news-image-20261206/hong1231239/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A world news atlas summing up Sunday 6 December 2026 in a single image:
31 verified stories across 9 regions and 10 beats, a numbered world map
pinning 12 illustrated mini-scenes, a four-column brief matrix, and a
24-hour UTC timeline. `main.ts` copies `entry.png` to `/output/entry.png`.

**The 12 pinned scenes** (numbered on the map and in the timeline):

1. **Wall Street** — Nasdaq and NYSE Arca open 23-hour, 5-day trading.
2. **Belfast** — UEFA holds the Euro 2028 qualifying draw: 54 nations, 12 groups.
3. **Gaza** — Israeli strike kills Hamas military chief Nafez Sabih.
4. **Doha** — Six nations urge de-escalation as Gulf strikes continue.
5. **Abu Dhabi** — Verstappen wins the F1 season finale; Antonelli takes P3.
6. **DR Congo** — Fighting derails the Ebola response near Uvira.
7. **Reko Diq** — Barrick halts the mine after a 2,000-kg bomb kills 8.
8. **Shanghai** — Record 26.6°C, a second straight December record day.
9. **Melbourne** — Niemann wins the Australian Open in a playoff.
10. **Singapore** — StanChart suspends online banking in 7+ markets.
11. **Bondi Beach** — 15,000 mark a year since the Hanukah massacre.
12. **Bitcoin** — Rebounds to $44.9K after Saturday's $40.9K low.

**Also in the matrix:** Schumer will not seek reelection in 2028; Lula
cleared to resume duties; France to halve Russian tourist visas; Azores
floods; Lebanon clashes; Plateau State toll hits 80; Baidoa fighting;
India briefs a House panel on Dhaka; foreign funds pump ₹12,733 Cr into
Indian stocks; Fujian tunnel fire kills 26; Seoul unveils the COMEUP AI
summit; Meta removes 1,536,000 under-16 accounts; Luxon becomes acting
finance minister; a solar coronal-hole wind drives Kp-3 unrest.

Built with the make.fun news-image kit. Entry image: 1024×1024 PNG,
511,103 bytes. The drawing script (`draw_atlas.py`, kept beside the repo)
renders it deterministically with Pillow from the DejaVu fonts, at 2×
supersampling downscaled with LANCZOS for crisp edges.

## Date hygiene

Every story on the page occurred or was first reported on Sunday,
6 December 2026 (UTC). Items that actually happened on Saturday 5 December
— the Fort Hood execution, the Hormuz tanker fires, the OpenAI/Anthropic
encryption statement — were cut, and nine further candidates were dropped
after their dates failed verification. Sources: AP, Reuters, AFP,
Al Jazeera, NPR, Guardian, Xinhua, Sky, ICRC.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Two runs write byte-identical files.

## Verification

The entry was checked by running it twice into separate output folders and
comparing the two outputs byte for byte; they matched. The picture is a
single square PNG, well inside the size cap, and the page was eyeballed for
overflowing or overlapping text before submitting.
