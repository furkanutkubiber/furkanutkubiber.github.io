const $=s=>document.querySelector(s);
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText($('pre').textContent);this.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('pre'));getSelection().removeAllRanges();getSelection().addRange(r);this.textContent='Select Copy from your browser menu'}};
for(let i=0;i<9;i++){
$('#well').innerHTML+='<ellipse cx="32" cy="'+(9+i*4.5)+'" rx="'+(29-21*Math.sin(i*.32))+'" ry="6"/>';
$('#waves').innerHTML+='<path d="M1 '+(16+i*3)+' q9 -5 15 0 t14 -4 t14 3 t19 1" transform="rotate(-15 32 27)"/>';
}
const canvas=$('canvas'),ctx=canvas.getContext('2d'),{sin,cos,PI}=Math;
let angle=.36,drag=null;
function draw(){
const N=156,M=68,grid=[],faces=[];
function point(i,j){
let u=i*2*PI/N,v=j*2*PI/M,t=1.5*u+.36;
let a=.64*cos(v),b=.29*sin(v),r=1+a*cos(t)-b*sin(t),z=a*sin(t)+b*cos(t)+.27*sin(3*u+.5);
let x=r*cos(u+angle-.21),y=r*sin(u+angle-.21),h=y*.72-z*.694;
return [x*.96+h*.28,h*.96-x*.28,y*.694+z*.72]
}
for(let i=0;i<N;i++)grid.push(Array.from({length:M},(_,j)=>point(i,j)));
let minX=2,maxX=-2,minY=2,maxY=-2;
for(let i=0;i<N;i++)for(let j=0;j<M;j++){
let k=(j+1)%M,p=grid[i],q=grid[(i+1)%N],a=p[j],b=q[j],c=q[k],d=p[k];
minX=Math.min(minX,a[0]);minY=Math.min(minY,a[1]);maxX=Math.max(maxX,a[0]);maxY=Math.max(maxY,a[1]);
let ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
if(nz>0)faces.push([a,b,c,d,(a[2]+c[2])/2,(-.32*nx-.52*ny+.78*nz)/Math.hypot(nx,ny,nz)])
}
const s=Math.min(950/(maxX-minX),730/(maxY-minY));
ctx.setTransform(canvas.width/1000,0,0,canvas.width/1000,0,0);ctx.clearRect(0,0,1000,785);ctx.translate(500-s*(minX+maxX)/2,390-s*(minY+maxY)/2);
faces.sort((a,b)=>a[4]-b[4]);
for(let [a,b,c,d,z,l] of faces){
ctx.beginPath();ctx.moveTo(a[0]*s,a[1]*s);for(let v of [b,c,d])ctx.lineTo(v[0]*s,v[1]*s);ctx.closePath();
let light=Math.min(98,73+23*l+6*z);ctx.fillStyle='hsl(221,90%,'+light+'%)';ctx.fill();ctx.strokeStyle='hsl(224,80%,'+(33+10*l+4*z)+'%)';ctx.lineWidth=.95;ctx.stroke()
}}
new ResizeObserver(()=>{canvas.width=Math.round(canvas.clientWidth*Math.max(2,devicePixelRatio));canvas.height=Math.round(canvas.width/1.28);draw()}).observe(canvas);
canvas.onpointerdown=e=>{drag=[e.clientX,angle];canvas.setPointerCapture(e.pointerId)};
canvas.onlostpointercapture=()=>drag=null;
let frame;
canvas.onpointermove=e=>{if(drag){angle=drag[1]+(e.clientX-drag[0])*.009;cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)}};
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.16:.16;draw()}};
