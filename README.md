<div align="center">
<img src="./assets/logo.png" alt="云桥标志" width="70">

# 云桥协助 · YunQiao

**邀请好友加入你的 Java 版单人世界，或在机主同意后，用手机或电脑帮忙操作桌面。**

Windows 10 / 11 x64　·　v1.0.0 免费版　·　MC-林一格 出品

<a href="https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao-Setup.exe"><img alt="下载安装版" src="./assets/setup.svg" width="182"></a>
<a href="https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao.exe"><img alt="下载免安装版" src="./assets/portable.svg" width="182"></a>

[下载官网 · yingji-ai.top](https://yingji-ai.top/)　·　[双端图文教程](./GUIDE.md)　·　[版本说明](https://github.com/yaohanbo1-hue/YunQiao/releases/tag/v1.0.0)　·　[常见问题](https://yingji-ai.top/#faq)

<img src="./assets/islands.png" width="540" alt="云桥插画，山间吊桥连接树岛与小屋">
</div>

## 下载与安装

电脑请用 **v1.0.0**，每台选一种即可，需要 .NET Framework 4.8 或更高版本。手机用系统浏览器，无需下载 EXE。

| 文件 | 大小 | 适合的场景 |
| --- | ---: | --- |
| [安装版 YunQiao-Setup.exe](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao-Setup.exe) | 14.42 MiB | 经常使用，添加开始菜单入口，仅当前 Windows 用户安装 |
| [免安装版 YunQiao.exe](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao.exe) | 14.32 MiB | 想先试一次，下载后直接打开 |
| [便携包 YunQiao-Portable-1.0.0.zip](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/YunQiao-Portable-1.0.0.zip) | 5.96 MiB | 附离线说明，完整解压后打开 YunQiao.exe |

退出旧版后运行安装包。识别到完整的原版安装时点「确认升级」，保留快捷方式与本机偏好。若安装信息异常或文件被改动，请先备份个人文件并按提示处理。便携版解压到新目录。GitHub 自动生成的 **Source code** 归档只有本仓库中的网站和文档，运行软件请选上面的文件。

> [!IMPORTANT]
> 当前版本未进行代码签名。请检查下载来源，按[校验步骤](./GUIDE.md#下载与安装)比对 [SHA256.txt](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v1.0.0/SHA256.txt)。遇到安全警告时保留系统防护，无法确认来源或校验不一致时不要运行。

## 第一次打开

先到「连接中心」。好友私发的 MC 或电脑协助邀请都能粘贴到同一个输入框，云桥会遮住内容并显示邀请类型。点「下一步」确认用途，仍需双方分别确认连接。手机链接请用手机浏览器打开。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/center-dark.png">
  <img src="./assets/center.png" alt="云桥协助连接中心，模拟截图" width="920">
</picture>

- **录屏前**　按 Ctrl + 逗号，勾选「生成手机邀请时先遮住二维码」。二维码、核对数字、路径、IP 和真实桌面都不要入镜。
- **找实例**　选中常用整合包后按 Ctrl + D，下次从「已收藏」里选。想在联机前核对，点「模组工具」导出清单，好友可以离线导入对比。
- **连接不顺利**　点「检查本机」查看网络、WebView2、主屏尺寸和视频组件状态。复制结果不含网络地址、用户名、邀请或实例路径。

## 用手机查看和操作电脑

1. 机主在「手机触控」点 **生成直连邀请**。手机相机扫码，或将完整链接私发给可信的协助者。两端需要联网，电脑需已安装 [Microsoft Edge WebView2 运行时](https://developer.microsoft.com/microsoft-edge/webview2/)。直连无需 Tailscale。
2. 手机系统浏览器点 **申请连接**，双方通话核对 6 位数字。机主选择「仅观看」或「允许控制」。免费，授权后不限时。每次都需机主在场确认。
3. 轻点画面左击，按住看放大镜，移动可拖动。在触控板滑动移指针，双指轻点右击、上下滑动滚动。在画面上双指缩放或平移。横屏没有独立触控板时可点「触控板」切换。点「常用键 → MC 按键」可逐个发 E、F1 或 F5 等单键。
4. 手机点「暂停」可防误触，仍会显示画面。机主收回控制后只能观看。手机点「断开」或机主点「停止共享」即可结束。手机浏览器离开前台也会断开。

**[先用模拟桌面练习手势](https://yingji-ai.top/practice.html)**。无需真实邀请，适合录屏演示。新版手机直连网页适配现有 Windows v1.0.0，内置的 Tailscale 兼容页面沿用旧版。扫码直连时核对地址为 `https://yingji-ai.top/phone/`，遇到 HTTP 或证书警告请关闭页面。

手机可点「4K」并查看实际尺寸、格式和 FPS。直连时，电脑支持 H.264 硬件编码且浏览器支持相应 WebCodecs 解码，动态画面目标最高 4K 60 帧。手机的「H.264」表示视频格式，是否硬解取决于设备和浏览器。不兼容时回退 JPEG。

[手机图文教程](./GUIDE.md#手机触控) · [直连失败时使用兼容模式](https://yingji-ai.top/manual.html#mobile)

## 电脑怎样开启 4K 低延迟协助？

**电脑远程协助免费，授权后不限时。** 两端升级到 v1.0.0，重新邀请并由机主授权。查看方点工具栏「4K」，在局域网直连或异地直连时，云桥会自动尝试 H.264 硬件加速。「仅观看」也可使用。

- **看状态**　左上角的「H.264 硬解」表示已启用硬件解码，旁边显示实际接收分辨率和 FPS。动态画面目标最高为 **3840 × 2160、每秒 60 帧**。1080p 主屏不会放大到 4K。静止时会减少重复传输。
- **看小字**　点「原大」按 1:1 像素查看，用滚动条或按住中键平移，点「适应」返回全图。
- **查看统计**　工具栏点「统计」可查看当前线路、接收码率、共享时长和近期显示帧率。码率的单位为 Mbps，不能用来判断操作延迟。
- **遇到卡顿**　实际帧率和延迟取决于显卡、驱动、屏幕和网络。经公共中继、使用旧版、主屏旋转或尺寸超限、硬件不兼容时使用 JPEG。可改用「清晰」「均衡」或「流畅」。

[查看 4K 设置与限制](./GUIDE.md#查看小字和切换画质) · [小字对比图](./assets/text-compare.png)

## 我和好友怎么联机？

**只玩游戏，打开「MC 连接」就够了。** 不需要开启远程控制、不用注册云桥账号，也不用另装 Tailscale。双方需要自己准备 Minecraft Java 版和可以进行多人游戏的账号。

| 房主 | 加入的好友 |
| --- | --- |
| 1. 打开单人世界，按 Esc 选择「对局域网开放」，记下聊天栏端口。新版可在「世界选项」里开启。 | 1. 打开云桥，在「加入世界」选择启动器实际使用的实例。 |
| 2. 在「创建邀请」选对实例，核对世界端口，生成并私发 MC3- 邀请。 | 2. 在 5 分钟内粘贴完整邀请，点「检查并加入」。 |
| 3. 通话核对六位数字，确认版本和模组差异无误后点「允许加入」。 | 3. 在自己的电脑上核对同样的信息，点「继续连接」。 |
| 4. 保持世界和云桥运行。结束时断开云桥并关掉游戏的局域网开放。 | 4. 启动选好的游戏实例，在「多人游戏」里找「云桥 · 好友的世界」。没有显示就使用云桥给出的本机地址直接连接。 |

[实例选哪个？](./GUIDE.md#选择游戏实例) · [缺少模组怎么办？](./GUIDE.md#核对模组) · [看不到世界怎么办？](./GUIDE.md#常见问题)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/mc-dark.png">
  <img src="./assets/mc.png" alt="云桥 MC 联机创建邀请页，使用模拟实例与端口" width="920">
</picture>

<details><summary>展开查看游戏实例库、模组核对和远程协助界面</summary>

以下均为模拟截图，图中端口、路径、核对码仅用于演示。

![搜索游戏实例](./assets/library.png)
![模组工具，导出本机清单或导入对比](./assets/tools.png)
![模组差异核对](./assets/review-dark.png)
![远程协助](./assets/remote.png)

</details>

## 远程协助怎么授权和停止？

1. 机主关掉私密窗口和通知，打开「远程协助 → 接受协助」，生成 YQ2- 一次性邀请，只私发给信任的人。
2. 协助方在「协助他人」粘贴邀请并请求连接。双方通过通话核对六位数字。数字不一致请立即取消。
3. 机主需在 60 秒内明确选择权限。**仅观看也会分享整个主屏幕**。选择「允许控制」后，协助方才可以操作鼠标和键盘。
4. 双方均可结束。机主点击「收回控制」后对方仍能观看，请点「停止共享」结束。双方都升级后，已授权的电脑异地协助没有固定时长限制。锁屏、休眠或掉线超时也会断开，再连需重新邀请。

不支持无人值守。不要向陌生人透露邀请码、确认码、密码、短信验证码或付款信息。[查看完整协助教程](./GUIDE.md#电脑远程协助)

## 其他入口

| 功能 | 使用条件 |
| --- | --- |
| [手机触控](https://yingji-ai.top/manual.html#mobile) | 优先扫码直连。若直连失败，可通过 Tailscale 生成兼容邀请，支持 4K JPEG，每秒最多请求约 30 帧 |
| [我的电脑](https://yingji-ai.top/manual.html#personal) | 使用 Windows 远程桌面登录已获授权的设备，目标设备须支持主机模式 |
| [游戏串流](https://yingji-ai.top/manual.html#games) | 另装 Sunshine 与 Moonlight，按各自流程配对 |
| 外观 | 侧栏底部切换浅色与深色，本机会记住选择 |

## 上手前请留意

- **连接范围**　当前 MC 邀请供一位好友使用。房主仍要保持游戏开启。局域网内的其他人可能通过游戏原有的入口加入。请备份存档，先在新建世界测试。
- **网络与隐私**　手机通过 PeerJS Cloud 配对，使用 WebRTC 直连，无 TURN 中继。电脑之间的 MC 和远程协助异地配对使用 [iroh 公共中继](https://docs.iroh.computer/iroh-services/relays/public)，连接后尝试直连。公共中继用于开发测试和个人业余使用，会限速且不保证始终可用。好友和中继可能看到 IP 地址。无需把远程桌面端口映射到公网。
- **模组兼容性**　双方交换版本、加载器及模组元数据与指纹，不自动传送或安装模组。检查不能保证所有配置兼容。
- **验证范围**　同一台电脑上完成过 Java 模拟世界发现、公网配对、双端授权与断开、合成画面和输入、升级与回滚测试。电脑和模拟手机端的 4K 合成画面测试均接近 60 帧/秒。两台真实电脑异地进入世界、4K 实际帧率与延迟、长期远控和手机真机操作仍待验证。本版未做独立安全审计。

## 反馈与许可

[普通问题和建议](https://github.com/yaohanbo1-hue/YunQiao/issues/new/choose) · [私下反馈安全问题](./SECURITY.md) · [隐私说明](./PRIVACY.md) · [第三方许可](./legal/)

发布者 **MC-林一格**　联系邮箱 [hamburgerJimmy@outlook.com](mailto:hamburgerJimmy@outlook.com)。请用打码的简短描述反馈，不要附带完整日志、邀请码或私人信息。

本仓库用于分发免费版、维护网站和使用文档。程序内可从「使用帮助 → 第三方许可」查看第三方许可。

云桥协助为独立工具，非 Minecraft 官方产品，未经 Mojang 或 Microsoft 批准，与二者无关联。
