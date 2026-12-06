# One Day in the News — Sunday 6 December 2026

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/hong1231239/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![Reward](https://make.fun/badge/news-image-20261206/hong1231239/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

A newspaper front page summing up the world news of Sunday 6 December 2026,
drawn programmatically and shipped as a single image. `main.ts` copies
`entry.png` to `/output/entry.png`.

**Stories on the page** (all reported on 6 December 2026):

1. **United States (lead)** — Former Army Maj. Nidal Hasan was executed by
   firing squad at Fort Hood, Texas, pronounced dead at 1:17 p.m. Central —
   the first US military execution since 1961, 65 years. He was convicted
   of killing 13 people in the 2009 shooting. (AP, NYT)
2. **Gaza** — Israel says Nafez Sabih, chief of Hamas's Al-Qassam Brigades
   in Gaza, was killed in an Israeli strike overnight. (Horizon, NYT)
3. **Pakistan** — 8 hostages were killed in an attack on the Reko Diq
   copper and gold mine in Balochistan; all attackers are dead, the
   government said. (NYT, Horizon)
4. **The Gulf** — Iran says five tankers caught fire in a ship-to-ship
   transfer; a US F-16 went down over the Strait of Hormuz and friendly
   fire is being investigated. (Horizon, NYT)
5. **Washington** — Senate Democratic leader Chuck Schumer will not seek
   another term in 2028, ending a career in Congress of nearly 50 years.
   (NYT, AP)
6. **Tech** — OpenAI and Anthropic say their unreleased AI models
   independently found vulnerabilities in the maths behind internet
   encryption. (IntNews)
7. **Also:** Australia — Meta removed 1.5 million under-16 accounts in
   year one of the social media ban (1,536,000, per Reuters); Gaza — rain
   floods 12 tent camps, 4,000 displaced; Ukraine — the CIA says Putin is
   unlikely to seek peace before spring 2027; Brazil — President Lula had
   a skin lesion removed.

Built with the make.fun news-image kit. Entry image: 1024×1024 PNG,
464,788 bytes. The drawing script (`draw.py`, kept beside the repo)
renders it deterministically with Pillow from the DejaVu fonts, at 2×
supersampling downscaled with LANCZOS for crisp edges.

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
