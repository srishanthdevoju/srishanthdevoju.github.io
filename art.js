function render(canvas) {
  const ctx = canvas.getContext('2d'), w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = w * ratio; canvas.height = h * ratio;
  ctx.scale(ratio, ratio);
  function line(points, color, width = 1) {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.stroke();
  }
  if (canvas.id === 'wave') {
    // Project a twisted toroidal point cloud with depth-dependent shading.
    const points = [], scale = Math.min(w * .234, h * .318);
    for (let i=0;i<184;i++) for(let j=0;j<85;j++){
      const u=i*2*Math.PI/184, v=j*2*Math.PI/85, twist=v+2*u;
      const r=1.07+.53*Math.cos(v)*(1+.26*Math.cos(twist*3));
      const x=r*Math.cos(u), y=r*Math.sin(u), z=.56*Math.sin(v)+.44*Math.sin(2*u+.8);
      const yy=y*.65-z*.76, depth=y*.76+z*.65;
      points.push([w*.5+scale*(x*.95+yy*.31),h*.5+scale*(yy*.95-x*.31),depth]);
    }
    points.sort((a,b)=>a[2]-b[2]);
    for(const [x,y,z] of points){const k=(z+2)/4;ctx.fillStyle='hsl(264 51% '+(77-47*k)+'%)';ctx.beginPath();ctx.arc(x,y,Math.max(.52,scale*.0068)*(1+.4*k),0,Math.PI*2);ctx.fill()}
    return;
  }
  const kind=canvas.dataset.art;
  ctx.translate(w/2,h/2); const s=Math.max(w/380,h/180);ctx.scale(s,s);
  if(kind==='network'){
    const nodes=[[-183,34],[-140,-51],[-93,5],[-35,-42],[6,17],[58,-62],[108,-10],[151,45],[190,-45],[-45,79],[43,80]];
    nodes.forEach(([x,y],i)=>nodes.slice(i+1).forEach(([a,b])=>{if(Math.hypot(a-x,b-y)<116)line([[x,y],[a,b]],'#9985bb',1.4)}));
    nodes.forEach(([x,y],i)=>{ctx.fillStyle=i%3?'#8864b8':'#50356f';ctx.beginPath();ctx.arc(x,y,i%3?5:10,0,7);ctx.fill();ctx.strokeStyle='#f1eafd';ctx.lineWidth=3;ctx.stroke()});
  }else if(kind==='rail'){
    for(let i=0;i<4;i++){let shift=i*23-32;const route=[[-240,45+shift],[-100,45+shift],[-29,-26+shift],[65,-26+shift],[134,43+shift],[230,43+shift]];line(route,['#296450','#518f72','#84ad91','#458472'][i],5);route.slice(1,5).forEach(([x,y])=>{ctx.beginPath();ctx.fillStyle='#eff5ed';ctx.arc(x,y,5,0,7);ctx.fill();ctx.strokeStyle='#315d4e';ctx.lineWidth=2;ctx.stroke()})}
  }else{
    for(let i=-8;i<=8;i++)line([[i*5,-70],[i*70,110]],'#cb9e78');
    for(let i=0;i<8;i++){let y=-70+i*i*3;line([[-210,y],[210,y]],'#cda780')}
    for(const [x,y,width,height] of [[-87,-8,69,44],[43,-39,44,32],[98,30,85,54]]){ctx.fillStyle='#c98a5733';ctx.fillRect(x,y,width,height);ctx.strokeStyle='#8e4c29';ctx.lineWidth=2;ctx.strokeRect(x,y,width,height);ctx.fillStyle='#814b30';ctx.fillRect(x,y-5,width*.42,5)}
  }
}
for(const canvas of document.querySelectorAll('canvas'))new ResizeObserver(()=>render(canvas)).observe(canvas);
