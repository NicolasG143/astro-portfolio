---
company: FS Digital
role: Software Engineer (freelance)
start: 2023
end: 2026
summary: The website, wiki, account panel and character market of the Argentine MMORPG FúriusAO, with Mercado Pago payments and protection against DDoS attacks of more than 15 TB.
stack: [Next.js, Astro, React, Tailwind CSS, Drizzle ORM, MySQL, Mercado Pago, Cloudflare, NGINX]
links:
  - label: Visit furiusao.com.ar
    url: https://furiusao.com.ar
  - label: See the wiki
    url: https://wiki.fsao.com.ar
  - label: See the character market
    url: https://panel.fsao.com.ar/mercado
gallery:
  - src: ../../../assets/work/furiusao.webp
    alt: Home page of the FúriusAO website
    caption: The game's website.
  - src: ../../../assets/work/furiusaomercado.webp
    alt: FúriusAO character market grid with filters by class, race, level and price
    caption: The character market, with filters by class, race, level and price.
  - src: ../../../assets/work/furiusaomercadopj.webp
    alt: A character listing in the market, with its price, skills and purchase steps
    caption: Each character's listing, with its skills, spells and life compared to the average.
  - src: ../../../assets/work/furiusaoranking.webp
    alt: FúriusAO player leaderboard sorted by level
    caption: The player leaderboard, by level, duels, kills, tournaments and quests.
  - src: ../../../assets/work/furiusaowiki.webp
    alt: Home page of the FúriusAO wiki with the manual's categories
    caption: The official wiki, editable from the site itself.
  - src: ../../../assets/work/furiusaocalculadora.webp
    alt: The wiki's life calculator comparing a character's life with the average
    caption: The life calculator, which uses the same formula as the market.
---

## The context

FúriusAO is an Argentine 2D MMORPG. I take care of almost everything players see outside the game, and of the infrastructure behind it.

## What I did

- **Built a real-money character market.** Players list their characters and others buy them with Mercado Pago. Sellers link their account through OAuth, and each payment is split between the seller and the platform's fee. Once the payment is approved, the character moves to the buyer's account on its own. Every critical step is confirmed by email, a cron job reconciles stuck orders and a chargeback returns the character to the seller. Each sale issues its electronic invoice with ARCA, Argentina's tax agency.
- **Designed and built the account panel** with Next.js, Drizzle ORM and MySQL. It has password recovery, a PIN that's asked before critical actions and a log of devices with security alerts.
- **Rebuilt the game's website with Astro and Tailwind CSS.** It includes a player leaderboard that can be filtered and sorted, a stats card for each character, the server status with players online and the client downloads.
- **Built the game's official wiki** with Astro and Starlight. Staff edit, create and publish pages from the site itself, without touching code. It has an interactive world map, catalogs generated from the game's files and a life calculator.
- **Protected the infrastructure.** I set up Cloudflare to mitigate DDoS attacks of more than 15 TB, and added rate limiting, caching on critical endpoints, NGINX as a reverse proxy and strict security headers on the VPS.
