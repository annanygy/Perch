# 栖羽 · Perch 1.9.4

一只住在 Mac 桌面上的紫喉宝石蜂鸟。它会追着飞虫转头，在花前悬停，偶尔飞出画面。入夜后，花朵收拢，萤火虫在枝叶间亮起来。

**[在浏览器里体验栖羽](https://annanygy.github.io/Perch/)**　·　[下载 Mac 版](https://github.com/annanygy/Perch/releases/latest)

![晨光中，紫喉宝石蜂鸟停在花枝上](Previews/dawn.jpg)

**Apple 芯片 · macOS 14 或更高版本**　｜　[安装](#安装) · [互动](#互动) · [从源码构建](#从源码构建) · [商业授权](COMMERCIAL.md) · [更新记录](CHANGELOG.md)

Perch is a quiet, real-time hummingbird wallpaper for Apple silicon Macs. It runs offline. [Source available for noncommercial use](LICENSE).

## 网页体验

[打开林间观察窗](https://annanygy.github.io/Perch/)，无需安装。点蜂鸟投喂，点花邀请吸蜜。拖动旋转，滚轮或双指缩放。点「演示」看一轮动作，或暂停后在「观察」中查看骨骼与羽毛。问号按钮里有操作指南。

网页版需要支持 WebGL 2 的浏览器。默认从晨光开始，可切换到随本地时间变化的光线。设置、熟悉度和投喂记录保存在当前浏览器，与 Mac 版分开。桌面壁纸、多显示器和窗口遮挡休眠由 Mac 版提供。

## 安装

1. 在本仓库的 **Releases** 页面选择 **v1.9.4**，下载 `Perch-1.9.4-macOS-arm64.zip`。GitHub 自动生成的 Source code 压缩包供开发者使用。
2. 解压后将「栖羽」拖入「应用程序」。如有旧版运行，请先从菜单栏退出。
3. 打开栖羽，点击菜单栏的蜂鸟图标。再次打开应用也能唤出面板。退出后会恢复原桌面。

发行包使用本地临时签名，未经 Apple 公证，macOS 可能会拦截下载的应用。可在终端运行下面的命令，将输出与 Release 附件 `SHA256SUMS.txt` 核对。如无法启动，可从源码自行构建。

```sh
shasum -a 256 ~/Downloads/Perch-1.9.4-macOS-arm64.zip
```

## 互动

| 在桌面上试一试 | 蜂鸟的反应 |
| --- | --- |
| 缓慢移动鼠标，再停一会儿 | 它可能转头看你，又回去理羽 |
| 单击蜂鸟附近 | 引来小飞虫。成功吞下才计入投喂 |
| 白天单击一朵开放的花 | 有足够花蜜时，它会飞过去吸蜜 |
| 选择「月夜」 | 蜂鸟准备入睡，萤火虫会跟随鼠标 |

| 晨光下访花 | 月夜休息 |
| --- | --- |
| ![悬停吸蜜](Previews/nectar.jpg) | ![夜间花朵收拢](Previews/night.jpg) |

**观察窗**　从菜单栏面板打开，拖动旋转，滚轮缩放。按 `P` 定格振翅，`S` 查看骨骼，`V` 区分羽毛结构，`1` 回到实景，`0` 复位镜头。快捷键仅在观察窗获得焦点时生效。关窗后蜂鸟回到桌面。

**画质和休眠**　默认使用均衡画质，一次显示在一块屏幕上。可在「壁纸设置」中选择显示器、分辨率、帧率和景深。默认在桌面中心区域被完全遮挡后暂停。少数透明或异形窗口可能影响判断，可改为「完全遮挡」或关闭遮挡休眠。

**隐私**　场景在本机实时绘制，无需账号、网络或定位。栖羽根据鼠标位置、左键事件和窗口矩形判断互动，不采集屏幕内容，不保存鼠标轨迹。设置、投喂记录和花蜜等状态保存在本机。桌面点击仍会传给下层应用，图标重叠时可能同时触发互动。跟随与单击可分别关闭。

## 从源码构建

在 Apple 芯片 Mac 上准备 Xcode Command Line Tools（含 macOS SDK）、Node.js 和 npm。验证环境为 Node.js 26.11.1、npm 11.20.0、Swift 6.4.4。在源码根目录执行以下命令。

```sh
npm ci --ignore-scripts --no-audit --no-fund
PERCH_OUTPUT=build/candidate npm run build
open build/candidate/栖羽.app
```

构建会运行类型检查、Node 测试和 Swift 桌面测试，并检查应用签名与 ZIP 完整性。仅检查 TypeScript 和 Node 测试可运行 `npm run check`。自建版与发行版共用本机偏好，切换前请先退出正在运行的版本。

- [Sources](Sources) 管理桌面窗口、菜单和输入。[Habitat/main.ts](Habitat/main.ts) 在 WKWebView 中驱动行为与 Three.js 场景。
- [飞行动力学](Docs/飞行动力学.md)介绍翼拍和悬停的估算方法。蜂鸟的动作经过艺术调整，模型参数含工程近似。
- [Tools](Tools) 负责构建、模型适配和查表校准。[Tests](Tests) 包含回归测试，Results 仅保留测试读取的历史样本。

### 单独运行网页版

安装上述 npm 依赖后执行以下命令，然后访问 [本地观察窗](http://127.0.0.1:8080/)。[网页宿主](Web) 与 Mac 版共用同一份场景源码和打包工具，网页构建无需 Swift。

```sh
node Web/build.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory build/web
```

## 来源与许可

栖羽原创软件由 ygy 提供，采用 [PolyForm Noncommercial 1.0.0](LICENSE)。可免费下载，按协议进行非商业使用、学习、修改和分享。分发时请附许可全文或网址，并保留 [Required Notice](NOTICE.txt)。超出许可范围的商业使用须[另行取得书面授权](COMMERCIAL.md)。

蜂鸟、骨骼、基础动作、花枝和部分场景源自 Theo Tillberg 的 [Feather](https://github.com/ttillberg/codevember-2026/tree/6424ea3fd3496804776252d12896f94f2d20b635/12)。[Feather](ThirdParty/Feather/LICENSE) 与 [Three.js r187](ThirdParty/Three-LICENSE.txt) 的原有内容继续适用 MIT 许可。应用内可从「壁纸设置 → 关于栖羽 → 开源许可与致谢 → 打开来源与许可文本」查看全部条款。
