// Injected by Tools/bundle.mjs in the test build only, inside start().
// A fixed-step recording of the same scene. Only cues use the compressed timeline.
window.perch.capture = (tag: string) => {
  const previous = camera.clone()
  previous.clearViewOffset()
  const offsets = [head, foot, bloom.mouth].map((point) => {
    const from = point.clone().project(previous)
    const to = point.clone().project(camera)
    return { dx: (to.x - from.x) / 2, dy: (from.y - to.y) / 2 }
  })
  if (tag === 'right') {
    post.render(scene, previous, life.t)
    send('image', { tag: 'before', bytes: canvas.toDataURL('image/jpeg', 0.94).split(',')[1] })
  }
  post.render(scene, camera, life.t)
  send('image', { tag, bytes: canvas.toDataURL('image/jpeg', 0.94).split(',')[1], offsets, ...stats() })
}
if (window.initial?.film) {
  let count = 0
  function shoot() {
    const i = count++,
      time = i / 30
    if (i === 0) action('visit')
    if (i === 30) set({ light: 'day' })
    if (i >= 18 && i < 105)
      input(0.2 + 0.61 * (0.5 - 0.5 * Math.cos((i - 18) * 0.0355)), 0.28 + 0.17 * Math.sin(i * 0.046), false)
    if (i === 114) action('feed')
    if (i === 200) action('sip')
    if (i === 349) action('hop')
    if (i === 358) action('fly')
    if (i === 337) set({ light: 'dusk' })
    if (i === 461) action('sing')
    if (i === 525) set({ light: 'night' })
    if (i > 573 && i < 682) input(0.82 - (0.54 * (i - 573)) / 109, 0.42 - 0.14 * Math.sin(time * 1.6), false)
    if (i === 700) set({ light: 'dawn' })
    draw(1 / 30)
    send('still', { i, bytes: canvas.toDataURL('image/jpeg', 0.955).split(',')[1], ...stats() })
    if (count < 810) setTimeout(shoot, 4)
  }
  shoot()
  return
}
