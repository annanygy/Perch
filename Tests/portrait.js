// Offline-only camera rail. No clock advance between views of a single pose.
// Inject after the first frame with Tools/bundle.mjs --portrait.
const portraitViews = [
  // azimuth, elevation, target height, vertical span, key x, light, target z
  [0, 0, .25, 2.14], [90, 0, .25, 2.14], [180, 4, .25, 2.14],
  [-43, 8, .25, 2.14], [106, 69, .31, 2.0], [152, 16, .33, 1.94],
  [24, 9, .77, .88], [84, 3, .82, .69, null, 'day', .22],
  [35, -8, .025, .33], [94, -3, .02, .34],
  [0, 2, .75, .9], [-25, 2, .75, .9], [55, 2, .75, .9],
  [0, 2, .75, .9, 3.8], [0, 2, .75, .9, -4],
  [0, 2, .75, .9, null, 'night'], [0, 2, .75, .9, null, 'dusk'],
  [0, 2, .75, .9, null, 'dawn'], [-90, 0, .25, 2.14],
]
const portraitBase = key.position.clone(), point = new V(), aim = new V()
const testAt = perchFrames(branch.group)
const expected = { point: new V(), up: new V(), tangent: new V(), radius: 0 }
const lock = bird.onPose
window.perchPortrait = (cfg, frame) => {
  const time = frame / (cfg.rate || 30)
  if (frame === 0 && cfg.skin) bird.root.getObjectByName('bird.skin').material.color.setHex(0xf32900)
  if (frame === 0 && cfg.preroll) for (let j=0;j<cfg.preroll;j++) step(1/60)
  if (frame === 0 && cfg.action) {
    for (let j=0;j<45;j++) step(1/60)
    action(cfg.action)
  }
  let shot = cfg.view || portraitViews[frame]
  if (cfg.portrait === 'still' || cfg.portrait === 'sweep') {
    if (frame === 0) {
      bird.onPose = (p, m) => {
        lock?.(p, m)
        p.headYaw = p.headRoll = p.bodyYaw = p.bodyRoll = 0
        p.headPitch = .08
        p.headShift.set(0, 0, 0)
        p.lidLower = p.lidUpper = p.nict = 0
      }
      step(1/60)
    }
    if (cfg.portrait === 'sweep') shot = [-65 + 130 * frame/(cfg.count-1), 7, .72, 1.03]
    key.position.copy(portraitBase)
    if (shot[4] != null) key.position.set(shot[4], 1.3, 2.6)
    state.light = shot[5] || 'day'
    sun(30)
  } else {
    const dt = 1/(cfg.rate || 30)
    const count = Math.ceil(dt*35)
    for (let s=0;s<count;s++) step(dt/count)
    sun(dt)
    shot = cfg.view || [26, 5, .55, 1.38]
  }
  if (cfg.rail === 'orbit') shot = [frame*360/cfg.count, 8+11*Math.sin(2*Math.PI*frame/cfg.count), .34, 1.98]
  if (cfg.rail === 'lift') shot = [36 + rider.rotation.y*180/Math.PI,-8,.042,.46]
  const [az,el,cy,span] = shot
  const distance = 5
  camera.clearViewOffset()
  camera.zoom = 1
  camera.fov = 360/Math.PI * Math.atan(.5*span/distance)
  camera.updateProjectionMatrix()
  bird.root.getWorldPosition(point)
  aim.set(point.x,point.y+cy,point.z+(shot[6]??0))
  camera.position.setFromSphericalCoords(distance,(90-el)*Math.PI/180,az*Math.PI/180).add(aim)
  camera.lookAt(aim)
  camera.updateMatrixWorld(true)
  camera.getWorldDirection(front).negate()
  right.crossVectors(camera.up,front).normalize()
  post.focusOn(aim)
  study.render(life.t)
  const rig = bird.rig
  if (cfg.action === 'sip' && frame === 55 && !nectar.active) throw Error('No visit')
  const xyz = (v) => v.toArray().map(x=>+x.toFixed(6))
  const bone = (name) => xyz(rig.bones[name].getWorldPosition(new V()))
  function support(s) {
    const station = rig.bones['foot.'+s].getWorldPosition(new V())
    const f = testAt(station.x,expected)
    const error = f ? station.distanceTo(f.point.add(sway.at(station.x, new V()))) : null
    return {origin:xyz(station),angle:rig.bones['toe.'+s+'.2'].rotation.x,
      curl:rig.bones['distal.toe.'+s+'.2']?.rotation.x,scale:rig.bones['foot.'+s].scale.x,
      error,eye:rig.eyes[s].eye.quaternion.angleTo(rig.rest['eye.'+s].quat)}
  }
  return {time,shot,grip:bird.pose.grip,breath:bird.pose.breath,blink:bird.pose.nict,
    lower:bird.pose.lidLower,root:xyz(point),tip:xyz(billTip(new V())),bill:bone('bill'),
    feet:['L','R'].map(support),
    bones:rig.list.length,flight:bird.feathers.flight.geometry.attributes.position.count}
}
