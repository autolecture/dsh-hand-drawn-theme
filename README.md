<div align="center">

<img src="docs/banner.webp" alt="She dresses for the model: a hand-drawn theme for DSH" width="100%">

# Hand-drawn theme for DSH

Paper colours, drawn icons, and a little film director who changes costume with the model you choose.

**English** · [中文](README.zh.md) · [More plugins](https://github.com/autolecture/dsh-plugins)

</div>

<div align="center">

![Her jacket and hat fly off, the new costume lands, and the page takes its colours](docs/changing.webp)

**This is her.** She starts in her own denim jacket. Choose one of these models and she changes in front of you:

</div>

| Claude | DeepSeek |
|:---:|:---:|
| ![Claude costume](docs/claude-light.webp) | ![DeepSeek costume](docs/deepseek-light.webp) |
| **ChatGPT** | **Dark mode** |
| ![ChatGPT costume](docs/chatgpt-light.webp) | ![DeepSeek costume in dark mode](docs/deepseek-dark.webp) |

With any other model she keeps her own denim jacket.

## Install

In DSH open **Plugins > Add plugin**, paste this address and press **Install**, then **Enable now**:

```
github:autolecture/dsh-hand-drawn-theme#v0.1.0
```

<details>
<summary>On the command line (not for the desktop app)</summary>

Then restart DSH:

```sh
dsh plugin --profile web add "github:autolecture/dsh-hand-drawn-theme#v0.1.0"
```

</details>

To go back to the usual look, choose **Classic** under **Settings > General > Theme**.

## What it does

- Choose another model, and she changes costume and the page changes colour.
- Every answer shows which model wrote it. Finished answers keep theirs when you switch.
- On the start page she follows the mouse, which leaves small paper stars. Press her and she claps the clapperboard; send the first message and she flies to the answer.
- If your system asks for reduced motion, nothing moves.

It only changes how DSH looks. It reads the name of the model in use, stores your choice in the browser, and sends nothing anywhere.

## Limits

Made for DSH 0.4. It holds on to the page structure of DSH, so a new DSH version can make parts of it look wrong until we update it. Tested on Windows in the web version; not tested in the desktop app or on a Mac.

## Licence

The code is under the [MIT licence](LICENSE). **The characters, the logo and all pictures are © 2026 AutoLecture, all rights reserved**; [what you may do with them](art/LICENSE.md).

Made by [AutoLecture](https://autolecture.ai). Claude, DeepSeek, ChatGPT and their marks belong to their owners; this theme is not made or endorsed by them.
