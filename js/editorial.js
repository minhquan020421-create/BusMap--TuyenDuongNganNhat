const detailLink=(key,item)=>({guide:'guide',news:'news',destinations:'destination'})[key]+'-detail.html?id='+item[0]
const titleOf=item=>item[2].replace('|',' ')
const titleHTML=item=>item[2].replace('|','<br><em>')+'</em>'
const smallImage=item=>['post','palace'].includes(item[3])
const cover=item=>smallImage(item)?'sunset':item[3]
const articleIcon=key=>icon(key==='guide'?'book':key==='news'?'news':'pin')
function mini(key,items){
  return items.map(item=>`<a href="${detailLink(key,item)}" class="mini" data-zoom>${photo(item[3])}<div><strong>${titleOf(item)}</strong><small>${articleIcon(key)} ${item[1]}</small></div>${arrow}</a>`).join('')
}
function cards(key,items){
  return `<div class="cards">${items.map(item=>`<a class="br-card story" href="${detailLink(key,item)}" data-zoom>
    <div>${photo(item[3])}${tag(item[1])}</div><h3>${titleOf(item)}</h3><div class="row"><small>${articleIcon(key)} ${key==='news'?'Bài viết minh họa':'BUS ROUTE'}</small>${arrow}</div></a>`).join('')}</div>`
}
function categories(key){
  return `<div class="categories">${['Tất cả',...new Set(examples[key].map(item=>item[1]))].map((c,n)=>`<button data-category="${c}" aria-pressed="${!n}">${icon(['layers','leaf','bus','pin','book','ticket'][n]||'route')} ${c}</button>`).join('')}</div>`
}
function slide(key,item,index,size){
  return `<article class="slide">${photo(cover(item),true)}<div>${tag(item[1])}
  <h2>${titleOf(item)}</h2><p>${item[4]}</p>${link(detailLink(key,item),'Xem chi tiết','lime')}</div>
  <div class="slider"><small>${index+1} / ${size}</small><button aria-label="Trước" class="circle" data-step="-1">${arrow}</button><button aria-label="Tiếp theo" class="circle" data-step="1">${arrow}</button></div></article>`
}
function guide(){
  return hero('blue',`${line('Khám phá　 • 　Học hỏi　 • 　Di chuyển xanh')}<h1>Cẩm <em>nang</em></h1>
    <p>Kho kiến thức, kinh nghiệm và hướng dẫn hữu ích<br> khi di chuyển bằng xe buýt tại TP. Hồ Chí Minh.</p>${categories('guide')}`,'guideHero')+
    '<div id="feed" class="wrap" aria-live="polite"></div>'
}
function news(){
  return `<section class="newsHead"><div>${line('Cập nhật giao thông công cộng')}<h1>Tin <em>tức</em></h1>
    <p>Chuyện xe buýt, dịch vụ công cộng và những góc nhìn về giao thông xanh tại TP. Hồ Chí Minh.</p>${tag('Nội dung minh họa')}</div>
    <div id="carousel" aria-live="polite"></div>
    <aside class="br-card"><h3>${icon('news')} Tin nổi bật</h3>${mini('news',examples.news.slice(1,4))}</aside></section>
    <div class="wrap">${categories('news')}<div id="feed" aria-live="polite"></div></div>`
}
function destinations(){
  return `<div class="wrap places"><div class="placeTitle"><div>${line('Khám phá thành phố')}<h1>Địa điểm thú vị<br><em>bằng xe buýt</em></h1></div>
    <p>Khám phá những địa điểm nổi bật tại TP. Hồ Chí Minh<br> và lên kế hoạch cho chuyến đi bằng xe buýt.</p></div>
    <div class="row">${categories('destinations')}<select aria-label="Sắp xếp địa điểm"><option>Gợi ý</option><option>Tên A – Z</option></select></div>
    <div id="feed" aria-live="polite"></div>
    <section class="callout"><h2>${icon('map')} Khám phá thêm <br><em>các trạm xe buýt</em></h2><p>Chọn một trạm để bắt đầu chuyến đi.</p>${link('nearby.html','Xem trạm gần đây')}</section></div>`
}
function bindListing(){
  const items=examples[page]
  let index=0,category='Tất cả'
  function refresh(){
    const list=items.filter(item=>category==='Tất cả'||category===item[1])
    if($('select')?.selectedIndex)list.sort((a,b)=>titleOf(a).localeCompare(titleOf(b),'vi'))
    const feed=$('#feed'),item=list[index]
    if(!item){
      feed.innerHTML=empty('Chưa có bài phù hợp.',page+'.html','Xem tất cả')
      return
    }
    const rest=list.filter(v=>v!==item)
    if(page==='guide'){
      feed.innerHTML=`<div class="lead"><article class="br-card featured"><a data-zoom href="${detailLink(page,item)}">${photo(item[3],true)}</a><div>
        ${tag(item[1])}<h2>${titleOf(item)}</h2><p>${item[4]}</p><div class="row"><strong>${icon('leaf')} BUS ROUTE</strong>${link(detailLink(page,item),'Đọc ngay','lime')}</div></div></article>
        <aside><h2>Bài viết nổi bật</h2>${mini(page,items.filter(v=>v!==item).slice(0,3))}</aside></div>
        <section class="topics"><h2>Khám phá <br>thêm chủ đề</h2>${items.filter(v=>v!==item).map(v=>`<a data-zoom href="${detailLink(page,v)}">${photo(v[3])}<strong>${v[1]}</strong>${arrow}</a>`).join('')}</section>`
    }else if(page==='news'){
      $('#carousel').innerHTML=slide(page,item,index,list.length)
      feed.innerHTML=cards(page,rest.length?rest:list)
    }else{
      feed.innerHTML=`<div class="highlights">${slide(page,item,index,list.length)}
        <aside class="br-card"><h3>${icon('bus')} Gợi ý chuyến đi</h3>${photo(smallImage(item)?item[3]:'sunset')}
        <p>Điểm đến</p><strong>${item[2]}</strong><p>${icon('pin')} ${item[5]}, TP.HCM</p>${tag('Ảnh minh họa')}<br>${link(detailLink(page,item),'Xem trạm gợi ý','outline')}</aside></div>
        <div class="recommend">${mini(page,rest)}</div>`
    }
    if(list.length===1)$('.slider')?.remove()
  }
  refresh()
  app.onclick=e=>{
    const cat=e.target.closest('[data-category]'),step=e.target.closest('[data-step]')
    if(cat){
      category=cat.dataset.category
      index=0
      all('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===cat)))
      refresh()
    }
    if(step){
      const n=items.filter(v=>category==='Tất cả'||category===v[1]).length
      index=(index+Number(step.dataset.step)+n)%n
      refresh()
      $('[data-step="'+step.dataset.step+'"]')?.focus({preventScroll:true})
    }
  }
  if($('select'))$('select').onchange=()=>{index=0;refresh()}
}
function about(){
  return hero('blue',`${line('Về dự án BUS ROUTE')}<h1>Giới thiệu dự án<br><em>BUS ROUTE</em></h1>
    <p>Website hỗ trợ tra cứu tuyến xe buýt, gợi ý lộ trình tối ưu<br> và khám phá các địa điểm nổi bật tại TP. Hồ Chí Minh.</p>
    ${link('routes.html','Khám phá ngay','lime magnetic')} ${link('#tech','Công nghệ sử dụng','light')}`,'parallax')+
    `<section class="about wrap"><aside><h2>${icon('locate')} Sứ mệnh dự án</h2><p>Giúp người đi xe buýt chọn tuyến, nhận biết trạm cần xuống và chuẩn bị cho từng lần chuyển xe. Dự án hướng đến việc di chuyển thuận tiện hơn tại TP. Hồ Chí Minh.</p></aside>
    <div><h2>${icon('layers')} Những giá trị mà <em>BUS ROUTE</em> mang lại</h2>${values()}</div></section>
    <section class="tech wrap" id="tech"><div></div><div><h2>${icon('graph')} Công nghệ cốt lõi <em>Thuật toán Dijkstra</em></h2>
    <p>Mỗi trạm là một đỉnh trong đồ thị. Thuật toán Dijkstra tìm đường có tổng trọng số nhỏ nhất giữa hai trạm. Phần giao diện hiển thị các chặng do mô-đun tìm đường cung cấp.</p></div>
    <ul><li>HTML5, CSS3 và JavaScript</li><li>Giao diện sáng và tối</li><li>Bản đồ và dữ liệu chờ tích hợp</li></ul></section>
    <div class="callout wrap br-card"><h2>${icon('message')} Bạn có góp ý cho <em>BUS ROUTE?</em></h2>
    <p>Chia sẻ ý kiến để nhóm cải thiện trải nghiệm đi xe buýt.</p><button class="br-btn" data-open="comments" data-ripple>${icon('navigation')} Gửi góp ý cho chúng tôi ${arrow}</button></div>${comments()}`
}
function article(){
  const key=parentPage,item=examples[key].find(v=>v[0]===id)
  if(!item)return missing()
  document.title=titleOf(item)+' · BUS ROUTE'
  const intro=`${breadcrumbs(key,titleOf(item))}<h1>${titleHTML(item)}</h1>
    <div class="meta">${articleIcon(key)} ${item[1]} <span>${icon('leaf')} BUS ROUTE</span> ${key==='news'?tag('Bài viết minh họa'):''}</div>`
  if(key==='guide')return `<article class="reading wrap"><div class="articleHead"><div>${intro}
    <div class="summary">${icon('info')} ${item[4]}</div></div>${photo(item[3],true,'Xe buýt minh họa')}</div>
    <div class="articleBody"><div>${item[5].map(([title,...lines],n)=>`<section id="part${n}"><h2><b>${n+1}</b>${title}</h2>
    ${lines.map(t=>`<p>${icon('check')} ${t}</p>`).join('')}</section>`).join('')}</div>
    <aside class="br-card"><h2>${icon('book')} Mục lục</h2>${item[5].map(([t],n)=>`<a href="#part${n}">${n+1}　${t}</a>`).join('')}</aside></div></article>`
  if(key==='news')return `<article class="reading wrap articleNews"><div>${intro}<h3>${item[4]}</h3><p>${item[5]}</p><p>${item[6]}</p>
    <div class="summary">${icon('info')} Nội dung và hình ảnh dùng để minh họa giao diện BUS ROUTE.</div></div><div>${photo(item[3],true,'Minh họa giao thông đô thị')}
    <aside class="br-card"><div class="row"><h2>${icon('news')} Tin liên quan</h2><a href="news.html">Xem thêm →</a></div>${mini(key,examples.news.filter(v=>v!==item).slice(0,2))}</aside></div></article>`
  return `<article class="wrap placeDetail"><section>${photo(cover(item),true,'Cảnh thành phố minh họa')}<div>${breadcrumbs(key,item[2])}<h1>${item[2]}</h1>
    ${tag(icon('pin')+item[5]+', TP. Hồ Chí Minh')} ${tag('Ảnh minh họa')}<p>${item[4]}</p>
    <div class="br-card meta">${smallImage(item)?photo(item[3],true):''}${icon('heart')} ${item[1]} ${icon('map')} Khám phá thành phố</div></div></section>
    <div class="placeBottom"><div class="br-card"><h2>${icon('bus')} Trạm xe buýt gần đây</h2>${tag('Dữ liệu minh họa')}
    ${stopRows(examples.stops.filter(s=>item[6].split(' ').includes(s.id)))}</div>${link('directions.html?to='+item[6].split(' ')[0],icon('route')+'Tìm đường đến '+item[2],'shine')}</div></article>`
}
