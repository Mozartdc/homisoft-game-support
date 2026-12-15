const form = document.querySelector('.tools')
const { query, platform, category } = form.elements
const output = document.getElementById('status')
const cards = Array.from(document.querySelectorAll('article'))
const ko = document.documentElement.lang === 'ko'
const clean = s => s.normalize('NFKC').toLowerCase().replace(/[\s:·.\-]+/gu,'')
function update() {
  let n=0
  const term=clean(query.value)
  for(const card of cards){
    const shown = (!category.value || category.value === card.dataset.kind) &&
      (!platform.value || card.dataset.stores.includes(platform.value)) &&
      (!term || clean(card.textContent + ' ' + card.dataset.keys).includes(term))
    card.hidden = !shown
    if(shown) n++
  }
  output.textContent = ko ? (n ? '전체 '+cards.length+'개 중 '+n+'개' : '조건에 맞는 앱이 없습니다. 필터나 검색어를 바꿔 보세요.') :
    (n ? n+' of '+cards.length+' apps' : 'No matches. Try another search or filter.')
}
form.hidden=false
form.addEventListener('submit',e=>e.preventDefault())
form.addEventListener('input',update)
form.addEventListener('change',update)
window.addEventListener('pageshow',update)
update()
