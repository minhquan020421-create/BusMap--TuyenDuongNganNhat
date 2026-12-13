// View models for display only. An empty array from the host stays empty.
const stops=Array.isArray(hooks.stops)?hooks.stops.filter(s=>s?.id!=null&&typeof s.name==='string'):examples.stops
const validRoute=r=>r?.id!=null&&r.code!=null&&(!r.name||typeof r.name==='string')
const routes=Array.isArray(hooks.routes)?hooks.routes.filter(validRoute):examples.routes
const stopName=key=>stops.find(s=>String(s?.id)===String(key))?.name || key
const routeName=r=>r.name||[stopName(r.outboundStopIds?.[0]),stopName(r.outboundStopIds?.at(-1))].filter(Boolean).join(' ↔ ')||'Tuyến '+r.code
const sample=()=>hooks.stops&&hooks.routes?'':tag('Dữ liệu minh họa')
const fold=value=>String(value).toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()
const features=[
  ['route','Lộ trình tối ưu','Ứng dụng thuật toán Dijkstra để gợi ý đường đi.','directions'],
  ['bus','Thông tin đầy đủ','Tra cứu tuyến xe, trạm dừng và chiều di chuyển.','routes'],
  ['pin','Trạm gần bạn','Khám phá các trạm xe buýt quanh bạn.','nearby'],
  ['leaf','Giao thông xanh','Tìm hiểu cách đi xe buýt và kết hợp đi bộ.','guide']
]
function values(){
  return `<div class="values">${features.map(([i,t,p,key],n)=>`<a href="${key}.html" class="br-card" data-tilt><b>${icon(i)}</b><h3>${t}</h3><p>${p}</p>${n?photo(['','blue','day','sunset'][n]):''}</a>`).join('')}</div>`
}
function chooser(key,title,ico){
  return `<div class="chooser"><label for="${key}">${title}</label>
    <div class="field">${icon(ico)}<input autocomplete="off" id="${key}" role="combobox" aria-autocomplete="list" aria-controls="${key}List" aria-expanded="false" placeholder="Chọn trạm ${key==='from'?'xuất phát':'đến'}">${icon('chevron-down')}</div>
    <div id="${key}List" class="choices" role="listbox" aria-label="${title}" hidden></div></div>`
}
function searchForm(){
  return `<form class="trip br-card">${chooser('from','Điểm xuất phát','pin')}
   <button type="button" id="swap" class="circle" aria-label="Hoán đổi hai trạm">${icon('swap')}</button>
   ${chooser('to','Điểm đến','navigation')}
   <button data-ripple class="br-btn shine">${icon('search')} Tìm lộ trình ${arrow}</button>
   <div role="status" id="searchStatus"></div></form>`
}
function home(){
  return hero('day',`${line('Di chuyển thông minh tại TP. Hồ Chí Minh')}
    <h1>Tìm tuyến xe buýt<br><em>nhanh nhất, tiện nhất</em></h1>
    <p><strong>BUS ROUTE</strong> giúp bạn tra cứu tuyến xe, tìm lộ trình tối ưu<br> bằng thuật toán Dijkstra và khám phá thành phố dễ dàng hơn.</p>
    <div class="perks"><span>${icon('navigation')}Nhanh chóng</span><span>${icon('locate')}Chính xác</span><span>${icon('leaf')}Tiện lợi & Xanh</span></div>`,'home parallax')+
    `<section class="planner"><div class="tabs"><a aria-current="page" href="directions.html">${icon('route')} Tìm lộ trình</a>
    <a href="nearby.html">${icon('pin')} Trạm gần đây</a><a href="routes.html">${icon('bus')} Tra cứu tuyến</a>
    <a href="destinations.html">${icon('heart')} Địa điểm nổi bật</a></div>${searchForm()}</section>
    <section class="why wrap"><h2>Vì sao nên chọn <br><em>BUS ROUTE ?</em></h2>${values()}</section>
    <div class="waves"></div><section class="wrap more" data-reveal><div class="row"><h2>Tin nổi bật</h2>${link('news.html','Xem tin tức')}</div>${cards('news',examples.news.slice(0,4))}</section>`
}
function directions(){
  return `<div class="way"><div class="panorama">${photo('day',true)}<div>${line('Tìm tuyến xe buýt')}<h1>Thông minh<br><em>Nhanh chóng</em><br>Tiện lợi</h1><p>Gợi ý lộ trình tối ưu bằng thuật toán Dijkstra</p></div></div>
  <section class="finder br-card"><div class="tabs"><a href="directions.html" aria-current="page">${icon('route')} Tìm tuyến</a><a href="nearby.html">${icon('pin')} Trạm gần đây</a></div>${searchForm()}
    <h2>Lộ trình gợi ý</h2><div id="result" aria-live="polite"></div>
  </section><div class="canvas">${mapBox()}<section class="br-card" id="steps"></section></div></div>
  <div class="shortcuts">${features.map(([i,t,p,key],n)=>`<a class="br-card" href="${n?key+'.html':'#from'}">${icon(i)}<div><h3>${nav[key]}</h3><small>${p}</small></div>${arrow}</a>`).join('')}</div>`
}
function bindSearch(){
  const fields=[$('#from'),$('#to')], status=$('#searchStatus')
  function select(input,s){
    input.value=s?.name||''
    input.dataset.key=s?.id??''
    close(input)
    if($('#result'))renderTrip()
    status.textContent=''
  }
  function close(input){
    input.setAttribute('aria-expanded','false')
    input.removeAttribute('aria-activedescendant')
    $('#'+input.id+'List').hidden=true
  }
  fields.forEach(input=>{
    const box=$('#'+input.id+'List')
    let items=[], cursor=-1
    function show(filter){
      items=stops.filter(s=>s?.name&&s.id!=null&&fold(s.name).includes(fold(filter)))
      cursor=-1
      input.removeAttribute('aria-activedescendant')
      box.innerHTML=(hooks.stops?'':'<small>Dữ liệu minh họa</small>')+(items.length?items.map((s,n)=>`<div role="option" id="${input.id}-${n}" data-index="${n}" aria-selected="false">${esc(s.name)}</div>`).join(''):'<small>Không có trạm phù hợp. Thử tên khác.</small>')
      box.hidden=false
      input.setAttribute('aria-expanded','true')
    }
    select(input,stops.find(s=>String(s?.id)===params.get(input.id)))
    input.onfocus=()=>show('')
    input.onclick=()=>{if(box.hidden)show('')}
    input.oninput=()=>{input.dataset.key='';show(input.value);status.textContent='';if($('#result'))renderTrip()}
    input.onblur=()=>close(input)
    box.onmousedown=e=>e.preventDefault()
    box.onclick=e=>{if(e.target.dataset.index)select(input,items[e.target.dataset.index])}
    input.onkeydown=e=>{
      if(e.key==='Escape')close(input)
      if(e.key==='Enter'&&!box.hidden&&cursor>=0){e.preventDefault();select(input,items[cursor])}
      if(!['ArrowUp','ArrowDown'].includes(e.key))return
      e.preventDefault()
      if(box.hidden)show(input.value)
      if(!items.length)return
      cursor=e.key==='ArrowDown'?(cursor+1)%items.length:cursor<=0?items.length-1:cursor-1
      all('[role=option]',box).forEach((el,n)=>{
        el.setAttribute('aria-selected',String(n===cursor))
        if(n===cursor){input.setAttribute('aria-activedescendant',el.id);el.scrollIntoView({block:'nearest'})}
      })
    }
  })
  $('#swap').onclick=()=>{
    const [a,b]=fields
    ;[a.value,b.value]=[b.value,a.value]
    ;[a.dataset.key,b.dataset.key]=[b.dataset.key,a.dataset.key]
    status.textContent=''
    if($('#result'))renderTrip()
    hooks.onSwap?.()
  }
  $('.trip').onsubmit=async e=>{
    e.preventDefault()
    const [a,b]=fields
    fields.forEach(close)
    const [fromStopId,toStopId]=fields.map(f=>f.dataset.key||String(stops.find(s=>s?.name&&fold(s.name)===fold(f.value))?.id??''))
    if(!a.value.trim()||!b.value.trim()){status.textContent='Hãy nhập cả điểm đi và điểm đến.';return}
    if(!fromStopId||!toStopId){status.textContent='Hãy chọn trạm có trong danh sách.';return}
    if(fromStopId===toStopId){status.textContent='Bạn đã ở trạm cần tìm.';return}
    if(page==='index'){
      location.href='directions.html?'+new URLSearchParams({from:fromStopId,to:toStopId,submit:'1'})
      return
    }
    status.textContent=''
    if(!hooks.onSearch){status.textContent=waitText;return}
    const controls=all('button,input',e.target)
    controls.forEach(el=>el.disabled=true)
    $('#result').innerHTML=skeleton
    $('#steps').textContent='Đang chờ lộ trình…'
    try{renderTrip(await hooks.onSearch({fromStopId,toStopId})||{status:'error'})}
    catch{renderTrip({status:'error'})}
    finally{controls.forEach(el=>el.disabled=false)}
  }
  if(page==='directions'&&params.get('submit')==='1')$('.trip').requestSubmit()
}
function metadata(r){
  return [[r.distanceKm,'km','pin'],[r.operatingHours,'','clock'],[r.fareVnd,'₫ tham khảo','ticket'],[r.outboundStopIds?.length,'trạm lượt đi','bus']]
    .filter(([v])=>v!=null&&v!=='').map(([v,u,i])=>`<span>${icon(i)} ${esc(v)} ${u}</span>`).join('')
}
function renderTrip(result){
  const summary=$('#result'),detail=$('#steps')
  if(!result){
    summary.innerHTML=`<div class="hint">${icon('route')}<h3>Chọn hai trạm</h3><p>Chọn điểm xuất phát và điểm đến để yêu cầu lộ trình.</p>${sample()}</div>`
    detail.innerHTML=`<h2>Chi tiết lộ trình</h2><ol class="flow">${['Điểm xuất phát','Lên xe','Chuyển tuyến (nếu có)','Xuống xe','Điểm đến'].map((s,i)=>`<li>${icon(['pin','bus','swap','bus','navigation'][i])}${s}</li>`).join('')}</ol>`
    return
  }
  if((result.status && result.status!=='success')||!Array.isArray(result.segments)||!result.segments.length||result.segments.some(s=>s?.routeId==null)){
    summary.textContent=['no-path','empty'].includes(result.status)?'Chưa có đường đi giữa hai trạm. Hãy thử trạm khác.':'Không tải được lộ trình. Hãy thử lại.'
    detail.textContent='Chưa có chi tiết lộ trình.'
    playSound('error')
    return
  }
  summary.innerHTML=`<div class="hint"><h3>Lộ trình tối ưu</h3>${result.segments.map(s=>tag('Tuyến '+esc(s.routeId))).join(' ')}
    ${[[result.totalDistanceKm,'km'],[result.estimatedMinutes,'phút (ước tính)'],[result.estimatedFareVnd,'₫ tham khảo'],[result.transferCount,'lần chuyển tuyến']].filter(([v])=>v!=null).map(([v,u])=>`<p>${esc(v)} ${u}</p>`).join('')}</div>`
  detail.innerHTML='<h2>Chi tiết lộ trình</h2>'+result.segments.map((s,n)=>`<h3>${n?'Chuyển sang tuyến':'Tuyến'} ${esc(s.routeId)}</h3>${timeline(s.stopIds?.length?s.stopIds:[s.boardingStopId,s.alightingStopId],true)}`).join('')
  playSound('route-found')
}
function timeline(ids,trip=false){
  if(!Array.isArray(ids)||!ids.length)return '<p>Chưa có danh sách trạm cho chiều này.</p>'
  return `<ol class="timeline">${ids.map((key,n)=>`<li style="--n:${Math.min(n,7)}">${icon(!n?'bus':n===ids.length-1?'navigation':'stop')}<div><strong>${esc(stopName(key))}</strong><small>${!n?(trip?'Lên xe':'Trạm đầu'):n===ids.length-1?(trip?'Xuống xe':'Trạm cuối'):'Trạm trung gian'}</small></div></li>`).join('')}</ol>`
}
function stopRows(items){
  return items.filter(s=>s?.id!=null&&s.name).map(s=>`<a class="stoprow" href="directions.html?from=${encodeURIComponent(s.id)}">${icon('pin')}<div><strong>${esc(s.name)}</strong><small>${esc(s.address)}</small></div>${s.distanceMeters!=null?esc(s.distanceMeters)+' m':''}<div>${String(s.lines||s.routeIds?.join(' ')||'').split(' ').filter(Boolean).map(t=>tag(esc(t))).join(' ')}</div>${arrow}</a>`).join('')
}
function nearby(){
  return hero('blue',`${line('Trạm gần đây')}<h1>Khám phá các<br> trạm xe buýt <em>gần bạn</em></h1>
    <p>Tìm trạm dừng quanh bạn hoặc nhập tên trạm<br> để chọn điểm xuất phát cho chuyến đi.</p>
    <button data-ripple id="locate" class="br-btn lime">${icon('locate')} Định vị vị trí của tôi</button>`)+
    `<section class="near wrap br-card"><div><div class="row"><h2>${icon('stop')} Danh sách trạm</h2>${sample()}</div>
      <label class="field">${icon('search')}<input aria-label="Tìm theo tên trạm" id="map-search" type="search" placeholder="Nhập tên trạm"></label><div id="stop-list"></div></div>
      <div>${mapBox()}<p id="permission" role="status">Vị trí chưa được chia sẻ. Bạn có thể chọn trạm theo tên.</p></div>
      <aside><div class="promo">${line('Chọn trạm đi')}<h2>Đi đâu hôm nay?</h2>${link('directions.html','Tìm lộ trình','light')}</div>
      <h3>Tiện ích nhanh</h3><div class="quick">${features.map(([i,,,key])=>`<a href="${key}.html">${icon(i)}${nav[key]}</a>`).join('')}</div></aside></section>`
}
function bindNearby(){
  const input=$('#map-search'),button=$('#locate'),status=$('#permission'),list=$('#stop-list')
  input.oninput=()=>{
    const items=stops.filter(s=>s?.name&&fold(s.name).includes(fold(input.value)))
    list.innerHTML=items.length?stopRows(input.value?items:items.slice(0,5)):empty('Không có trạm phù hợp.','nearby.html','Xem lại danh sách')
  }
  input.oninput()
  button.onclick=async()=>{
    if(!hooks.onRequestLocation){status.textContent=waitText+' Bạn có thể nhập tên trạm.';toast(waitText);return}
    input.disabled=button.disabled=true
    input.value=''
    status.textContent='Đang chờ quyền truy cập vị trí…'
    list.innerHTML=skeleton
    try{
      const r=await hooks.onRequestLocation()
      if(r.status==='success'&&Array.isArray(r.stops)&&r.stops.length){
        list.innerHTML=stopRows(r.stops)
        status.textContent='Các trạm gần vị trí của bạn.'
      }else{
        status.textContent=({denied:'Bạn đã từ chối chia sẻ vị trí.',unavailable:'Vị trí chưa khả dụng.',empty:'Không có trạm gần đây.',success:'Không có trạm gần đây.'})[r.status]||'Không lấy được vị trí.'
        list.textContent='Nhập tên trạm để tìm thủ công.'
      }
    }catch{status.textContent='Không lấy được vị trí.';input.oninput()}
    finally{input.disabled=button.disabled=false}
  }
}
function directory(){
  return hero('blue',`${line('Tra cứu tuyến xe')}<h1>Danh sách tuyến xe buýt<br><em>TP. Hồ Chí Minh</em></h1>
    <p>Tra cứu thông tin các tuyến xe buýt, lộ trình, trạm dừng,<br> thời gian hoạt động và giá vé.</p>
    <form class="field" id="routeForm">${icon('search')}<input id="route-search" aria-label="Mã hoặc tên tuyến" type="search" placeholder="Mã hoặc tên tuyến…"><button class="br-btn" data-ripple>Tra cứu ${arrow}</button></form>`)+
    `<section class="directory wrap"><aside class="br-card"><h3>${icon('layers')} Danh mục tuyến</h3><div class="filters"></div></aside>
    <div class="br-card"><div class="row"><h2>${icon('bus')} Danh sách tuyến xe</h2><select aria-label="Sắp xếp tuyến"><option value="default">Thứ tự gốc</option><option value="code">Mã tăng dần</option><option value="name">Tên A – Z</option></select></div>
    <div id="route-list" aria-live="polite"></div></div><aside id="preview" class="br-card" aria-live="polite"></aside></section>`
}
function bindDirectory(){
  const input=$('#route-search'),list=$('#route-list'),preview=$('#preview'),sort=$('select')
  let active='Tất cả tuyến',selected='52',data=routes
  function filters(){
    const categories=[...new Set(['Tất cả tuyến',...data.map(r=>r?.category).filter(Boolean)])]
    $('.filters').innerHTML=categories.map((c,n)=>`<button aria-pressed="${c===active}" data-cat="${esc(c)}">${icon(['bus','home','book','route','graph'][n]||'bus')}${esc(c)}${arrow}</button>`).join('')
  }
  function render(){
    const items=data.filter(r=>r?.code!=null&&(active==='Tất cả tuyến'||r.category===active)&&fold(r.code+' '+routeName(r)).includes(fold(input.value)))
    if(sort.value==='code')items.sort((a,b)=>String(a.code).localeCompare(String(b.code),'vi',{numeric:true}))
    if(sort.value==='name')items.sort((a,b)=>routeName(a).localeCompare(routeName(b),'vi'))
    const r=items.find(v=>String(v.id)===selected)||items[0]
    if(!r){list.innerHTML=empty('Không tìm thấy tuyến phù hợp.','routes.html','Đặt lại bộ lọc');preview.innerHTML='';return}
    list.innerHTML=items.map(v=>`<button data-id="${esc(v.id)}" class="routeRow" aria-pressed="${v===r}"><b class="number">${esc(v.code)}</b><span><strong>${esc(routeName(v))}</strong><small class="meta">${metadata(v)} ${esc(v.category)}</small></span>${arrow}</button>`).join('')
    preview.innerHTML=`<div class="row">${icon('info')} Thông tin tuyến xe ${sample()}</div>
      <h2>Tuyến ${esc(r.code)}</h2><h3>${esc(routeName(r))}</h3><p>${esc(r.description||'Xem danh sách trạm dừng theo từng chiều để chọn điểm lên và xuống xe.')}</p>
      <div class="meta">${metadata(r)}</div>${link('route-detail.html?id='+encodeURIComponent(r.id),'Xem chi tiết tuyến','forest')}`
  }
  $('.filters').onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    active=b.dataset.cat
    all('[data-cat]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)))
    render()
  }
  list.onclick=e=>{
    const b=e.target.closest('button')
    if(!b)return
    selected=b.dataset.id
    hooks.onRouteSelect?.(selected)
    render()
    all('[data-id]').find(v=>v.dataset.id===selected)?.focus({preventScroll:true})
    if(matchMedia('(max-width: 850px)').matches)preview.scrollIntoView({block:'nearest'})
  }
  $('#routeForm').onsubmit=e=>{e.preventDefault();render();list.scrollIntoView({block:'nearest'})}
  input.oninput=sort.onchange=render
  filters()
  render()
  if(hooks.onRoutes){
    input.disabled=sort.disabled=true
    $('.filters').innerHTML=preview.innerHTML=''
    list.innerHTML=skeleton
    Promise.resolve().then(()=>hooks.onRoutes()).then(items=>{
      if(!Array.isArray(items))throw Error()
      data=items.filter(validRoute)
      filters()
      render()
      input.disabled=sort.disabled=false
    }).catch(()=>{list.innerHTML=empty('Không tải được danh sách.','routes.html','Thử lại')})
  }
}
function routeDetail(){
  const r=routes.find(v=>v&&String(v.id)===id)
  if(!r)return missing()
  const ids=r.outboundStopIds||[]
  const href='directions.html'+(ids.length?'?'+new URLSearchParams({from:ids[0],to:ids.at(-1)}):'')
  return hero('blue',`<a href="routes.html">← &nbsp; Quay lại danh sách tuyến</a>
    <div class="routeTitle"><b class="number">${esc(r.code)}</b><div>${icon('bus')} Tuyến xe buýt &nbsp; ${sample()}<h1>${esc(routeName(r))}</h1><p>${esc(r.description||'Chọn chiều di chuyển để xem thứ tự các trạm dừng.')}</p></div></div>
    <div class="meta">${metadata(r)}</div>
    <div class="tabs"><a href="#itinerary" aria-current="page">${icon('route')} Lộ trình & Trạm dừng</a><a href="#service">${icon('info')} Dịch vụ</a><button data-open="comments">${icon('star')} Đánh giá</button></div>`,'routeHero')+
    `<div class="routeGrid wrap"><section id="itinerary" class="br-card"><div class="tabs">
    <button data-way="outbound" aria-pressed="true">Lượt đi</button><button data-way="inbound" aria-pressed="false">Lượt về</button></div><div id="stages">${timeline(ids)}</div></section>
    <section class="br-card" id="service"><h2>${icon('clock')} Thông tin dịch vụ</h2><p>Giờ hoạt động</p><strong>${esc(r.operatingHours||'Chưa có thông tin')}</strong><hr><p>Giá vé tham khảo</p><strong>${r.fareVnd!=null?esc(r.fareVnd)+' ₫':'Chưa có thông tin'}</strong><hr>${link('guide-detail.html?id=start','Hướng dẫn đi xe','outline')}</section>
    <section class="br-card"><h2>${icon('map')} Bản đồ tuyến</h2>${mapBox()}</section></div>
    <div class="actions">${link(href,'Tìm đường với tuyến này')}<button class="br-btn outline" data-open="comments">${icon('star')} Đánh giá</button></div>${comments(true)}`
}
function bindDirections(){
  const r=routes.find(v=>String(v?.id)===id)
  all('[data-way]').forEach(b=>b.onclick=()=>{
    all('[data-way]').forEach(v=>v.setAttribute('aria-pressed',String(v===b)))
    $('#stages').innerHTML=timeline(r[b.dataset.way+'StopIds'])
    hooks.onDirectionChange?.(b.dataset.way)
  })
}
