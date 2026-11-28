# Vimeo Downloader — Online Tool & Chrome / Edge Extension

Official documentation, issue tracker, and caption-to-transcript helper for **[Vimeo Downloader](https://vimeodownloader.app/)** — a free browser-based tool and Chromium extension for saving public Vimeo videos, audio tracks, subtitles, and cover images.

- **Online Tool (Free, No Sign-in):** [https://vimeodownloader.app/](https://vimeodownloader.app/)
- **Chrome Web Store:** [Install Vimeo Downloader for Chrome](https://chromewebstore.google.com/detail/vimeo-downloader-download/joalfalamongfmejacciadcpdeahblai?utm_source=github&utm_medium=readme)
- **Microsoft Edge Add-ons:** [Install Vimeo Downloader for Edge](https://microsoftedge.microsoft.com/addons/detail/vimeo-downloader-downlo/hfkemcbmnknppjpinkgbhjlgmogafadd)
- **Guides & Troubleshooting:** [https://vimeodownloader.app/guides/](https://vimeodownloader.app/guides/)

---

## Online Tool vs. Browser Extension

Both options work on public videos from `vimeo.com` and `player.vimeo.com` that you have the right to save. Choose based on what you need:

| Feature | [Online Tool](https://vimeodownloader.app/) | Chrome / Edge Extension |
| --- | --- | --- |
| Where it runs | Any browser tab (paste a link) | Directly on the Vimeo page you are watching |
| Output formats | Highest available quality MP4 | MP4 (choose quality / Best), M4A or MP3 audio, VTT subtitles, JPEG cover |
| Batch & queue | One link at a time | Cross-tab download queue with live progress |
| Time-range clipping | Not supported | Trim DASH / HLS video or audio without re-encoding |
| Large files | Very large or unknown-size files redirect to extension | Chrome download manager + automatic splitting or streaming mode |
| Sign-in | Not required | Optional (free daily allowance + paid [Unlimited plan](https://vimeodownloader.app/ext-pricing/)) |

---

## Guides & Documentation

Step-by-step guides verified against Vimeo's help center and current tool behavior:

- [How to download a Vimeo video](https://vimeodownloader.app/guides/how-to-download-a-vimeo-video/) — comparing Vimeo's official Download button, the Vimeo app offline list, the online tool, and the browser extension.
- [Why a Vimeo video has no Download button](https://vimeodownloader.app/guides/vimeo-download-button-missing/) — the three reasons Vimeo lists and what owners and viewers can check.
- [Vimeo Downloader not working: error messages and fixes](https://vimeodownloader.app/guides/vimeo-downloader-not-working/) — exact error messages explained and how to recover.
- [Save Vimeo audio as M4A or MP3](https://vimeodownloader.app/guides/save-vimeo-audio-as-mp3-or-m4a/) — save the audio track only with the extension.
- [Download Vimeo subtitles as VTT](https://vimeodownloader.app/guides/download-vimeo-subtitles-as-vtt/) — save uploaded or auto-generated caption tracks as `.vtt`.
- [How to get the transcript of a Vimeo video](https://vimeodownloader.app/guides/how-to-get-a-vimeo-transcript/) — view on-page transcripts, download your own video's transcript, or convert VTT captions to plain text.
- [Is it legal to download Vimeo videos?](https://vimeodownloader.app/guides/is-it-legal-to-download-vimeo-videos/) — how owner settings, Vimeo's Terms of Service, and copyright law apply (general information, not legal advice).

---

## Included Utility: VTT Captions to Plain-Text Transcript

This repository includes a zero-dependency Node.js CLI script (`scripts/vtt-to-txt.mjs`) to convert `.vtt` subtitle files downloaded from Vimeo into clean plain-text transcripts.

It removes `WEBVTT` headers, `NOTE` / `STYLE` / `REGION` blocks, cue numbers, timestamps (`00:00:00.000 --> 00:00:02.000`), and inline WebVTT tags (such as `<i>` or `<c>`), and deduplicates consecutive identical lines.

### Usage

Requires Node.js 18+.

```bash
# Write transcript to stdout
node scripts/vtt-to-txt.mjs captions.vtt

# Save directly to a .txt file
node scripts/vtt-to-txt.mjs captions.vtt transcript.txt

# Join caption lines into single paragraphs instead of one cue per line
node scripts/vtt-to-txt.mjs --join captions.vtt transcript.txt
```

See the full walkthrough in [How to get the transcript of a Vimeo video](https://vimeodownloader.app/guides/how-to-get-a-vimeo-transcript/).

---

## Scope & Responsible Use

- Supported domains: `vimeo.com`, `www.vimeo.com`, and `player.vimeo.com` video pages only.
- Does **not** bypass access controls, passwords, paywalls, or DRM.
- Intended only for videos you have legitimate access to and the right to save. You are responsible for complying with copyright law, Vimeo's Terms of Service, and the video owner's permissions.
- Operated by **Ginyo Technologies Limited**. Vimeo Downloader is an independent tool and is not affiliated with, endorsed by, or connected to Vimeo, Inc.

---

## Feedback & Support

- **Bug reports & feature requests:** Open a [GitHub Issue](../../issues) with the browser version and steps to reproduce.
- **Account, billing, or privacy inquiries:** [https://vimeodownloader.app/contact/](https://vimeodownloader.app/contact/) or `support@vimeodownloader.app`.
