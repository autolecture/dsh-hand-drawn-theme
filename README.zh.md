<div align="center">

<img src="docs/banner.zh.webp" alt="换个模型，她就换身衣服：给 DSH 的手绘主题" width="100%">

# DSH 手绘主题

纸张底色、手绘图标，还有一位小导演：你选哪个模型，她就换哪套衣服。

[English](README.md) · **中文** · [更多插件](https://github.com/autolecture/dsh-plugins/blob/main/README.zh.md)

</div>

<div align="center">

![帽子和外套飞起来，新的一套落到身上，页面也跟着换颜色](docs/changing.zh.webp)

**这就是她。** 平时穿自己的牛仔外套；选下面这些模型，她就当着你的面换衣服：

</div>

| Claude | DeepSeek |
|:---:|:---:|
| ![Claude 那套](docs/claude-light.zh.webp) | ![DeepSeek 那套](docs/deepseek-light.zh.webp) |
| **ChatGPT** | **深色** |
| ![ChatGPT 那套](docs/chatgpt-light.zh.webp) | ![深色下的 DeepSeek 那套](docs/deepseek-dark.zh.webp) |

用别的模型时，她就穿自己的牛仔外套。

## 安装

在 DSH 里打开「插件 > 添加插件」，粘贴这个地址，点「安装」，再点「立即启用」：

```
github:autolecture/dsh-hand-drawn-theme#v0.1.0
```

<details>
<summary>用命令行装（桌面版只能用上面的办法）</summary>

装完重启 DSH：

```sh
dsh plugin --profile web add "github:autolecture/dsh-hand-drawn-theme#v0.1.0"
```

</details>

想换回原来的样子，在「设置 > 通用 > 主题」里选「经典」。

## 它做什么

- 换一个模型，她就换衣服，页面也跟着换颜色。
- 每条回答都标着是哪个模型写的；换了模型，写完的那些不会变。
- 在开始页，她会跟着鼠标动，鼠标划过会落下小纸星。点她会打板，发出第一句话时她飞到回答那里。
- 系统里设了「减少动态效果」，就什么都不动。

它只改 DSH 的样子：读一下当前模型的名字，把你的选择存在浏览器里，不往外发任何东西。

## 限制

给 DSH 0.4 做的。它要认 DSH 页面的结构，DSH 出新版以后可能有些地方会走样，等我们更新。在 Windows 的网页版上测过；桌面版和 Mac 没测过。

## 许可

代码是 [MIT 许可](LICENSE)。**形象、标志和所有的图 © 2026 AutoLecture，保留所有权利**，[可以怎么用看这里](art/LICENSE.md)。

[AutoLecture](https://autolecture.ai) 出品。Claude、DeepSeek、ChatGPT 和它们的标志归各自的主人；这个主题不是它们做的，也没有得到它们的背书。
