'use strict';
const tours = {
  mc: [
    ['mc','房主 · 开放世界并生成邀请','进入单人世界，按 Esc 选择「对局域网开放」，新版可到「世界选项」中开启。打开云桥的「更多连接」，选对游戏实例，检测并核对端口，再生成 MC 邀请。'],
    ['library','双方 · 确认游戏实例','点「游戏实例」，按名称、版本或加载器搜索。也能拖入启动器使用的游戏文件夹。整合包通常有独立目录，别只看模组数量。'],
    ['join','好友 · 粘贴邀请','房主私发 MC3- 开头的完整邀请。好友在 5 分钟内打开「加入世界」，选择对应实例，粘贴邀请后点「检查并加入」。全程不需要开启远程协助。'],
    ['review','双方 · 核对数字和模组','通话核对六位数字，检查版本、加载器和模组差异。拿不准时先取消，统一整合包再邀请。确认无误后，房主点「允许加入」，好友点「继续连接」。'],
    ['playing','好友 · 进入好友的世界','启动选好的 Java 版实例，在「多人游戏」找「云桥 · 好友的世界」。没显示时，用云桥给出的本机地址直接连接。结束时断开云桥，房主再关闭世界的局域网开放。']
  ],
  remote: [
    ['remote','机主 · 生成协助邀请','双方都打开「远程协助」。机主先关闭敏感窗口和通知，再选「异地协助」，生成 YQ2- 一次性邀请。只发给信任的人。'],
    ['remote','协助方 · 请求连接','在「协助他人」中粘贴完整邀请，点「请求连接」。通过语音和机主核对六位数字。数字不一致请立即取消。'],
    ['confirm','机主 · 明确选择权限','在 60 秒内核对、勾选并选择「仅观看」或「允许控制」。两种都会分享整个主屏幕。第一次建议仅观看，需要操作再重新邀请授权。'],
    ['uhd','协助方 · 选 4K 看帧率','两端使用 v0.5.0，点「4K」。直连时自动尝试硬件加速，目标最高 4K 60 帧。左上角显示格式、接收尺寸和 FPS。经中继或硬件不兼容时使用 JPEG。点「原大」看小字。'],
    ['remote','双方 · 结束协助','电脑协助免费，授权后不限时。机主点「收回控制」后对方仍能观看，点「停止共享」才会结束。协助方也能断开，再次连接须重新授权。']
  ],
  more: [
    ['phone','手机触控','电脑和手机需要通过 Tailscale 互通。进「手机触控」生成扫码邀请，在手机浏览器里申请连接，通话核对数字后由机主选择权限。'],
    ['pc','我的电脑','这是 Windows 远程桌面的入口。目标主机需支持远程桌面且已授权你的账户。只在可信私网使用，密码只在 Windows 登录窗口输入。'],
    ['stream','游戏串流','运行游戏的电脑需要 Sunshine，操作设备需要 Moonlight。按应用各自的流程安装和配对。云桥只提供入口，不内置这两个程序。']
  ]
};
const byId = id => document.getElementById(id);
const page = document.documentElement;
const theme = byId('theme'), shot = byId('shot'), zoom = byId('zoom');
const dialog = document.querySelector('dialog');
let section='mc', index=0;
function dark(){return page.dataset.theme==='dark'}
function showStep(i){
  index=i;
  const [image, title] = tours[section][i];
  document.querySelectorAll('.step').forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
  shot.src='assets/'+image+(dark()?'-dark':'')+'.png?v=0.5.0';
  shot.alt=title+'，模拟界面';
  byId('caption').textContent=title;
  theme.setAttribute('aria-label',dark()?'切换到浅色':'切换到深色');
  theme.title=theme.getAttribute('aria-label');
}
function showMode(mode){
  section=mode;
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
showMode('mc');

