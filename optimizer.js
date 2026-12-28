// Pure utilities for Image Batch Optimizer. SPDX-License-Identifier: MIT
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ImageTools=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{
  function dimensions(width,height,maxWidth,maxHeight,upscale=false){
    if(![width,height,maxWidth,maxHeight].every(n=>Number.isFinite(n)&&n>0))throw Error('Dimensions must be positive.');
    const ratio=Math.min(maxWidth/width,maxHeight/height,upscale?Infinity:1);return {width:Math.max(1,Math.round(width*ratio)),height:Math.max(1,Math.round(height*ratio))};
  }
  function name(file,ext){return (file.replace(/\.[^.]+$/,'').replace(/[^a-zA-Z0-9_\-.]+/g,'-').replace(/^[.\-]+|[.\-]+$/g,'')||'image')+'-optimized.'+ext}
  function uniqueNames(names){const used=new Set;return names.map(x=>{let n=x,i=2;const dot=x.lastIndexOf('.'),stem=dot<0?x:x.slice(0,dot),ext=dot<0?'':x.slice(dot);while(used.has(n.toLowerCase()))n=stem+'-'+i+++ext;used.add(n.toLowerCase());return n})}
  function formatBytes(n){return n>=1048576?(n/1048576).toFixed(2)+' MB':n>=1024?(n/1024).toFixed(n>=10240?0:1)+' KB':n+' B'}
  function crc32(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}
  // ZIP32, uncompressed storage. Images are already compressed.
  function zip(entries){
    if(entries.length>65535)throw Error('Too many files for ZIP32.');let offset=0,central=[];const parts=[],enc=new TextEncoder;
    for(const entry of entries){const n=enc.encode(entry.name),b=new Uint8Array(entry.bytes),crc=crc32(b),h=new Uint8Array(30+n.length),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x0800,true);v.setUint16(12,0x0021,true);v.setUint32(14,crc,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);h.set(n,30);parts.push(h,b);
      const c=new Uint8Array(46+n.length),cv=new DataView(c.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x0800,true);cv.setUint16(14,0x0021,true);cv.setUint32(16,crc,true);cv.setUint32(20,b.length,true);cv.setUint32(24,b.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);c.set(n,46);central.push(c);offset+=h.length+b.length;if(offset>0xffffffff)throw Error('ZIP exceeds 4 GB');
    }
    const size=central.reduce((n,c)=>n+c.length,0),e=new Uint8Array(22),ev=new DataView(e.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,entries.length,true);ev.setUint16(10,entries.length,true);ev.setUint32(12,size,true);ev.setUint32(16,offset,true);return new Blob([...parts,...central,e],{type:'application/zip'});
  }
  return {dimensions,name,uniqueNames,formatBytes,crc32,zip};
});
