'use strict';
const tours = {
  start: [
    ['center','选择入口或粘贴邀请','收到完整邀请后，在连接中心粘贴。云桥会隐藏内容并识别用途。确认来源再点「下一步」，不会自动连接。也能直接选择三张卡片发起邀请。'],
    ['check','先检查这台电脑','点「检查本机」，查看网络、手机直连组件、主屏尺寸和视频组件。检查不截屏，不连接外部服务。复制结果不含 IP、用户名、邀请或游戏目录。'],
    ['settings','设定常用画质和启动页','空闲时按 Ctrl + 逗号打开「设置与检查」。选常用入口、电脑查看默认画质，也可让手机二维码先遮住。控制权限每次单独确认。'],
    ['privacy','安全分享手机邀请','在「手机触控」里生成邀请。如果开启二维码遮挡，先避开镜头再点「显示二维码」。二维码、链接和核对数字都要保密。']
  ],
  mc: [
    ['mc','房主 · 开放世界并生成邀请','进入单人世界，按 Esc 选择「对局域网开放」，新版可到「世界选项」中开启。打开云桥的「MC 连接」，选对游戏实例，点「检测端口」。有多个世界时，按游戏里的数字选端口，再生成 MC 邀请。'],
    ['library','双方 · 确认游戏实例','点「游戏实例」，按名称、版本或加载器搜索。按 Ctrl + O 可多选目录，也可整组拖入。选中后按 Ctrl + D 可以收藏。下次可按收藏、最近使用或加载器筛选。'],
    ['tools','可选 · 先核对模组','各自选好实例，打开「模组工具」。一方点「导出我的清单」并私发给朋友，另一方点「导入对比」。云桥不会替你下载或更改模组。'],
    ['join','好友 · 粘贴邀请','房主私发 MC3- 开头的完整邀请。好友在 5 分钟内打开「加入世界」，选择对应实例，粘贴邀请后点「检查并加入」。全程不需要开启远程协助。'],
    ['review','双方 · 核对数字和模组','通话核对六位数字，检查版本、加载器和模组差异。拿不准时先取消，统一整合包再邀请。确认无误后，房主点「允许加入」，好友点「继续连接」。'],
    ['playing','好友 · 进入好友的世界','启动选好的 Java 版实例，在「多人游戏」找「云桥 · 好友的世界」。没显示时，用云桥给出的本机地址直接连接。结束时断开云桥，房主再关闭世界的局域网开放。']
  ],
  remote: [
    ['remote','机主 · 生成协助邀请','双方都打开「远程协助」。机主先关闭敏感窗口和通知，再选「异地协助」，生成 YQ2- 一次性邀请。只发给信任的人。'],
    ['remote','协助方 · 请求连接','在「协助他人」中粘贴完整邀请，点「请求连接」。通过语音和机主核对六位数字。数字不一致请立即取消。'],
    ['confirm','机主 · 明确选择权限','在 60 秒内核对、勾选并选择「仅观看」或「允许控制」。两种都会分享整个主屏幕。第一次建议仅观看，需要操作再重新邀请授权。'],
    ['uhd','协助方 · 选 4K 看帧率','两端使用 v1.0.0，点「4K」。直连时自动尝试硬件加速，目标最高 4K 60 帧。左上角显示格式、接收尺寸和 FPS。经中继或硬件不兼容时使用 JPEG。点「统计」看帧率和码率，点「原大」看小字。'],
    ['remote','双方 · 结束协助','电脑协助免费，授权后不限时。机主点「收回控制」后对方仍能观看，点「停止共享」才会结束。协助方也能断开，再次连接须重新授权。']
  ],
  phone: [
    ['phone','电脑 · 生成直连邀请','双方联网，电脑需有微软 Edge WebView2 运行时。关闭敏感窗口和通知，在「手机触控」点「生成直连邀请」。用相机扫码，或私发完整链接给可信的协助者。直连无需 Tailscale。'],
    ['phone-invite','手机 · 在浏览器申请','用系统浏览器打开完整邀请。核对直连地址是 https://yingji-ai.top/phone/ 再点「申请连接」。出现证书警告或 HTTP 请关闭页面。无需安装手机应用。'],
    ['phone-code','双方 · 核对六位数字','通话核对双方屏幕上的六位数字。数字不一致就取消。一致后，机主在 60 秒内选「仅观看」或「允许控制」。两者都会共享整个主屏幕。'],
    ['phone-control','手机 · 触控板与精确点按','轻点画面左击，按住看放大镜，移动可拖动。触控板滑动移指针，双指轻点右击、滑动滚动。画面上双指缩放。「常用键 → MC 按键」可点 E、F1、F5 等。'],
    ['phone-landscape','手机 · 横屏操作与暂停','横屏可点「触控板」切换指针模式。点「4K」看实际尺寸和 FPS。「暂停」仅停止手机输入，机主收回控制后只能观看。点「断开」结束共享，切到后台也会断开。']
  ],
  more: [
    ['pc','我的电脑','这是 Windows 远程桌面的入口。目标主机需支持远程桌面且已授权你的账户。可以在目标端选择局域网或 Tailscale 地址后复制。只在可信私网使用，密码只在 Windows 登录窗口输入。'],
    ['stream','游戏串流','运行游戏的电脑需要 Sunshine，操作设备需要 Moonlight。按应用各自的流程安装和配对。云桥只提供入口，不内置这两个程序。']
  ]
};
const byId = id => document.getElementById(id);
const page = document.documentElement;
const theme = byId('theme'), shot = byId('shot'), zoom = byId('zoom');
const dialog = document.querySelector('dialog');
let section='start', index=0;
function dark(){return page.dataset.theme==='dark'}
function showStep(i){
  index=i;
  const [image, title] = tours[section][i];
  document.querySelectorAll('.step').forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
  const paired=!['phone-invite','phone-landscape'].includes(image);
  byId('enlarge').classList.toggle('portrait',['phone-invite','phone-code','phone-control'].includes(image));
  shot.src='assets/'+image+(paired&&dark()?'-dark':'')+'.png?v=1.0.0-touch1';
  shot.alt=title+'，模拟界面';
  byId('caption').textContent=title;
  theme.setAttribute('aria-label',dark()?'切换到浅色':'切换到深色');
  theme.title=theme.getAttribute('aria-label');
}
function showMode(mode){
  section=mode;
  byId('practice').hidden=mode!=='phone';
  document.querySelectorAll('[data-mode]').forEach(el=>el.setAttribute('aria-pressed',String(mode===el.dataset.mode)));
  const steps=byId('steps');
  steps.replaceChildren();
  tours[mode].forEach(([,title,detail],i)=>{
    const button=document.createElement('button');
    button.type='button';button.className='step';button.setAttribute('aria-controls','shot');
    const number=document.createElement('span'),name=document.createElement('strong'),desc=document.createElement('span');
    number.textContent='0'+(i+1);number.className='number';name.textContent=title;
    desc.textContent=detail;desc.className='detail';
    button.append(number,name,desc);
    button.addEventListener('click',()=>showStep(i));
    steps.append(button);
  });
  showStep(0);
}
document.querySelectorAll('[data-mode]').forEach(el=>el.addEventListener('click',()=>showMode(el.dataset.mode)));
byId('enlarge').addEventListener('click',()=>{
  if(!dialog.showModal){window.open(shot.src,'_blank','noopener');return}
  zoom.src=shot.src;zoom.alt=shot.alt;dialog.showModal();
});
byId('close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
theme.addEventListener('click',()=>{
  page.dataset.theme=dark()?'light':'dark';
  try{localStorage.setItem('yunqiao-theme',page.dataset.theme)}catch(e){}
  showStep(index);
});
showMode('start');
