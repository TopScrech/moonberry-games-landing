import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'

// iPad Safari shrinks safe-area-inset-top as its toolbar collapses on scroll. Content offsets read a
// snapshot instead, so the page doesn't reflow mid-scroll and bounce the toolbar back and forth
const probe = document.createElement('div')
probe.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top,0px);visibility:hidden;pointer-events:none'
document.body.append(probe)
let lastWidth = 0
const snapshotSafeTop = () => {
  if (innerWidth === lastWidth) return
  lastWidth = innerWidth
  document.documentElement.style.setProperty('--safe-top-static', `${probe.offsetHeight}px`)
}
snapshotSafeTop()
addEventListener('resize', snapshotSafeTop, { passive: true })

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
