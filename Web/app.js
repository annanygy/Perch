'use strict'
const $ = (selector) => document.querySelector(selector)
const canvas = $('#forest'),
  panel = $('#panel'),
  content = $('#content')
const icons = {
  feed: 'M12 6v14m-3-4c-7 0-8-10-4-10 4 0 5 6 7 9 2-3 3-9 7-9 4 0 3 10-4 10M9 3l3 3 3-3M8 16l-2 3m10-3 2 3',
  sip: 'M12 5C5-2 2 6 6 9c-8 2-3 10 2 7-1 8 9 8 8 0 5 3 10-5 2-7 4-3 1-11-6-4ZM15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  demo: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M10 8l6 4-6 4Z',
  stop: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9h6v6H9Z',
  actions: 'M3 21l13-13M6 18v-6l8-8a4.3 4.3 0 0 1 6 6l-2 2h-4l2 2-4 4Z',
  study: 'M2 12S6 5 12 5s10 7 10 7-4 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  settings:
    'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M12 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M10 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  pause: 'M8 5v14M16 5v14',
  play: 'M6 4l13 8-13 8Z',
  close: 'M6 6l12 12M6 18 18 6',
  full: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  exit: 'M9 4v5H4m11-5v5h5m0 6h-5v5M9 20v-5H4',
  home: 'M4 10a8 8 0 1 1 .5 6M4 4v6h6',
  help: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2M12 17v.1',
  hide: 'M3 3l18 18M6.5 6.5Q4 8 2 12s4 7 10 7q3 0 5-1.5M10 5q7-1 12 7l-2.5 3.5M9 9a4 4 0 0 0 6 6',
  night: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  day: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2M2 12h2m8 8v2m8-10h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  dawn: 'M2 16h20M5 20h14M6 16a6 6 0 0 1 12 0M12 3v4M3 7l2 2m14 0 2-2',
  auto: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',
}
function icon(id) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[id] + '"/></svg>'
}
const lights = { dawn: '晨光', day: '日光', dusk: '暮色', night: '月夜', auto: '随时间' }
const studies = {
  scene: '实景',
  drawing: '线框',
  head: '头部线框',
  skeleton: '骨骼',
  feathers: '羽毛',
  ik: '吸蜜目标',
}
const actions = {
  fly: '飞离',
  hop: '跳枝',
  puff: '抖羽',
  preen: '理羽',
  sing: '鸣叫',
  visit: '引蝶',
  inspect: '放飞虫',
  startle: '惊动',
}
const palettes = ['紫喉', '红宝石', '安娜', '蓝宝石', '火喉']
const hues = ['#b15ddb', '#d9365d', '#ec6bac', '#4795f5', '#f5772e']
const activity = {
  rest: '静栖',
  hop: '跳枝',
  sip: '吸蜜',
  hover: '悬停',
  away: '飞出视野',
  flight: '飞行',
  preen: '理羽',
  watch: '观察飞虫',
  eat: '捕食',
  sleep: '睡眠',
  settling: '准备入睡',
  puff: '抖羽',
  follow: '注视',
  sing: '鸣叫',
  clean: '擦喙',
  stretch: '伸展',
  retreat: '回枝',
  flower: '观蝶',
}
const storageKey = 'perch.web.v1'
const small = matchMedia('(pointer:coarse)').matches
const prefs = {
  light: 'dawn',
  palette: 0,
  quality: small ? 'economy' : 'balanced',
  rear: false,
  follow: true,
  feed: true,
  framing: innerWidth / innerHeight < 0.75 ? 0.29 : 0.47,
  subtle: matchMedia('(prefers-reduced-motion: reduce)').matches,
}
let record = { fed: 0, familiar: 0 }
try {
  const data = JSON.parse(localStorage.getItem(storageKey))
  if (data) {
    for (const key of ['rear', 'follow', 'feed', 'subtle'])
      if (typeof data[key] === 'boolean') prefs[key] = data[key]
    if (typeof data.light === 'string' && Object.hasOwn(lights, data.light)) prefs.light = data.light
    if (['economy', 'balanced', 'fine'].includes(data.quality)) prefs.quality = data.quality
    if (Number.isInteger(data.palette) && palettes[data.palette]) prefs.palette = data.palette
    if (Number.isFinite(data.framing) && data.framing >= 0 && data.framing <= 1) prefs.framing = data.framing
    if (Number.isSafeInteger(data.fed) && data.fed >= 0) record.fed = data.fed
    if (Number.isFinite(data.familiar) && data.familiar >= 0 && data.familiar <= 1)
      record.familiar = data.familiar
    if (Array.isArray(data.ecosystem)) record.ecosystem = data.ecosystem
    if (
      Array.isArray(data.experience) &&
      data.experience.length === 6 &&
      data.experience.every(Number.isFinite) &&
      Number.isFinite(data.at)
    ) {
      const days = Math.max(0, Date.now() - data.at) / 86400000
      record.experience = [0.35, 0.55, 0.35, 0.7, 95, 0].map(
        (v, i) => v + (data.experience[i] - v) * 2 ** (-days / (i === 5 ? 3 : 14)),
      )
      record.at = Date.now()
    }
  }
} catch {
  /* Storage may be disabled. Keep this session usable. */
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ ...prefs, ...record }))
  } catch {}
}
let api,
  paused = false,
  study = 'scene',
  opened,
  toastTimer,
  failed = false
function toast(text) {
  clearTimeout(toastTimer)
  $('#message').textContent = text
  toastTimer = setTimeout(() => ($('#message').textContent = ''), 2400)
}
function label(button, symbol, name) {
  button.innerHTML = icon(symbol)
  button.ariaLabel = button.title = name
}
function status(info) {
  $('#behavior').textContent = paused ? '已暂停' : activity[info.behaviour] || '观察中'
  const demo = $('[data-act=demo]'),
    playing = info.demo >= 0
  if (String(playing) !== demo.getAttribute('aria-pressed')) {
    demo.setAttribute('aria-pressed', playing)
    demo.innerHTML = playing ? icon('stop') + '停止' : icon('demo') + '演示'
  }
  const readout = $('.readout')
  if (readout)
    readout.textContent =
      '投喂 ' +
      record.fed +
      ' 次　·　熟悉度 ' +
      Math.round(info.familiar * 100) +
      '%　·　' +
      info.width +
      ' × ' +
      info.height +
      '　' +
      (paused || !info.actual ? '' : info.actual + ' fps')
}
function lightLabel() {
  $('#light').innerHTML = icon(prefs.light === 'dusk' ? 'dawn' : prefs.light) + lights[prefs.light]
}
function setPref(key, value) {
  prefs[key] = value
  api.set({ [key]: value })
  if (key === 'light') lightLabel()
  save()
  status(api.info())
}
function action(key) {
  closePanel()
  if (paused && !(key === 'demo' && api.info().demo >= 0)) return toast('已暂停，先恢复播放再互动')
  api.action(key)
  status(api.info())
}
function syncPause() {
  if (!api) return
  api.pause(paused || document.hidden)
  label($('[data-id=pause]'), paused ? 'play' : 'pause', paused ? '继续播放 (P)' : '暂停 (P)')
  status(api.info())
}
function fail(message) {
  if (failed) return
  failed = true
  clearTimeout(timeout)
  document.body.classList.remove('ready')
  $('#show').hidden = true
  $('#loading').hidden = false
  $('#loading strong').textContent = '暂时无法绘制场景'
  $('#loading p').textContent = message
  const retry = document.createElement('button')
  retry.textContent = '重新载入'
  retry.onclick = () => location.reload()
  $('#loading').append(retry)
  api?.pause(true)
}
function receive(m) {
  if (failed) return
  switch (m.type) {
    case 'ready':
      api = window.perch
      clearTimeout(timeout)
      $('#loading').hidden = true
      document.body.classList.add('ready')
      syncPause()
      setTimeout(() => ($('#hint').style.opacity = 0), 8500)
      break
    case 'error':
      console.error(m.message)
      fail('请确认浏览器支持 WebGL 2 并已启用硬件加速。')
      break
    case 'state':
      status(m)
      break
    case 'fed':
      record.fed++
      toast('成功投喂 · 累计 ' + record.fed + ' 次')
      record.familiar = m.trust
      save()
      break
    case 'familiarity':
      record.familiar = m.trust
      save()
      break
    case 'ecosystem':
      record.ecosystem = m.values
      save()
      break
    case 'experience':
      record.experience = m.values
      record.at = Date.now()
      save()
      break
    case 'action':
      if (!m.ok)
        toast(
          m.resting
            ? '蜂鸟正在休息，可切到日光等它醒来'
            : m.waiting
              ? '花蜜还在补充，稍后再试'
              : '蜂鸟正忙，请稍后再试',
        )
      else if (m.queued) toast('已排队，等它忙完再试')
      else if (m.action === 'demo') toast('开始演示，约 35 秒')
      else if (m.action === 'visit') toast('蝴蝶正在飞来')
      else if (m.action === 'feed') toast('已放出小飞虫')
      break
  }
}

const titles = {
  light: '光线',
  actions: '更多动作',
  study: '观察视图',
  settings: '场景设置',
  help: '观察指南',
}
function grid(values, attr, selected) {
  return (
    '<div class="grid">' +
    Object.entries(values)
      .map(
        ([key, name]) =>
          '<button data-' +
          attr +
          '="' +
          key +
          '"' +
          (selected === undefined ? '' : ' aria-pressed="' + (selected === key) + '"') +
          '>' +
          name +
          '</button>',
      )
      .join('') +
    '</div>'
  )
}
function closePanel() {
  if (!opened) return
  opened.setAttribute('aria-expanded', 'false')
  if (panel.contains(document.activeElement)) opened.focus({ preventScroll: true })
  opened = null
  panel.hidden = true
  content.replaceChildren()
}
function openPanel(button) {
  $('#hint').style.opacity = 0
  const toggle = opened === button
  closePanel()
  if (toggle) return
  opened = button
  const page = button.dataset.open
  button.setAttribute('aria-expanded', 'true')
  panel.dataset.page = page
  $('#heading').textContent = titles[page]
  switch (page) {
    case 'light':
      content.innerHTML = grid(lights, 'light', prefs.light)
      break
    case 'actions':
      content.innerHTML = grid(actions, 'act')
      break
    case 'study':
      content.innerHTML =
        grid(studies, 'study', study) +
        '<div class="row"><button data-id="rear">' +
        (prefs.rear ? '转到正面' : '转到背面') +
        '</button><button data-id="home">复位镜头</button></div>' +
        '<label>镜头远近<input type="range" min="0" max="1" step=".01" data-key="framing"></label>'
      $('input[data-key=framing]').value = prefs.framing
      break
    case 'settings':
      content.innerHTML =
        '<div class="colors" aria-label="羽色">' +
        palettes
          .map(
            (name, i) =>
              '<button data-color="' +
              i +
              '" aria-pressed="' +
              (i === prefs.palette) +
              '"><b style="--c:' +
              hues[i] +
              '"></b>' +
              name +
              '</button>',
          )
          .join('') +
        '</div><label>画质<select data-key="quality"><option value="economy">节能</option><option value="balanced">均衡</option><option value="fine">精细</option></select></label>' +
        Object.entries({ follow: '跟随指针', feed: '点击互动', subtle: '减弱动态效果' })
          .map(
            ([key, name]) =>
              '<label>' +
              name +
              '<input type="checkbox" data-key="' +
              key +
              '" ' +
              (prefs[key] ? 'checked' : '') +
              '></label>',
          )
          .join('') +
        '<div class="readout"></div>'
      $('select').value = prefs.quality
      status(api.info())
      break
    case 'help':
      content.append($('#help').content.cloneNode(true))
      break
  }
  panel.hidden = false
  panel.scrollTop = 0
  if (button.matches(':focus-visible')) panel.querySelector('button').focus()
}
function observe(mode) {
  study = mode
  api.set({ study })
  closePanel()
  $('[data-open=study]').setAttribute('aria-pressed', mode !== 'scene')
  toast(studies[mode])
}
function hide(on) {
  closePanel()
  $('main').hidden = on
  $('#show').hidden = !on
}
const commands = {
  pause() {
    paused = !paused
    syncPause()
  },
  home() {
    api.orbit(0, 0, 0)
    toast('镜头已复位')
  },
  rear() {
    setPref('rear', !prefs.rear)
  },
  hide() {
    hide(true)
  },
  show() {
    hide(false)
  },
  close: closePanel,
  async full() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      toast('此浏览器暂时无法全屏')
    }
  },
}
if (!document.fullscreenEnabled) $('[data-id=full]').hidden = true
for (const b of document.querySelectorAll('button')) {
  const key = b.dataset.open || b.dataset.act || b.dataset.id
  if (key === 'light') continue
  b.insertAdjacentHTML('afterbegin', icon(key === 'show' ? 'study' : key))
  if (b.dataset.open) {
    b.setAttribute('aria-expanded', 'false')
    b.setAttribute('aria-controls', 'panel')
  }
}
lightLabel()
if (small) $('#hint').textContent = '轻点蜂鸟投喂 · 拖动旋转 · 双指缩放'
document.addEventListener('fullscreenchange', () =>
  label(
    $('[data-id=full]'),
    document.fullscreenElement ? 'exit' : 'full',
    document.fullscreenElement ? '退出全屏' : '全屏',
  ),
)
document.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!api || !b) return
  const d = b.dataset
  if (d.open) return openPanel(b)
  if (d.act) return action(d.act)
  if (d.study) return observe(d.study)
  if (d.color !== undefined) {
    setPref('palette', Number(d.color))
    for (const c of document.querySelectorAll('[data-color]')) c.setAttribute('aria-pressed', c === b)
    if (innerWidth <= 700) closePanel()
    return
  }
  closePanel()
  if (d.light) setPref('light', d.light)
  if (d.id) commands[d.id]()
})
content.oninput = (e) => {
  const el = e.target
  if (el.dataset.key)
    setPref(el.dataset.key, el.type === 'range' ? +el.value : el.type === 'checkbox' ? el.checked : el.value)
}

// A drag or pinch must never turn into a feeding click on release.
const fingers = new Map()
let moved = false
const distance = () => {
  const [a, b] = fingers.values()
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
}
function input(e, click) {
  api.input(e.clientX / innerWidth, e.clientY / innerHeight, click)
}
canvas.onpointerdown = (e) => {
  if (!api || e.button !== 0) return
  document.activeElement?.blur()
  if (opened) {
    closePanel()
    return
  }
  canvas.setPointerCapture(e.pointerId)
  moved = fingers.size > 0
  fingers.set(e.pointerId, e)
  $('#hint').style.opacity = 0
}
canvas.onpointermove = (e) => {
  if (!api) return
  const last = fingers.get(e.pointerId)
  if (!last) {
    if (!fingers.size && !opened && e.pointerType === 'mouse' && !e.buttons) input(e, false)
    return
  }
  if (fingers.size === 2) {
    const before = distance()
    fingers.set(e.pointerId, e)
    const after = distance()
    if (before && after) api.orbit(0, 0, Math.log(after / before))
  } else if (fingers.size === 1) {
    const x = e.clientX - last.clientX,
      y = e.clientY - last.clientY
    if (!moved && Math.hypot(x, y) < 5) return
    moved = true
    api.orbit(x / innerWidth, y / innerHeight, 0)
    fingers.set(e.pointerId, e)
  }
}
canvas.onpointerup = (e) => {
  if (fingers.delete(e.pointerId) && !moved) {
    if (paused) toast('已暂停，按播放键继续')
    else if (!prefs.feed) toast('可在设置中开启点击互动')
    else input(e, true)
  }
}
canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
  fingers.delete(e.pointerId)
}
canvas.onpointerleave = () => {
  if (!fingers.size) api?.input(-1, -1, false)
}
canvas.addEventListener(
  'wheel',
  (e) => {
    if (!api) return
    e.preventDefault()
    const factor = e.deltaMode === 1 ? 0.04 : e.ctrlKey ? 0.01 : 0.0015
    if (e.deltaY) api.orbit(0, 0, Math.min(0.4, Math.max(-0.4, -e.deltaY * factor)))
  },
  { passive: false },
)
document.addEventListener('keydown', (e) => {
  if (!api || failed || e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.isComposing) return
  if (e.key === 'Escape') {
    closePanel()
    hide(false)
    return
  }
  if (e.target.matches('input,select') || (e.key === ' ' && e.target.matches('button,a'))) return
  const key = e.key.toLowerCase()
  if (opened) closePanel()
  const mode = { 1: 'scene', 2: 'head', w: 'drawing', s: 'skeleton', v: 'feathers', i: 'ik' }[key]
  const act = { g: 'feed', f: 'fly', d: 'demo', r: 'puff', ' ': 'startle' }[key]
  if (mode) observe(mode === study ? 'scene' : mode)
  else if (act) action(act)
  else if (key === 'p') commands.pause()
  else if (key === 'h') hide(!$('main').hidden)
  else if (key === '0') commands.home()
  else if (key === 'b') commands.rear()
  else if (key === 'c') setPref('palette', (prefs.palette + 1) % palettes.length)
  else return
  e.preventDefault()
})
document.addEventListener('visibilitychange', syncPause)
window.addEventListener('pagehide', () => api?.pause(true))
window.addEventListener('pageshow', syncPause)

// Supply the same message bridge as the native host. Only the current scene is loaded.
const timeout = setTimeout(() => fail('加载超时，请检查网络或换用支持 WebGL 2 的浏览器。'), 90000)
window.initial = {
  ...prefs,
  viewer: true,
  familiar: record.familiar,
  experience: record.experience,
  ecosystem: record.ecosystem,
}
try {
  window.webkit ??= {}
  window.webkit.messageHandlers ??= {}
  window.webkit.messageHandlers.perch = { postMessage: receive }
  const script = document.createElement('script')
  script.src = $('#boot').dataset.bundle
  script.onerror = () => fail('场景下载失败，请检查网络后重试。')
  document.head.append(script)
} catch (error) {
  console.error(error)
  fail('浏览器无法启动场景，请更新浏览器后重试。')
}
