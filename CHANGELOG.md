# 云桥协助 v1.0.0 · Windows 免费版

[下载网站](https://yaohanbo1-hue.github.io/YunQiao/)　·　[双端图文教程](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md)　·　[隐私与网络说明](https://github.com/yaohanbo1-hue/YunQiao/blob/main/PRIVACY.md)

## 选一个文件下载

- [下载安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao-Setup.exe)　双击安装，提供开始菜单入口。
- [下载免安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao.exe)　单个 EXE，双击使用。
- [下载便携压缩包](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao-Portable-1.0.0.zip)　解压后运行，附离线说明。
- [下载 SHA-256 校验清单](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/SHA256.txt)　校验同名文件。

适用于 **Windows 10 / 11 x64，.NET Framework 4.8 或更高版本**。程序未进行数字签名。请保留系统防护，检查来源和文件完整性。GitHub 自动生成的 Source code 归档不含可运行的主程序。

## v1.0.0 · 连接中心和实例库

- **一处粘贴邀请。** 连接中心可以识别 MC 和电脑协助的四种邀请，输入后先显示用途。继续之前可以取消，粘贴不会发起连接。
- **找整合包更快。** 在实例库按 Ctrl + O 多选文件夹，或一次拖入最多 24 个。按 Ctrl + D 收藏，按最近使用、收藏、模组和加载器筛选。
- **离线核对模组。** 从「模组工具」导出 .yqmods，私发给好友后在对方电脑导入对比。清单含版本、模组 ID、指纹和扫描状态，不含路径、账号、存档或模组文件。不会自动安装或删除文件。
- **新版浅色与深色界面。** 可设置常用启动页、电脑查看默认画质和手机二维码默认遮挡。连接前可检查本机网络、WebView2、主屏尺寸与视频组件。
- **查看连接状态。** 电脑端点「统计」查看线路、视频码率、时长和帧率曲线。新版手机页可收起工具栏，始终保留权限和断开按钮。
- **保护邀请。** 复制邀请时请求 Windows 跳过剪贴板历史和云同步。第三方工具和消息记录中仍可能留有副本。
- **升级安装。** 退出旧版，完整的 0.2.0 至 0.6.0 原版安装通过核对后可以确认升级。便携版请解压到新目录。

### 使用范围

电脑与手机协助免费，机主必须在场核对并授权。邀请 5 分钟有效，协助授权等待 60 秒。连接成功后没有固定时长上限，任一方都能断开，锁屏、休眠和网络故障也可能让连接结束。仅观看仍会共享整个主屏幕。

MC 联机只支持自备的 Minecraft Java 版，与远程控制分开。异地联机和电脑异地协助无需 Tailscale，使用 iroh 公共中继配对并尝试直连。中继限速，仅适合个人业余和开发测试，不保证可用。手机直连依赖 WebView2、WebRTC 和公共配对服务，不提供 TURN 中继。只有手机兼容入口需要 Tailscale。

### 画质与验证

支持条件合适时最高 3840 × 2160、60 帧/秒。直连并支持硬件编解码时，可在工具栏选择 4K。设备不支持或经电脑公共中继时使用 JPEG。实际体验受主屏分辨率、显卡、驱动、网络及画面变化影响。

本机两个进程经公网配对后直连，动态 4K 合成画面连续 3,600 帧均提交显示，平均 60.00 帧/秒，视频载荷约 38 Mbps。WebView2 与同机 Edge 模拟手机视口直连，4K 合成画面两轮各统计 600 帧，平均绘制 59.59 和 59.32 帧/秒。以上是合成画面测试。已在本机用原版 Java 26.2 的局域网发现组件识别到模拟世界。公网配对过程中曾有一次校验失败，重新邀请后通过。真实两地电脑进世界、真机手机操作、真实桌面帧率和端到端操作延迟仍待实测。

发布者 MC-林一格　·　反馈 [hamburgerJimmy@outlook.com](mailto:hamburgerJimmy@outlook.com)

非 Minecraft 官方产品，未经 Mojang 或 Microsoft 批准，与二者无关联。

## 历史版本

### 云桥协助 v0.6.0 · Windows 免费测试版

[下载网站](https://yaohanbo1-hue.github.io/YunQiao/)　·　[双端图文教程](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md)　·　[隐私与网络说明](https://github.com/yaohanbo1-hue/YunQiao/blob/main/PRIVACY.md)

#### 选一个文件下载

- [下载安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.6.0/YunQiao-Setup.exe)　双击安装，提供开始菜单入口。
- [下载免安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.6.0/YunQiao.exe)　单个 EXE，双击使用。
- [下载便携压缩包](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.6.0/YunQiao-Portable-0.6.0.zip)　解压后运行，附离线说明。
- [下载 SHA-256 校验清单](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.6.0/SHA256.txt)　校验同名文件。

适用于 **Windows 10 / 11 x64，.NET Framework 4.8 或更高版本**。当前为未签名测试版。请保留系统防护，检查来源和文件完整性。GitHub 自动生成的 Source code 归档不含可运行的主程序。

#### v0.6.0 · 手机扫码直连电脑

**手机无需安装云桥或 Tailscale。** 电脑上需要 Microsoft Edge WebView2 运行时，两端需联网。手机协助免费，授权后不限时，机主每次都要在场确认。

1. 电脑点「手机触控 → 生成直连邀请」。手机系统相机扫码，或由机主私发完整链接。
2. 用手机系统浏览器点「申请连接」。通话核对六位数字后，机主选「仅观看」或「允许控制」。不要公开邀请、核对码和屏幕内容。
3. 双指缩放和平移，横屏查看大图。获得控制后，轻点左击，按住再拖动。可右击、滚动和使用常用键，也能逐个发送 A–Z、0–9 按键。输入由电脑的输入法和键盘布局决定，不同步剪贴板。
4. 手机点「断开」或机主点「停止共享」。只收回控制仍会共享画面。手机页面失去焦点、进入后台或画面传输超时会断开。

##### 画质与连接

- 手机查看器提供「流畅」「均衡」「清晰」「4K」，显示实际接收尺寸、格式和画面帧率。直连时电脑支持 H.264 硬件编码、浏览器支持相应 WebCodecs 解码，动态画面目标最高 **3840 × 2160、每秒 60 帧**。手机上的「H.264」表示视频格式，是否硬解由设备和浏览器决定。不兼容时回退 JPEG。低分辨率主屏不会被放大传成 4K。
- 同机 WebView2 主机与 Edge 的 844 × 390 模拟手机视口直连，4K 合成画面约 59 FPS。真实桌面、跨网和手机真机表现仍待验证。
- GitHub Pages 托管查看页。PeerJS Cloud 配对，Cloudflare 和 Google 提供 STUN。相关服务可见网络地址，配对服务可见协商信息。链接片段中的一次性密钥不发送给配对服务，验证绑定 DTLS 指纹。画面与输入走 WebRTC 直连，无 TURN 或其他公网中继。
- 穿透失败可改用「Tailscale 兼容模式」。两端通过可信 Tailscale 网络互通后点「刷新 → 生成兼容邀请」。支持 4K JPEG，每秒最多请求约 30 帧。画面和操作分开发送。请勿将 TCP 47257 转发到公网。
- 电脑远程协助保留低延迟硬件加速，减轻关键帧引起的卡顿。拒绝授权时，查看端会提示确认结果。
- MC 连接优先采用手动拖入的实例。检测到多个世界或已有不同端口时，点「选择端口」按游戏内数字选择。迟到的自动检测不会覆盖手填值。
- 「我的电脑」可以选择局域网或 Tailscale 地址，复制给同一可信网络中的设备。

[手机图文教程](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md#手机触控) · [上一版 v0.5.0](https://github.com/yaohanbo1-hue/YunQiao/releases/tag/v0.5.0) · [反馈问题](https://github.com/yaohanbo1-hue/YunQiao/issues/new/choose)

---

### 云桥协助 v0.5.0 · Windows 免费测试版

[下载网站](https://yaohanbo1-hue.github.io/YunQiao/)　·　[双端图文教程](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md)　·　[隐私与网络说明](https://github.com/yaohanbo1-hue/YunQiao/blob/main/PRIVACY.md)

#### 选一个文件下载

- [下载安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/YunQiao-Setup.exe)　双击安装，提供开始菜单入口。
- [下载免安装版](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/YunQiao.exe)　单个 EXE，双击使用。
- [下载便携压缩包](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/YunQiao-Portable-0.5.0.zip)　解压后运行，附离线说明。
- [下载 SHA-256 校验清单](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.5.0/SHA256.txt)　校验同名文件。

适用于 **Windows 10 / 11 x64，.NET Framework 4.8 或更高版本**。当前为未签名测试版。请保留系统防护，检查来源和文件完整性。GitHub 自动生成的 Source code 归档不含可运行的主程序。

#### v0.5.0 · 电脑协助新增低延迟硬件加速

**免费，授权后不限时。** 两台 Windows x64 电脑都更新到 v0.5.0，重新邀请并由机主授权。查看方在工具栏选择 **4K**。局域网直连和异地直连会自动尝试 H.264 硬件加速，默认画质仍为「均衡」。

- 动态画面的目标上限为 **3840 × 2160、每秒 60 帧**。1080p 主屏不会放大到 4K。静止时减少重复传输。实际帧率和延迟取决于主屏刷新率、显卡、驱动、画面和网络。
- 左上角显示格式、接收分辨率和 FPS。「H.264 硬解」表示硬件解码已启用。机主需支持硬件编码，查看方需支持硬件解码。连接经公共中继、使用旧版、主屏旋转或尺寸超限、硬件不兼容时使用 JPEG。卡顿时可降低画质。
- 仅观看也能用 4K。机主点「收回控制」后画面仍在共享，点「停止共享」才会结束。双方需全程在场。锁屏、休眠或网络超时会中断协助，恢复后请重新邀请。
- 仅影响云桥电脑远程协助。首次尝试硬件加速时，云桥在本机解压并校验内置视频组件。双机异地 4K 的实际帧率和操作延迟仍待验证。

[查看新版画质设置](https://github.com/yaohanbo1-hue/YunQiao/blob/main/GUIDE.md#查看小字和切换画质) · [上一版 v0.4.2](https://github.com/yaohanbo1-hue/YunQiao/releases/tag/v0.4.2) · [反馈问题](https://github.com/yaohanbo1-hue/YunQiao/issues/new/choose)

---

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
