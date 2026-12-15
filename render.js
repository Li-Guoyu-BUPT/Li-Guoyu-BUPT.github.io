const c=window.SITE_CONTENT, p=c.profile
const get=id=>document.getElementById(id)
function add(parent,tag,text,cls){
  const n=document.createElement(tag)
  if(cls)n.className=cls
  if(text)n.textContent=text
  parent.append(n)
  return n
}
function link(parent,text,url){
  if(!/^(https?:|mailto:|#)/i.test(url))return add(parent,'span',text)
  const a=add(parent,'a',text)
  a.href=url
  return a
}
// Original lens illustration. No research data is plotted here.
function lens(){
  const cv=add(get('portrait'),'canvas')
  cv.width=cv.height=700
  cv.setAttribute('aria-hidden','true')
  const ctx=cv.getContext('2d')
  ctx.scale(3.5,3.5)
  ctx.fillStyle='#e5f2f7';ctx.fillRect(0,0,200,200)
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(128,54,19,0,7);ctx.fill()
  const {sin,cos,abs}=Math
  for(let i=0;i<4;i++){
    ctx.beginPath()
    for(let x=0;x<=200;x++){
      const y=95+i*17-0.0028*(x-100)**2+13*sin(x*.043+i*2)+5*cos(x*.12+i)+2*sin(x*.36)+sin(x*.81)
      ctx.lineTo(x,y)
    }
    ctx.lineTo(200,200);ctx.lineTo(0,200);ctx.closePath()
    ctx.fillStyle=['#b7d6e4','#80b3cf','#397fa8','#11436a'][i];ctx.fill()
  }
  for(let j=0;j<22;j++){
    ctx.beginPath()
    for(let x=0;x<=200;x++){
      const y=144+j*3.3+10*sin(x*.037+j*.13)-.0028*(x-100)**2
      ctx.lineTo(x,y)
    }
    ctx.strokeStyle='#a7dded';ctx.lineWidth=.5;ctx.stroke()
  }
  for(let i=-8;i<=8;i++){
    ctx.beginPath();ctx.moveTo(100+i*8,3)
    ctx.quadraticCurveTo(100+i*17,96,100+i*8,197)
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=.55;ctx.stroke()
  }
}
if(p.photo){const img=add(get('portrait'),'img');img.alt=p.name;img.onerror=()=>{img.remove();lens()};img.src=p.photo}else lens()
const bio=get('bio')
document.title=p.name+' | 3D Computer Vision'
add(bio,'h1',p.name)
add(bio,'p',p.chineseName,'cn').lang='zh'
add(bio,'p',p.role,'role')
link(bio,p.school,'https://www.bupt.edu.cn/')
add(bio,'p',p.location,'city')
const contact=add(bio,'div',null,'contact')
link(contact,'Email','mailto:'+p.email)
link(contact,'GitHub',p.github)
const nav=add(bio,'nav')
nav.setAttribute('aria-label','Sections')
function section(id,items){
  const s=get(id)
  if(!items?.length){s.hidden=true;return}
  add(s,'h2',c.headings[id])
  link(nav,c.headings[id],'#'+id)
  return s
}
function paragraph(s,t){
  const n=add(s,'p')
  for(const part of t.split(/(Beijing University of Posts and Telecommunications \(BUPT\)|3D computer vision|2\.775 points in Success|3\.075 points in Precision)/g)){
    if(part.endsWith('(BUPT)'))link(n,part,'https://www.bupt.edu.cn/')
    else if(/^(3D computer vision|[23]\.\d+ points in )/.test(part))add(n,'strong',part)
    else n.append(part)
  }
}
const about=section('about',c.about)
c.about.forEach(t=>paragraph(about,t))
if(about&&c.contactText)link(about,c.contactText,'mailto:'+p.email)
for(const [id,items] of [['news',c.news],['research',c.interests],['experience',c.experience],['honors',c.honors]]){
  const s=section(id,items)
  for(const item of items){
    const row=add(s,'article')
    if(item.date)add(row,'span',item.date,'date')
    const body=add(row,'div')
    if(item.title)add(body,'h3',item.title)
    if(item.affiliation)add(body,'p',item.affiliation,'affiliation')
    if(item.body)add(body,'p',item.body)
    if(item.result)paragraph(body,item.result)
  }
}
