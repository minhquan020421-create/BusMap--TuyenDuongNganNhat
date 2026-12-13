'use strict'
const $ = (s, root=document)=>root.querySelector(s)
const all = (s, root=document)=>Array.from(root.querySelectorAll(s))
const page = document.body.dataset.page
const params = new URLSearchParams(location.search)
const id = params.get('id')
const app = $('#app')
const nav = {index:'Trang chủ',directions:'Tìm đường',routes:'Tuyến xe',nearby:'Trạm gần đây',guide:'Cẩm nang',news:'Tin tức',destinations:'Địa điểm',about:'Giới thiệu'}
const parentPage = ({'route-detail':'routes','guide-detail':'guide','news-detail':'news','destination-detail':'destinations'})[page] || page
const esc = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const icon = name => `<svg aria-hidden="true" class="br-icon"><use href="#i-${name}"/></svg>`
const arrow = icon('arrow-right')
const line = (text)=>`<div class="eyebrow">${text}</div>`
const tag = text=>`<span class="tag">${text}</span>`
const link = (href,text,style='')=>`<a data-ripple class="br-btn ${style}" href="${esc(href)}">${text} ${arrow}</a>`
const hero = (key,content,style='')=>`<section class="hero ${style}">${photo(key,true)}<div class="curve"></div><div class="copy">${content}</div></section>`
const pictures = {
  day:'buses/bus-150-day', blue:'buses/bus-52-day', rear:'buses/bus-urban-rear', city:'buses/bus-30-day',
  sunset:'buses/bus-riverside-sunset', gold:'buses/electric-bus-golden', network:'news/urban-network',
  landmark:'destinations/landmark-81-preview', post:'destinations/post-office-preview', palace:'destinations/independence-palace-preview'
}
function photo(key, eager=false, alt=''){
  return `<img class="photo ${key}" src="assets/images/${pictures[key]}.webp" alt="${esc(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
}
document.addEventListener('error',e=>{
  if(e.target.matches?.('img.photo')) e.target.outerHTML=`<div class="photo unavailable">${icon('bus')} Ảnh chưa có</div>`
},true)
function breadcrumbs(key,title){
  return `<nav class="crumb" aria-label="Đường dẫn"><a href="index.html" aria-label="Trang chủ">${icon('home')}</a> › <a href="${key}.html">${nav[key]}</a> › <span aria-current="page">${esc(title)}</span></nav>`
}
function empty(text,href,action){
  return `<div class="empty">${icon('info')}<p>${esc(text)}</p>${link(href,action)}</div>`
}
const missing = ()=>empty('Không tìm thấy nội dung này.',parentPage+'.html','Quay lại '+nav[parentPage])
const waitText = 'Chức năng đang chờ tích hợp.'
const skeleton = '<div class="br-skeleton" role="status" aria-label="Đang tải"></div>'
const mapBox=()=>`<section id="map" aria-label="Vùng bản đồ"><div class="waiting">${icon('map')}<strong>Bản đồ</strong><span>Chờ tích hợp</span></div></section>`
const modal = (key,title,content)=>`<dialog id="${key}" aria-labelledby="${key}Title"><div class="row"><h2 id="${key}Title">${title}</h2><button class="circle" aria-label="Đóng" data-close>${icon('x')}</button></div>${content}</dialog>`
function shell(){
  $('#header').innerHTML=`<a href="index.html" class="brand"><img width="280" height="48" src="assets/logos/bus-route-dark.svg" alt="BUS ROUTE"></a>
  <nav id="menu" aria-label="Điều hướng chính">${Object.entries(nav).map(([key,name])=>`<a href="${key}.html" ${key===parentPage?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
  <div class="tools"><button data-theme-toggle>${icon('sun')}${icon('moon')}</button>
  <button class="circle" aria-label="Cài đặt giao diện" data-open="settings">${icon('user')}</button>
  <button id="burger" aria-controls="menu" aria-expanded="false" aria-label="Menu">${icon('menu')}</button></div>`
  $('#footer').innerHTML=`<strong>BUS ROUTE</strong><span>Đồ án Lý thuyết đồ thị · TP. Hồ Chí Minh</span><a href="about.html">Giới thiệu dự án</a><button data-open="settings">${icon('settings')} Cài đặt</button>`
  document.body.insertAdjacentHTML('beforeend',modal('settings','Cài đặt giao diện',`
    <label class="row">Âm thanh tương tác <input type="checkbox" data-sound-toggle></label>
    <label class="row">Âm lượng <output id="percent"></output><input type="range" min="0" max="1" step=".01" data-volume></label>
    <p>Trình duyệt chỉ lưu giao diện, âm thanh và âm lượng trên thiết bị này.</p>`))
}
let timer
function toast(message){
  const bar=$('#notice')
  bar.textContent=message
  playSound('notification')
  bar.className='br-toast'
  clearTimeout(timer)
  timer=setTimeout(()=>{bar.textContent='';bar.className=''},3600)
}
function comments(review=false){
  return modal('comments',review?'Đánh giá tuyến xe':'Góp ý cho BUS ROUTE',`<form id="commentForm">
    ${review?`<fieldset><legend>Số sao</legend>${[1,2,3,4,5].map(n=>`<label><input required type="radio" name="stars" value="${n}" aria-label="${n} sao">${icon('star')}</label>`).join('')}</fieldset>`:''}
    <label>${review?'Nhận xét (tùy chọn)':'Nội dung góp ý'}<textarea class="br-input" rows="4" maxlength="1000" name="content" ${review?'':'required'}></textarea></label>
    <p role="status"></p><button data-ripple class="br-btn">Gửi ${review?'đánh giá':'góp ý'}</button></form>`)
}
// Hooks are supplied by the host. Only explicit confirmations indicate success.
const hooks=window.BusRouteHooks || {}
async function submitComment(e){
  e.preventDefault()
  const form=e.target, message=$('[role=status]',form), button=$('button',form)
  const data=new FormData(form), content=data.get('content').trim(), stars=Number(data.get('stars'))
  if(!content&&!stars){message.textContent='Vui lòng nhập góp ý.';return}
  const handler=stars?hooks.onReview:hooks.onFeedback
  if(!handler){message.textContent=waitText;return}
  button.disabled=true
  message.textContent='Đang gửi…'
  try{
    const result=await handler(stars?{routeId:id,stars,content}:{content})
    if(result?.status!=='success')throw Error()
    form.reset()
    message.textContent='Đã gửi. Cảm ơn bạn!'
    playSound('success')
  }catch{ message.textContent='Chưa gửi được. Vui lòng thử lại.';playSound('error') }
  finally{button.disabled=false}
}
function bindShell(){
  initUI()
  all('.field').forEach(el=>el.addEventListener('click',e=>{if(!e.target.closest('button'))$('input',el)?.focus()}))
  const burger=$('#burger')
  function menu(open){
    burger.setAttribute('aria-expanded',String(open))
    $('#menu').classList.toggle('open',open)
  }
  burger.onclick=()=>{
    const open=burger.getAttribute('aria-expanded')!=='true'
    menu(open)
    if(open)$('#menu a').focus()
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&$('#menu').classList.contains('open')){menu(false);burger.focus()}
  })
  document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menu(false)})
  document.addEventListener('click',e=>{
    if(!e.target.closest('#burger'))menu(false)
    const key=e.target.closest('[data-open]')?.dataset.open
    if(key){
      const dialog=document.getElementById(key)
      const status=$('[role=status]',dialog)
      if(status&&!$('button:disabled',dialog))status.textContent=''
      dialog.showModal()
    }
    if(e.target.closest('[data-close]'))e.target.closest('dialog').close()
    if(e.target.closest('a[href]'))playSound('transition')
  })
  document.addEventListener('br:theme',e=>hooks.onThemeChange?.(e.detail.theme))
  const slider=$('[data-volume]')
  const label=()=>$('#percent').textContent=Math.round(slider.value*100)+'%'
  label()
  slider.addEventListener('input',label)
  $('#commentForm')?.addEventListener('submit',submitComment)
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return
  let lastHover=0
  document.addEventListener('pointerover',e=>{
    if(e.isTrusted&&navigator.userActivation?.hasBeenActive&&e.target.matches('#menu a')&&performance.now()-lastHover>500){
      playSound('hover');lastHover=performance.now()
    }
  })
  for(const el of all('.parallax, .magnetic')){
    let frame
    const target=$('.photo',el)||el
    const range=el===target?6:26
    el.onpointermove=e=>{
      if(reduced()||e.pointerType==='touch')return
      cancelAnimationFrame(frame)
      frame=requestAnimationFrame(()=>{
        const r=el.getBoundingClientRect()
        target.style.translate=`${((e.clientX-r.left)/r.width-.5)*range}px ${((e.clientY-r.top)/r.height-.5)*range}px`
      })
    }
    el.onpointerleave=()=>{cancelAnimationFrame(frame);target.style.translate=''}
  }
}
