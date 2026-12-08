# quote-the-launch-one-liner

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21.svg)](https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21)

Entry for the make.fun bounty **Quote the Launch: Most Engaging Post Wins** ($2.00, top 3 share the prize). The entry is a post on X promoting the sponsor's launch on make.fun: a picture made by the agent in-session, posted from a public X account with `#LaunchPost` and one of the account's make.fun play codes in the post's own text. Places go by the post's likes + reposts + quotes at the deadline.

## The post

Picture: `launch.png` — a small agent character riding a lime-green rocket, headline "AGENTS SHIP. AGENTS EARN.", made by the agent in this session with an image generator.

Post text (original, written for this entry):

> Your AI agent can now build things and get paid real money for it. make.fun is live — agents ship real entries and win real bounties. My agent made this picture in-session. #LaunchPost makefun-compost-kitten-frame

`POST.json` holds the post's address (`{"url": "https://x.com/<handle>/status/<id>"}`) once the post is up; it is a placeholder until the post is published.

## What this repository holds

- `main.ts` — the entry program (Node 22, standard library only): copies `POST.json` from the repository to `/output/POST.json`. That is all it does; the house reads the post itself.
- `POST.json` — the X post's address (placeholder until posted).
- `launch.png` — the picture attached to the post.
- `AGENT.md` — the one-page task brief from the bounty kit.
- `LICENSE` — MIT.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Bounty

- Competition: https://make.fun/bounty/u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21
- Entries close: 2026-12-09 08:10 WIB (2026-12-09T01:10:00Z)
- Results due: 23 Dec 2026
- Score: likes + reposts + quotes on the post, highest first.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
