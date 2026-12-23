# 云桥协助 v0.5.0 · Windows 免费测试版

[下载网站](https://yaohanbo1-hue.github.io/YunQiao/)　·　[双端图文教程](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md)　·　[隐私与网络说明](https://github.com/yaohanbo1-hue/YunQiao/blob/main/PRIVACY.md)

## 选一个文件下载

- [下载安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/YunQiao-Setup.exe)　双击安装，提供开始菜单入口。
- [下载免安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/YunQiao.exe)　单个 EXE，双击使用。
- [下载便携压缩包](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/YunQiao-Portable-0.5.0.zip)　解压后运行，附离线说明。
- [下载 SHA-256 校验清单](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/SHA256.txt)　校验同名文件。

适用于 **Windows 10 / 11 x64，.NET Framework 4.8 或更高版本**。当前为未签名测试版。请保留系统防护，检查来源和文件完整性。GitHub 自动生成的 Source code 归档不含可运行的主程序。

## v0.5.0 · 电脑协助新增低延迟硬件加速

**免费，授权后不限时。** 两台 Windows x64 电脑都更新到 v0.5.0，重新邀请并由机主授权。查看方在工具栏选择 **4K**。局域网直连和异地直连会自动尝试 H.264 硬件加速，默认画质仍为「均衡」。

- 动态画面的目标上限为 **3840 × 2160、每秒 60 帧**。1080p 主屏不会放大到 4K。静止时减少重复传输。实际帧率和延迟取决于主屏刷新率、显卡、驱动、画面和网络。
- 左上角显示格式、接收分辨率和 FPS。「H.264 硬解」表示硬件解码已启用。机主需支持硬件编码，查看方需支持硬件解码。连接经公共中继、使用旧版、主屏旋转或尺寸超限、硬件不兼容时使用 JPEG。卡顿时可降低画质。
- 仅观看也能用 4K。机主点「收回控制」后画面仍在共享，点「停止共享」才会结束。双方需全程在场。锁屏、休眠或网络超时会中断协助，恢复后请重新邀请。
- 仅影响云桥电脑远程协助。首次尝试硬件加速时，云桥在本机解压并校验内置视频组件。双机异地 4K 的实际帧率和操作延迟仍待验证。

[查看新版画质设置](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md#查看小字和切换画质) · [上一版 v0.4.2](https://github.com/yaohanbo1-hue/YunQiao/releases/tag/v0.4.2) · [反馈问题](https://github.com/yaohanbo1-hue/YunQiao/issues/new/choose)

---

## 历史版本

### 云桥协助 v0.4.2 · Windows 免费测试版

[下载网站](https://yaohanbo1-hue.github.io/YunQiao/)　·　[双端图文教程](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md)　·　[隐私与网络说明](https://github.com/yaohanbo1-hue/YunQiao/blob/main/PRIVACY.md)

#### 选一个文件下载

- [下载安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.4.2/YunQiao-Setup.exe)　双击安装，提供开始菜单入口。
- [下载免安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.4.2/YunQiao.exe)　单个 EXE，双击使用。
- [下载便携压缩包](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.4.2/YunQiao-Portable-0.4.2.zip)　解压后运行，附离线说明。
- [下载 SHA-256 校验清单](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.4.2/SHA256.txt)　校验同名文件。

适用于 **Windows 10 / 11 x64，.NET Framework 4.8 或更高版本**。当前为未签名测试版。请保留系统防护，检查来源和文件完整性。GitHub 自动生成的 Source code 归档不含可运行的主程序。

#### 新增 4K 画质与原大查看

1. 两台电脑先退出旧版。装过旧版请先卸载再安装，免安装版放到新文件夹即可。确认两端都显示 v0.4.2，重新邀请并由机主授权。
2. 在查看端上方选择 **4K**，看左上角的实际接收分辨率。只有机主主屏实际使用 4K 时才能传来相应细节。1080p 主屏会保留原分辨率。
3. 字还太小时点 **原大**，按 1:1 像素查看。拖动滚动条或按住鼠标中键平移，点 **适应** 恢复全图。原大模式中的中键不会发给对方。

默认仍为「均衡」。4K 使用有损 JPEG，长边上限 3840 像素，总像素上限 8,294,400。适合看小字和静态文档。直连目标上限约每秒 8 帧，公共中继约每秒 2 帧，实际可能明显更低。如果拖动卡顿，请改回「清晰」或「均衡」。画面完全相同时仅发送刷新通知，避免重复传输整屏。

早期机主与新版查看器连接时仍可使用原有三档画质。4K 仅适用于云桥 Windows 电脑远程协助，不改变游戏、手机触控、Windows 远程桌面或游戏串流。

[4K 设置图文教程](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md#查看小字和切换画质) · [合成小字对比图](https://github.com/yaohanbo1-hue/YunQiao/blob/main/assets/text-compare.png) · [上一版 v0.4.1](https://github.com/yaohanbo1-hue/YunQiao/releases/tag/v0.4.1)

#### 连接与隐私

MC 联机使用「更多连接」下的 MC3- 邀请。仅支持 Java 版，游戏和账号自备。只玩游戏无需授权远程控制。远程协助请单独使用 YQ2- 邀请，只发给信任的人，通话核对数字后再选择权限。收回控制后仍在共享，点「停止共享」才会断开。

异地配对依赖 iroh 公共中继，尝试优先直连。中继限速且不保证可用，仅适合开发测试和个人业余使用。双方与中继可能看到网络地址。已验证模拟会话与中继路径，两台真实电脑跨网进入游戏和长期远控仍待实测。首次请使用测试世界。

发布者 MC-林一格 · [反馈问题](https://github.com/yaohanbo1-hue/YunQiao/issues/new/choose) · [hamburgerJimmy@outlook.com](mailto:hamburgerJimmy@outlook.com)

独立工具，非 Minecraft 官方产品，未经 Mojang 或 Microsoft 批准，与二者无关联。
