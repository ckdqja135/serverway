// 휴대폰의 화면 방향. 고르기 전에는 기기 방향을 따르고, 고르면 기기 방향과 달라도 앱을 90도 돌려 그 방향으로 보여 준다.
// 화면 회전을 잠근 폰에서도 가로로 할 수 있다. 앱의 크기는 styles.css가 #root의 크기로 맞춘다.
export type Orient = 'portrait' | 'landscape'

const KEY = 'serverway.orient'
const html = document.documentElement
const app = () => document.getElementById('root')!

// 짧은 쪽이 styles.css의 휴대폰 기준(높이 500px) 안에 드는 터치 화면
export const phone = () => matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) <= 500
const native = (): Orient => (innerHeight >= innerWidth ? 'portrait' : 'landscape')
const chosen = () => (phone() ? (localStorage.getItem(KEY) as Orient | null) : null)
export const getOrient = (): Orient => chosen() ?? native()

export function setOrient(o: Orient) { localStorage.setItem(KEY, o); apply() }

// 세로 폰에서 가로로 보일 때는 오른쪽으로, 가로 폰에서 세로로 보일 때는 왼쪽으로 돌린다.
function apply() {
  const want = chosen(), turn = want && want !== native() ? (want === 'landscape' ? 'right' : 'left') : undefined
  if (html.dataset.turn === turn) return
  if (turn) html.dataset.turn = turn
  else delete html.dataset.turn
  window.dispatchEvent(new Event('resize')) // 창 크기에 맞추는 곳들이 바뀐 앱 크기로 다시 맞춘다
}

export function startOrient() { apply(); window.addEventListener('resize', apply) }

// 화면 좌표를 돌린 앱 안의 좌표로 바꾼다.
export function local(x: number, y: number) {
  const t = html.dataset.turn
  return t === 'right' ? { x: y, y: app().clientHeight - x } : t === 'left' ? { x: app().clientWidth - y, y: x } : { x, y }
}

// 요소가 앱 안에서 차지하는 자리
export function box(el: Element) {
  const r = el.getBoundingClientRect(), a = local(r.left, r.top), b = local(r.right, r.bottom)
  return { top: Math.min(a.y, b.y), bottom: Math.max(a.y, b.y) }
}
