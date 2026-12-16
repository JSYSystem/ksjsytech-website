const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const slides = [
  [$('h1').textContent, $('#intro').textContent],
  ['上位机软件定制开发','实时采集设备数据，连接生产监控、测试与质量追溯'],
  ['自动化系统集成与调试','从单机动作验证到整线联调，让设备按工艺协同运行']
]
let slide=0
all('.controls button').forEach((button,i)=>button.onclick=()=>{
  slide=(slide+(i?1:2))%3
  $('#home').className='slide'+slide
  $('h1').textContent=slides[slide][0]
  $('#intro').textContent=slides[slide][1]
  $('.controls b').textContent='0'+(slide+1)
  $('.controls span').style.setProperty('--progress',(slide+1)*100/3+'%')
})
function toggle(open){
  $('nav').classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>toggle(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function highlight(){
  const section=all('main section').filter(el=>el.getBoundingClientRect().top<=110).pop()
  all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+section?.id))
}
window.addEventListener('scroll',highlight)
highlight()

const modal=$('dialog')
function show(label,title,desc,extra){
  $('#content').innerHTML='<strong>'+label+'</strong><h2 id="title">'+title+'</h2><p>'+desc+'</p>'+extra
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target.closest('a[href="#contact"]'))modal.close()}
function detail(i){
  const [group,title,desc,page]=cases[i]
  show(group,title,desc,'<img alt="'+title+'项目实图" src="'+i+'.jpg"><a target="_blank" rel="noopener" href="products.pdf#page='+page+'">查看手册第 '+page+' 页 ↗</a>')
}
const services=[
  ['根据样品和检测要求选择相机与光源，配置定位、测量和缺陷检测流程。支持多工位视觉引导，将纠偏坐标发送给运动控制设备。',[0,8,13]],
  ['围绕设备操作流程定制监控界面，接入传感器和测试仪器。可按条码关联工位数据，提供历史查询、报表导出和 MES 对接。',[14,24,25]],
  ['梳理设备接口、动作顺序和异常处理要求，现场验证信号交互、工位节拍与数据上传流程。支持多设备调度和整线联调。',[17,22,28]]
]
all('.product').forEach((el,i)=>el.onclick=()=>{
  const [desc,indices]=services[i]
  show('产品与服务',el.querySelector('h3').textContent,desc,'<br><strong>相关案例</strong>'+indices.map(n=>'<a href="#cases" data-id="'+n+'">'+cases[n][1]+' →</a>').join(''))
  all('[data-id]').forEach(a=>a.onclick=e=>{e.preventDefault();detail(+a.dataset.id)})
})
let selected='全部', limit=6
const search=$('input')
function render(reset=true){
  if(reset)limit=6
  const words=search.value.trim().toLowerCase().split(/\s+/)
  const list=cases.map((row,i)=>({row,i})).filter(({row})=>
    (selected==='全部'||row[0]===selected)&&words.every(word=>row.slice(0,3).join('').toLowerCase().includes(word)))
  all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===selected))
  $('#count').textContent=list.length?'共 '+list.length+' 个案例':'未找到匹配案例，请更换关键词或选择全部行业。'
  $('#results').replaceChildren()
  list.slice(0,limit).forEach(({row,i})=>{
    const b=document.createElement('button')
    b.innerHTML='<span>'+row[0]+'</span>'+row[1]
    b.onclick=()=>detail(i)
    $('#results').append(b)
  })
  $('#more').hidden=list.length<=limit
}
for(const group of new Set(['全部',...cases.map(c=>c[0])])){
  const b=document.createElement('button')
  b.textContent=group
  b.onclick=()=>{selected=group;render()}
  $('#filters').append(b)
}
search.oninput=()=>render()
$('#more').onclick=()=>{limit+=6;render(false)}
render()
// Local browsers may open PDFs directly instead of honoring download.
if(location.protocol==='file:'){
  const link=$('.ghost')
  link.removeAttribute('download')
  link.target='_blank'
  link.rel='noopener'
  link.textContent='查看产品手册 ↗'
}
