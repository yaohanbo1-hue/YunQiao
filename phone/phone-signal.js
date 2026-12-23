// One invitation, one WebRTC data channel. The public PeerServer handles
// discovery only. Authenticate the negotiated DTLS fingerprints locally before
// any prompt. No screen capture or input APIs are requested from the browser.
(() => {
'use strict';
const bytes = text => new TextEncoder().encode(text);
const hex = b => Array.from(new Uint8Array(b), x=>x.toString(16).padStart(2,'0')).join('');
const fingerprint = sdp => {
  const match = /^a=fingerprint:sha-256 ((?:[0-9A-F]{2}:){31}[0-9A-F]{2})\r?$/im.exec(sdp);
  if(!match) throw Error('missing DTLS fingerprint');
  return match[1].toUpperCase();
};
const pack = a => btoa(String.fromCharCode(...new Uint8Array(a)));
const decode = s => Uint8Array.from(atob(s), c=>c.charCodeAt(0));
window.YQSignal = function(ticket, host, events) {
  let peer, link, connected=false, done=false, confirmed=false, checking=false, last=performance.now(), timer, timeout;
  const failure = text => { if(!done){quit();events.fail(text);} };
  const quit = () => {
    if(done)return;
    done=true;
    clearTimeout(timeout);clearInterval(timer);
    try { if(link)link.close(); } catch(_){}
    try { if(peer)peer.destroy(); } catch(_){}
    peer=link=null;
  };
  function send(data) {
    if(done||!confirmed||!link||!link.open)return false;
    try { link.dataChannel.send(data);return true; }
    catch(_) { failure('手机直连已中断，请重新邀请。');return false; }
  }
  const full = () => !link || !link.open || link.dataChannel.bufferedAmount>12*1024*1024;
  const setup=async()=>{
    if(!/^P6-[A-Za-z0-9_-]{43}$/.test(ticket)||!window.isSecureContext||!window.crypto?.subtle||!window.RTCPeerConnection)
      throw Error('secure browser required');
    const secret=decode(ticket.slice(3).replace(/-/g,'+').replace(/_/g,'/')+'=');
    ticket='';
    const target='yq6'+hex((await crypto.subtle.digest('SHA-256',secret)).slice(0,16));
    const key=await crypto.subtle.importKey('raw',secret,{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
    secret.fill(0);
    if(done)return;
    const id=host ? target : 'yqm'+hex(crypto.getRandomValues(new Uint8Array(16)));
    const options={
      host:'0.peerjs.com',secure:true,port:443,path:'/',debug:0,
      config:{iceServers:[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}],iceCandidatePoolSize:0}
    };
    const attach = conn => {
      if(done||link||conn.serialization!=='raw'||conn.label!=='yunqiao-phone-6'){conn.close();return;}
      link=conn;
      let context, awaitingReady=false;
      const proof = role => bytes('YunQiao/6|'+role+'|'+context);
      async function sign(role){
        const mac=await crypto.subtle.sign('HMAC',key,proof(role));
        if(!done)conn.dataChannel.send('auth:'+pack(mac));
      }
      conn.on('open',async()=>{
        if(done)return;
        try{
          const pc=conn.peerConnection;
          const local=fingerprint(pc.localDescription.sdp),remote=fingerprint(pc.remoteDescription.sdp);
          context=host ? local+'|'+remote : remote+'|'+local;
          if(!host)await sign('viewer');
        }catch(_){failure('手机直连校验失败，请重新生成邀请。');}
      });
      conn.on('data',async data=>{
        if(done)return;
        try{
          if(!confirmed){
            if(host&&awaitingReady){
              if(data!=='authenticated')throw Error();
              awaitingReady=false;
            }else{
              if(checking||!context||typeof data!=='string'||!/^auth:[A-Za-z0-9+/]{43}=$/.test(data))throw Error();
              checking=true;
              if(!(await crypto.subtle.verify('HMAC',key,decode(data.slice(5)),proof(host?'viewer':'host'))))throw Error();
              if(done)return;
              if(host){
                await sign('host');
                awaitingReady=true;
                return;
              }
              // Wait for the viewer's async WebCrypto verification before
              // the host is allowed to send a code or start the heartbeat.
              conn.dataChannel.send('authenticated');
            }
            if(done)return;
            confirmed=true;
            clearTimeout(timeout);
            if(!peer.disconnected)peer.disconnect();
            last=performance.now();
            timer=setInterval(()=>{
              if(performance.now()-last>8000)return failure('手机直连没有响应，请重新邀请。');
              send('ping');
            },1250);
            events.open();
            return;
          }
          last=performance.now();
          if(data==='ping'){send('pong');return;}
          if(data==='pong')return;
          if(data==='bye'){failure('对方已结束本次连接。');return;}
          events.data(data);
        }catch(_){failure('连接数据校验失败，已断开。');}
      });
      conn.on('close',()=>failure('连接已关闭，请重新邀请。'));
      conn.on('error',()=>failure('直连失败，可切换 Tailscale 兼容模式。'));
      clearTimeout(timeout);
      timeout=setTimeout(()=>failure('当前网络无法直连，可改用 Tailscale 兼容模式。'),24000);
    };
    peer=new Peer(id,options);
    peer.on('open',()=>{
      if(done||connected)return;
      connected=true;
      if(host){clearTimeout(timeout);events.ready();}
      else attach(peer.connect(target,{label:'yunqiao-phone-6',serialization:'raw',reliable:true}));
    });
    peer.on('connection',conn=>{if(host)attach(conn);else conn.close();});
    peer.on('call',call=>call.close());
    peer.on('disconnected',()=>{if(!confirmed&&!done)failure('配对服务已断开，请重新邀请。');});
    peer.on('error',e=>{
      if(confirmed||done)return;
      failure(e.type==='peer-unavailable'?'邀请失效或电脑已离线，请重新扫码。':'暂时无法配对，可稍后重试或改用 Tailscale。');
    });
  };
  timeout=setTimeout(()=>failure('无法连接配对服务，请检查网络或改用兼容模式。'),20000);
  setup().catch(()=>failure('请用新版系统浏览器打开完整的手机邀请。'));
  return {send,full,close(){if(confirmed)send('bye');quit();}};
};
})();
