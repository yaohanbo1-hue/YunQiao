// HTTPS viewer. Pixel data travels over a direct WebRTC channel. WebCodecs
// consumes complete Annex B access units, with JPEG on less capable browsers.
(() => {
'use strict';
function dimensions(w,h) {
  return w>0 && h>0 && w<=3840 && h<=3840 && w*h<=3840*2160;
}
function sps(data) {
  for(let i=2;i+4<data.length;i++)if(data[i-2]===0&&data[i-1]===0&&data[i]===1&&(data[i+1]&31)===7)
    return 'avc1.'+Array.from(data.subarray(i+2,i+5),n=>n.toString(16).padStart(2,'0')).join('');
  return null;
}
function jpegSize(a){
  if(a[0]!==255||a[1]!==216)return false;
  for(let i=2;i+9<a.length;){
    if(a[i++]!==255)return false;
    while(a[i]===255)i++;
    let marker=a[i++],size=a[i]*256+a[i+1];
    if(size<2||i+size>a.length||marker===218)return false;
    if(marker===192||marker===193||marker===194)
      return size>=8&&dimensions(a[i+5]*256+a[i+6],a[i+3]*256+a[i+4]);
    i+=size;
  }
  return false;
}
window.PhoneLink={
  connect(ticket,ui) {
    let ended=false,code=false,granted=false,control=false,quality=1,videoFailed=false;
    let pending=null,offset=0,decoder=null,lastStamp=0,unshown=0,deadline;
    let generation=0,decoding=false,waiting=null,expectVideo=false,jpegCount=0;
    function closeDecoder(){
      clearTimeout(deadline);
      if(decoder&&decoder.state!=='closed')decoder.close();
      decoder=null;unshown=0;
    }
    function finish(reason){
      if(ended)return;
      ended=true;control=false;
      generation++;
      pending=waiting=null;
      closeDecoder();
      link.close();
      if(reason)ui.end(reason);
    }
    const fail=()=>finish('手机画面无法继续，请在电脑上重新邀请。');
    const link=YQSignal(ticket,false,{open(){},fail(reason){
      finish(code&&!granted?'电脑端未授权、已取消或网络中断。请重新扫码。':reason);
    },data:receive});
    ticket='';
    function send(s){if(!ended&&!link.send(s))fail();}
    function request(){
      let mode=quality;
      if(quality===3){
        if(!videoFailed&&typeof VideoDecoder==='function'&&typeof EncodedVideoChunk==='function')mode=4;
        else ui.notice('视频解码不可用，已切换至 JPEG。请查看实际分辨率。');
      }
      expectVideo=mode===4;
      jpegCount=0;
      send('q'+mode);
    }
    function fallback(){
      if(ended||videoFailed)return;
      videoFailed=true;expectVideo=false;closeDecoder();
      if(quality===3){
        ui.notice('当前设备无法流畅解码，已切回 JPEG。');
        send('q3');
      }
    }
    function present(image,format){
      const w=image.displayWidth||image.width,h=image.displayHeight||image.height;
      if(!dimensions(w,h))throw Error();
      if(!ended&&granted){
        if(format==='H.264')jpegCount=0;
        // Allow queued JPEGs from the previous preset to finish first.
        else if(expectVideo&&++jpegCount===4)
          ui.notice('电脑暂未启用 H.264，正在使用 JPEG。卡顿时可切换到清晰或均衡。');
        ui.frame(image,control,format);
      }
    }
    function avc(packet){
      if(quality!==3||videoFailed)return;
      if(packet.length<10)throw Error();
      const w=packet[1]|packet[2]<<8,h=packet[3]|packet[4]<<8;
      if(!dimensions(w,h)||((w|h)&1))throw Error();
      const data=packet.subarray(5);
      const codec=sps(data);
      try{
        if(!decoder){
          if(!codec)return;
          waiting=null;generation++;
          const current=new VideoDecoder({
            output(image){
              try{
                if(decoder!==current||ended)return;
                unshown=0;clearTimeout(deadline);
                if(image.displayWidth!==w||image.displayHeight!==h)throw Error();
                present(image,'H.264');
              }catch(_){fallback();}finally{image.close();}
            },
            error(){if(decoder===current)fallback();}
          });
          decoder=current;
          current.configure({codec,codedWidth:w,codedHeight:h,optimizeForLatency:true});
        }
        if(decoder.decodeQueueSize>8 || unshown>20){fallback();return;}
        if(!unshown++)deadline=setTimeout(fallback,1500);
        lastStamp=Math.max(lastStamp+1,Math.round(performance.now()*1000));
        decoder.decode(new EncodedVideoChunk({type:codec?'key':'delta',timestamp:lastStamp,data}));
      }catch(_){fallback();}
    }
    async function images(){
      if(decoding)return;
      decoding=true;
      try{
        while(!ended&&waiting){
          const packet=waiting;waiting=null;
          const epoch=generation,blob=new Blob([packet],{type:'image/jpeg'});
          let picture,url;
          try{
            if(typeof createImageBitmap==='function')picture=await createImageBitmap(blob);
            else{
              picture=new Image();url=URL.createObjectURL(blob);picture.src=url;await picture.decode();
            }
            if(!ended&&generation===epoch)present(picture,'JPEG');
          }finally{
            if(picture?.close)picture.close();
            if(url)URL.revokeObjectURL(url);
          }
        }
      }catch(_){fail();}finally{decoding=false;}
    }
    function restrict(){
      if(control){control=false;ui.permission(false);}
    }
    function receive(data){
      if(ended)return;
      if(typeof data==='string'){
        if(!code&&/^c\d{6}$/.test(data)){code=true;ui.code(data.slice(1));return;}
        if(!code)throw Error();
        if(/^p[01]$/.test(data)){
          if(granted){if(data==='p0')restrict();return;}
          granted=true;control=data==='p1';
          ui.permission(control);return;
        }
        if(!granted||pending||!/^f[01][1-9]\d{0,6}$/.test(data))throw Error();
        if(data[1]==='0')restrict();
        const n=Number(data.slice(2));
        if(n<10||n>8388608)throw Error();
        pending=new Uint8Array(n);offset=0;return;
      }
      if(!pending||!(data instanceof ArrayBuffer)||!data.byteLength||data.byteLength>16384||offset+data.byteLength>pending.length)
        throw Error();
      pending.set(new Uint8Array(data),offset);offset+=data.byteLength;
      if(offset!==pending.length)return;
      const packet=pending;pending=null;
      if(packet[0]===0x48)avc(packet);
      else{
        if(!jpegSize(packet))throw Error();
        if(decoder){closeDecoder();generation++;}
        waiting=packet;images();
      }
      send('ack');
    }
    return {
      quality(level){
        if(!granted||ended||!Number.isInteger(level)||level<0||level>3)return;
        if(level!==quality){quality=level;closeDecoder();waiting=null;generation++;request();}
      },
      input(data){
        if(!granted||!control||ended||!data.length||data.length>224||data.length%7)return;
        send('i'+btoa(String.fromCharCode(...data)));
      },
      stop(){finish(null);}
    };
  }
};
})();
