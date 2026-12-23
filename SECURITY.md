# 安全反馈与下载核验

## 私下报告安全问题

如果涉及身份核对、权限异常、隐私泄露、软件包被篡改或其他安全风险，请勿在公开 Issue、B 站评论或群聊中披露细节。请直接联系发布者 MC-林一格。

**[发送安全反馈邮件](mailto:hamburgerJimmy@outlook.com?subject=YunQiao%20Security)**　hamburgerJimmy@outlook.com

建议以「云桥协助安全反馈」为主题，附上版本、Windows 版本、风险影响、发生的步骤和经脱敏的简短现象。请只报告自己有权使用的设备上发生的情况。无需提供远程控制权限。

**请勿发送**密码、令牌、邀请码、六位核对码、二维码、真实网络地址、私人文件、完整日志或未遮挡截图。普通使用问题可通过[反馈表](https://github.com/yaohanbo1-hue/YunQiao/issues/new/choose)提交。

## 出现可疑操作时

1. 尚未共享时选择拒绝。正在共享时点「停止共享」或关闭共享栏。只点「收回控制」仍会继续共享屏幕。
2. 如无法正常操作，请先断开网络，停止使用可疑程序或邀请。若涉及游戏，请同时关闭局域网开放。
3. 如果已经暴露密码或支付信息，请使用可信设备处理受影响的账号，并按需联系对应平台。

## 下载与支持范围

当前公开测试版为 **v0.4.1**，请双方都使用这一版。程序尚未进行数字签名，也未做独立安全审计。请从[本仓库的发布页](https://github.com/yaohanbo1-hue/YunQiao/releases/tag/v0.4.1)下载，并在运行前检查来源。

在下载目录打开 PowerShell，按实际文件名运行以下命令。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\YunQiao-Setup.exe'
```

将输出与发布页的 [SHA256.txt](https://github.com/yaohanbo1-hue/YunQiao/releases/download/v0.4.1/SHA256.txt) 同名条目比对。哈希用于检查内容一致性，无法替代数字签名。校验不符或系统报告风险时不要运行，请保留系统防护并联系发布者。

[隐私说明](./PRIVACY.md) · [完整教程](./GUIDE.md) · [返回仓库](./README.md)
