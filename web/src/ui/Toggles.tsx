import { Moon, Music, RectangleHorizontal, RectangleVertical, Sun, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useReducer } from 'react'
import { getOrient, phone, setOrient, type Orient } from '../orient'
import { getPref, setPref, type Pref } from '../prefs'
import { applySound, sfx } from '../sound'

export function Toggles() {
  const [, redraw] = useReducer((n: number) => n + 1, 0)
  const flip = (k: Pref) => {
    setPref(k, !getPref(k))
    if (k === 'bgm') applySound()
    if (k === 'sfx') sfx('link')
    redraw()
  }
  // 고르기 전에는 폰을 돌리면 방향 표시도 따라 바뀐다.
  useEffect(() => {
    window.addEventListener('resize', redraw)
    return () => window.removeEventListener('resize', redraw)
  }, [])
  const turn = (o: Orient) => { setOrient(o); redraw() }
  const dark = getPref('dark'), bgm = getPref('bgm'), fx = getPref('sfx'), orient = getOrient()
  return (
    <>
      <div className="toggles">
        <button onClick={() => flip('dark')}>{dark ? <Moon size={16} aria-hidden /> : <Sun size={16} aria-hidden />}{dark ? '다크' : '라이트'}</button>
        <button className={bgm ? '' : 'off'} onClick={() => flip('bgm')}><Music size={16} aria-hidden />BGM {bgm ? 'ON' : 'OFF'}</button>
        <button className={fx ? '' : 'off'} onClick={() => flip('sfx')}>{fx ? <Volume2 size={16} aria-hidden /> : <VolumeX size={16} aria-hidden />}효과음 {fx ? 'ON' : 'OFF'}</button>
      </div>
      {phone() && (
        <div className="toggles" role="group" aria-label="화면 방향">
          <button aria-pressed={orient === 'portrait'} onClick={() => turn('portrait')}><RectangleVertical size={16} aria-hidden />세로 화면</button>
          <button aria-pressed={orient === 'landscape'} onClick={() => turn('landscape')}><RectangleHorizontal size={16} aria-hidden />가로 화면</button>
        </div>
      )}
    </>
  )
}
