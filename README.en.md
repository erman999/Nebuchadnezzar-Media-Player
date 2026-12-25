<a id="top"></a>

<div align="center">

<img src="screenshots/main.png" alt="The Nebuchadnezzar Media Player panel" width="300">

<h1>Nebuchadnezzar Media Player</h1>

<p><b>A single-file Chrome DevTools tool that moves through online course videos and slides for you.</b></p>

<p>
<img alt="Version 2.5" src="https://img.shields.io/badge/Version-2.5-3fe06a?style=flat-square&labelColor=06120a">
<img alt="JavaScript ES2022" src="https://img.shields.io/badge/JavaScript-ES2022-f7df1e?style=flat-square&logo=javascript&logoColor=f7df1e&labelColor=06120a">
<img alt="Chrome DevTools Snippet" src="https://img.shields.io/badge/Chrome-DevTools%20Snippet-4285f4?style=flat-square&logo=googlechrome&logoColor=white&labelColor=06120a">
<img alt="SCORM and AICC Supported" src="https://img.shields.io/badge/SCORM%20%7C%20AICC-Supported-ffd166?style=flat-square&labelColor=06120a">
<img alt="Dependencies None" src="https://img.shields.io/badge/Dependencies-None-3fe06a?style=flat-square&labelColor=06120a">
<a href="LICENSE"><img alt="License MIT" src="https://img.shields.io/badge/License-MIT-b9f5c6?style=flat-square&labelColor=06120a"></a>
</p>

<p><a href="README.md">Türkçe</a> · <b>English</b></p>

<p>
<a href="#installation">Installation</a> ·
<a href="#usage">Usage</a> ·
<a href="#modes">Modes</a> ·
<a href="#settings">Settings</a> ·
<a href="#faq">FAQ</a> ·
<a href="https://github.com/erman999/Nebuchadnezzar-Media-Player/issues">Report a problem</a>
</p>

</div>

---

## What is it?

Nebuchadnezzar Media Player is a control panel for web-based learning platforms (LMS). It opens on top of the page like a small terminal. It plays the videos, works through slide menus, presses the "next" button, waits until the minimum time is over, and closes the window when the course ends.

There is no installer, extension or library. You save one JavaScript file in Chrome, once.

<div align="center">
<img src="screenshots/player.png" alt="The panel running over a sample course" width="820">
<br><sub>The panel over a sample course page</sub>
</div>

<details>
<summary><b>Contents</b></summary>

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Modes](#modes)
- [Panel](#panel)
- [Minimum time](#minimum-time)
- [Questions](#questions)
- [Settings](#settings)
- [How it works](#how-it-works)
- [Limits](#limits)
- [FAQ](#faq)
- [Contributing](#contributing)
- [Disclaimer](#disclaimer)
- [License](#license)

</details>

## Features

| Feature | Description |
|---|---|
| **Three modes** | Normal, Auto and SeekPlan. You can switch while a video is playing. |
| **Works in the background** | Videos and slides keep going when the window is minimised or covered. |
| **Keeps the session open** | Clicks "Kaldığın Yerden Devam Et" (continue where you left off) on the inactivity warning of the SCORM player. Not after STOP. |
| **Tracks the minimum time** | Reads it from the course page, shows it in a second bar, and does not close the course before it is over. |
| **Finds its way through slides** | Clicks menu entries and the start, continue and next buttons in order. |
| **Question alert** | Stops at a question, and the "Soruyu Al" button blinks. |
| **Questions as text** | Turns the question, its options and the course name into text you can copy with one click. |
| **Picks up where you left off** | Does not reopen finished videos or click "watch again" buttons. |
| **Closes by itself** | Presses the close or finish button when everything is watched and the time is over. |

## Installation

> **You need:** Google Chrome on a computer.

1. Open DevTools in Chrome with <kbd>F12</kbd>.
2. Go to the **Sources** tab and choose **Snippets** on the left. If you do not see it, click <kbd>»</kbd>.
3. Click **New snippet** and give it a name, for example `nebuchadnezzar`.
4. Paste the whole [`nebuchadnezzar.snippet.js`](nebuchadnezzar.snippet.js) file.
5. Save with <kbd>Ctrl</kbd> + <kbd>S</kbd>.

Chrome keeps the snippet. To update, delete the old contents and paste the new version.

## Usage

1. Open the course. If it opens in a separate window, press <kbd>F12</kbd> **in that window**.
2. Select the `nebuchadnezzar` snippet under **Sources → Snippets**.
3. Run it with <kbd>Ctrl</kbd> + <kbd>Enter</kbd>. The panel appears in the top right corner and starts by itself.
4. If a question comes up, answer it. The program then carries on.

> [!IMPORTANT]
> If the course opened in a separate window, keep the course page behind it open. The minimum time is read from there.

## Modes

| Mode | Behaviour | When to use it |
|---|---|---|
| **Normal** | No jumps, every video plays from start to end. | The default, for watching the content |
| **Auto** | Jumps to the end as soon as a video plays. | For trying out a course quickly |
| **SeekPlan** | Jumps to the percentages you set, one after another. | For controlling the jumps yourself |

A new mode applies to the current video immediately. Short videos and the narration of slides are never skipped, in any mode. Slides follow their own clock, so skipping the narration would not save time anyway.

## Panel

The panel is partly in Turkish.

| Item | Purpose |
|---|---|
| **Status line** | Says what is happening. Green means running, yellow means waiting for you or for the time, red means an error. |
| **Green bar** | Progress of the current video |
| **Yellow bar**, "Mecburi süre" | Progress of the minimum time |
| **Speed / Volume** | Playback speed (0.10x to 2.00x) and volume |
| **Data** | Where a collected question is written |
| **Soruyu Al / Kopyala** | Get the question / copy it to the clipboard |
| **START / STOP** | Starts and stops the program |
| **i** | Opens the info window: a table of the current state and the page's network requests |
| **− / ×** | Folds and closes the panel |

Drag the panel by its title bar to move it.

## Minimum time

<img align="right" src="screenshots/minimum-time.png" alt="Waiting for the minimum time" width="240">

For some parts the LMS requires you to spend a certain time, for example "min. 33 dk" (33 minutes).

- The program reads this time from the course page behind the player. If you have opened the part before, it uses the time that is left.
- **It never finishes or closes the course before the time is over, in any mode.** If everything has been watched, it waits on the page.
- When the time is over, it waits a few more seconds and then presses the finish button.
- If the part has no minimum time, the yellow bar does not appear.

If the time cannot be read, a **Dakikayı girin** (enter the minutes) box appears. Enter the minutes that were left when you opened the player, or `0` if there is no minimum time. Until you enter a value, the program does not close the course by itself.

<br clear="right">

## Questions

<div align="center">
<img src="screenshots/question-alert.png" alt="New question alert" width="260">
&nbsp;&nbsp;&nbsp;
<img src="screenshots/question-collected.png" alt="Question collected" width="260">
<br><sub>Left: a new question. Right: the question as text.</sub>
</div>

The program **does not answer** questions. When a new one appears, the "Soruyu Al" button blinks. Click it to write the question to the Data field in this format:

```text
Soru: Türkiye'nin başkenti neresidir?
Cevaplar:
A: İstanbul
B: Ankara
C: İzmir
D: Bursa
Eğitim: Örnek Eğitim
Not: Sadece doğru şık ve cevap bilgisini ver.
```

The lines are the question, its options, the course name, and a fixed note you can change in the settings. The default note says "Only give the correct option and answer."

## Settings

All settings are at the top of the `constructor` in the file.

| Setting | Default | Description |
|---|---|---|
| `startMode` | `'normal'` | Mode when the panel opens: `'normal'`, `'auto'` or `'seekPlan'` |
| `noSeekDuration` | `10` | Videos of this many seconds or less are not skipped |
| `minimumExtraWait` | `15` | Extra seconds to wait after the minimum time is over |
| `questionNote` | `'Not: …'` | Note added below every collected question |
| `seekPlan` | 5 steps | The steps of SeekPlan mode |

### Your own jump plan

`progress` is the percentage of the video to jump to, and `sleep` is the number of seconds to wait there. Put `//` in front of a line to turn that step off.

```js
this.seekPlan = [
  { progress: 0, sleep: 1 },     // Wait before the first jump
  { progress: 24, sleep: 1 },
  { progress: 49, sleep: 1 },
  { progress: 74, sleep: 1 },
  { progress: 99.9, sleep: 1 },
];
```

## How it works

```mermaid
flowchart TD
    A[Snippet runs] --> B{Which page?}
    B -->|Course page| C[Open the next unfinished video]
    B -->|AICC player| D[Continue from the open page]
    B -->|SCORM player| E[Look at the slide]
    B -->|Exam| Q[Show the question and wait]
    C --> V[Play the video in the chosen mode]
    D --> V
    E -->|Video| V
    E -->|Menu or button| K[Click it] --> E
    E -->|Question| Q
    V --> N{Anything left?}
    N -->|Yes| B
    N -->|No| M{SCORM: minimum time over?}
    M -->|No| W[Wait on the page] --> M
    M -->|Yes| Z[Finish and close]
```

| Page type | What happens |
|---|---|
| **Course page** | Plays the unfinished videos in the content list in order |
| **AICC player** | Goes through the pages in order and stops at the last one |
| **SCORM player** | Moves through slides, menus and videos made with Articulate Storyline |
| **Exam page** | Only turns the question into text |

<details>
<summary><b>Technical details</b></summary>

- **Background:** Chrome slows timers down and stops animation frames in hidden windows. The program runs its own timer in a Web Worker and uses it to run the waiting slide frames.
- **Nested pages:** SCORM content runs in nested `iframe`s. The program searches every inner page it can access.
- **Slide completion:** A slide counts as complete when its "next" button is unlocked or the ticks in its menu appear.
- **Rejected jumps:** If a slide does not accept a jump, its video plays again from the start without jumps.
- **Stalled videos:** A video that plays but neither moves nor downloads for 8 seconds is loaded again from that point, or from a little earlier if that does not help.
- **Isolated look:** The page's own styles do not affect the panel.
- **Packet viewer:** Shows the `fetch`, `XMLHttpRequest` and `sendBeacon` requests made after the snippet starts, and keeps the last 200 in memory. It is read-only and does not change requests. Form submissions and WebSockets are not shown. The contents may include session data, so check them before sharing.
- **Privacy:** The program sends no data to any server and stores nothing.

</details>

## Limits

- It does not answer questions or start exams.
- It does not get around the time check of the LMS.
- It responds to the inactivity warning only in the SCORM player.
- It recognises buttons by their Turkish labels. You may have to move on by hand in courses in other languages.
- It was written for the page structure of one particular LMS. It may not work on platforms built differently, and may need an update if the LMS changes its interface.

<a id="faq"></a>

## FAQ

<details>
<summary><b>It says "Autoplay blocked, click START"</b></summary>

Chrome blocked automatic playback. Click **START**.
</details>

<details>
<summary><b>Auto is selected, but it says "Playing without jumps"</b></summary>

This is not an error. The content is a short video or the narration of a slide, so it plays normally.
</details>

<details>
<summary><b>It says "Mecburi süre bulunamadı" (minimum time not found)</b></summary>

The course page may have been closed or changed. Enter the minutes, or close the course yourself.
</details>

<details>
<summary><b>It says "Waiting for the slide, continue manually if it does not move"</b></summary>

The program is waiting for the slide. If it still has not moved after a while, click what is needed yourself and the program will carry on.
</details>

<details>
<summary><b>The LMS says too little time was spent</b></summary>

The LMS shows whole minutes, so a few seconds may be missing. Increase `minimumExtraWait`.
</details>

<details>
<summary><b>I ran the snippet and nothing happened</b></summary>

The panel may already be open in that window. If not, reload the page and run the snippet again. If the course is in a separate window, make sure you ran the snippet in that window.
</details>

## Contributing

You can [open an issue](https://github.com/erman999/Nebuchadnezzar-Media-Player/issues) to report a problem or suggest something. For a problem, include the status shown in the panel and the console lines that start with `[SCORM]`. Do not share information about your company or about people.

To contribute code:

1. Fork the repository and create a branch.
2. Make your change and try it on at least one real course.
3. Send a pull request that explains what you changed and why.

## Disclaimer

This project was made for testing and learning. It is not affiliated with the products mentioned here or with any learning platform. Use it only on systems you are allowed to use it on, and follow the rules of your organisation. It is not a substitute for actually taking training you are legally required to complete, such as occupational health and safety courses.

## License

Released under the [MIT License](LICENSE).

<p align="right"><a href="#top">Back to top ↑</a></p>
