import assert from 'node:assert/strict'
import test from 'node:test'
import { loadBirdModel } from './model.mjs'

const { createBird, createWingbeat, createNectarFlight, createBlossom, Vector3, Group, Scene,
  createFeet, fitVitality, mountainGem, Respiration, fitOptics, ShaderLib } =
  await loadBirdModel()

test('flower stays closed at night even when a visit is requested', () => {
  const bloom = createBlossom(new Scene())
  const base = new Vector3(1.4,0.71,0.2)
  for (let i=0;i<80;i++) bloom.update(base, .05, i/20, 1, true)
  assert.equal(bloom.open,false)
  assert.equal(bloom.charge,.86)
  for (let i=0;i<80;i++) bloom.update(base, .05, i/20, 0, false)
  assert.equal(bloom.open,true)
  assert.ok(bloom.charge > .86)
  const original = bloom.charge
  assert.equal(bloom.drain(3),original)
  assert.equal(bloom.charge,0)
})

function visitRig(bloom) {
  const b = createBird({seed:432, species:mountainGem})
  const feet = createFeet(b, flat, still)
  b.setPerch(flat, [-.25,.65])
  const stabilize = fitVitality(b, { drowsy:0, alert:0 }, () => false)
  const g = new Group()
  g.add(b.root)
  b.root.position.x = .2
  b.mind.quiet = true
  const flower = bloom?.nectar ?? new Vector3(1.4,.71,.2)
  const nectar = createNectarFlight(b,g,flower,bloom?.mouth)
  const beat = createWingbeat(b, nectar)
  b.onPose = pose => { nectar.pose(pose); beat.steer(pose) }
  function step(dt) {
    g.position.set(0,0,0)
    nectar.update(dt)
    b.update(dt)
    beat.update()
    feet(nectar.tuck)
    stabilize(dt)
    g.updateMatrixWorld(true)
  }
  return { b, g, nectar, flower, step }
}

function yaw(bone) {
  const forward = bone.getWorldDirection(new Vector3())
  return Math.atan2(forward.x, forward.z) * 180 / Math.PI
}

test('a glance leads takeoff and the bill clears before backing up and turning home', t => {
  const { b, nectar, flower, step } = visitRig()
  t.after(() => b.dispose())
  const { head, chest } = b.rig.bones
  const rate = 120
  b.mind.pinGaze = [0,0,0] // Start facing forward, independent of idle glances.
  step(1/rate)
  assert.ok(nectar.start())
  const frames = []
  for (let i=1;i<=rate*4;i++) {
    const time = i/rate
    flower.y = .63 + .015*Math.sin(4*time)
    step(1/rate)
    const tip = b.billTip(new Vector3())
    const chestX = chest.getWorldPosition(new Vector3()).x
    frames.push({ time, head:yaw(head), chest:yaw(chest), tipX:tip.x, chestX })
    if (time >= 1.52 && time <= 2.4) {
      assert.ok(tip.distanceTo(flower) < .012, 'sustained contact at step '+i)
      assert.ok(head.getWorldPosition(new Vector3()).x > chestX, 'neck bends away from flower at step '+i)
      for (const side of ['L','R']) {
        const toe = b.rig.bones['distal.toe.'+side+'.2']
        assert.ok(toe.rotation.x > .3, 'feet stay tucked when the flower dips')
      }
    }
  }
  const prep = frames.filter(f => f.time < .34)
  const glance = prep.findIndex(f => f.head > 5)
  assert.ok(glance >= 0 && glance < prep.findIndex(f => f.chest > 5), 'chest follows head before lift')
  assert.ok(prep.every(f => f.head < 60 && Math.abs(f.head-f.chest) < 45), 'modest initial glance')
  const dock = frames.find(f => f.time === 2.4)
  const departure = frames.filter(f => f.time > 2.4 && f.time < 3.68)
  const turn = departure.findIndex(f => f.chest < dock.chest - 15)
  assert.ok(turn > 0 && Math.abs(departure.at(-1).chest) < 25, 'turn back before touchdown')
  const reverse = departure.slice(0,turn)
  assert.ok(reverse.every(f => f.tipX <= flower.x + .012), 'bill pushed deeper on release')
  const clear = reverse.find(f => f.tipX < flower.x - .05)
  assert.ok(clear && reverse.at(-1).chestX < clear.chestX - .05, 'back up facing the flower after clearing it')
})

test('a close perch does not pull the bill back into the moving flower during withdrawal', t => {
  const bloom = createBlossom(new Scene())
  const base = new Vector3(1.4,.71,.2)
  const { b, nectar, flower, step } = visitRig(bloom)
  t.after(() => b.dispose())
  b.root.position.x = .65
  b.mind.pinGaze = [-75,-20,0]
  const dt = 1/120
  for (let i=0;i<600;i++) bloom.update(base,dt,i*dt,0,false)
  step(dt)
  assert.ok(nectar.start())
  let withdrawn = false
  const previous = new Vector3()
  for (let i=1;i<=4/dt;i++) {
    const time = i*dt
    bloom.update(base,dt,5+time,0,true)
    step(dt)
    const before = nectar.sips
    nectar.touch(dt, bloom.drain)
    if (nectar.sips !== before) {
      assert.ok(time >= 1.68 && time < 1.68+dt)
      bloom.brush()
    }
    const root = b.root.getWorldPosition(new Vector3())
    const tip = b.billTip(new Vector3())
    const outward = bloom.mouth.clone().sub(flower)
    if (time >= 1.52 && time <= 2.4) {
      assert.ok(root.distanceTo(previous) < dt*4, 'hover jumped at step '+i)
      const bill = b.rig.bones.bill.getWorldPosition(new Vector3()).sub(tip)
      assert.ok(tip.distanceTo(flower) < .012 && bill.angleTo(outward) < Math.PI/180,
        'bill follows the flower tube at step '+i)
    }
    if (time > 2.4 && yaw(b.rig.bones.chest) > 90) {
      const clearance = tip.sub(bloom.mouth).dot(outward.normalize())
      if (clearance > .04) withdrawn = true
      if (withdrawn) assert.ok(clearance > 0, 'bill crossed the rim again at step '+i)
    }
    previous.copy(root)
  }
  assert.equal(nectar.sips,1)
  assert.ok(withdrawn)
})

test('visits at different simulation rates always return the feet, including every abort phase', () => {
  const { b, g, nectar, step } = visitRig()
  const { bones, rest } = b.rig
  const span = rest.head.worldPos.distanceTo(rest.chest.worldPos)
  const load = []
  b.mind.on('perch', e=>load.push(e.on))
  for (const rate of [36,60,120]) {
    const dt = 1/rate
    for (const cut of [0,.11,.33,.48,.98,1.25,1.34,1.51,1.64,1.92,2.59,3.46,3.8,5]) {
      load.length=0
      let taken=0, cancelled=false
      const visits=nectar.sips
      assert.ok(nectar.start())
      assert.equal(nectar.start(),false)
      const where=new Vector3()
      for (let i=0;i<rate*5 && nectar.active;i++) {
        if (i/rate >= cut) {
          nectar.interrupt()
          nectar.interrupt()
          cancelled=true
        }
        step(dt)
        // Visual bounds on the solved skeleton, including interrupted flights.
        if (load.length === 1) {
          const chest = bones.chest.getWorldPosition(new Vector3())
          const neck = bones.head.getWorldPosition(new Vector3()).sub(chest)
          const body = chest.sub(bones.hips.getWorldPosition(new Vector3()))
          const at = `rate ${rate}, cut ${cut}, step ${i+1}`
          assert.ok(Math.abs(yaw(bones.head)-yaw(bones.chest)) < 45, 'head twist at '+at)
          assert.ok(Math.abs(neck.length()/span-1) < .10, 'neck stretch at '+at)
          assert.ok(neck.angleTo(body) < 25*Math.PI/180, 'neck bend at '+at)
        }
        const now=b.root.getWorldPosition(new Vector3())
        if (i) assert.ok(now.distanceTo(where) < dt*4, 'bounded displacement at '+cut)
        where.copy(now)
        const amount=nectar.touch(dt, x=>Math.min(1-taken,x))
        if (cancelled) assert.equal(amount,0)
        taken+=amount
      }
      assert.equal(nectar.active,false)
      assert.equal(b.layer('hop').hold,false)
      assert.equal(b.pose.grip,1)
      for (const s of ['L','R']) {
        const toe = b.rig.bones['distal.toe.'+s+'.2']
        assert.ok(Math.abs(toe.rotation.x)<1e-8)
        assert.ok(Math.abs(b.rig.bones['foot.'+s].getWorldPosition(new Vector3()).y)<1e-6)
      }
      assert.equal(b.pose.reachWeight,0)
      assert.equal(g.rotation.y,0)
      assert.ok(where.distanceTo(new Vector3(.2,0,0))<1e-5)
      assert.ok(load.length===0 || (load.length===2 && !load[0] && load[1]))
      if (cut < 1.66) assert.equal(taken,0)
      if (cut===1.92) assert.ok(taken>0 && taken<.65)
      if (cut>2.5) assert.ok(taken>.9 && taken<=1)
      assert.equal(nectar.sips-visits, taken>0 ? 1 : 0)
    }
  }
  b.dispose()
})

function flat(x, out) {
  out.point.set(x,0,0)
  out.up.set(0,1,0)
  out.tangent.set(1,0,0)
  out.radius=mountainGem.legs.perchRadius
  return out
}
const still = { at: (_,v) => v.set(0,0,0) }

test('opposing, weighted digits stay anchored on a curved, moving twig and fold on clearance', () => {
  const bird=createBird({species:mountainGem,seed:1})
  const {bones,list}=bird.rig
  assert.equal(list.length,92)
  const bare=bird.root.getObjectByName('bird.bare')
  const {skinWeight,skinIndex}=bare.geometry.attributes
  const ids=new Set()
  for(let i=0;i<skinWeight.count;i++) {
    const w=skinWeight.getY(i)
    assert.ok(Math.abs(skinWeight.getX(i)+w-1)<1e-6)
    if(w>0 && w<1) ids.add(list[skinIndex.getY(i)].name)
  }
  assert.equal(ids.size,8)
  const at=(x,out)=>{
    flat(x,out)
    out.point.set(x,x*x*.3,.12*x)
    out.tangent.set(1,.6*x,.12).normalize()
    out.up.addScaledVector(out.tangent,-out.tangent.y).normalize()
    out.radius*=1-.18*x
    return out
  }
  const sway={ at:(x,v)=>v.set(0,.016*x,.023*x) }
  const feet=createFeet(bird,at,sway)
  bird.root.position.x=.2
  bird.setPerch(at,[-.25,.65])
  bird.mind.quiet=true
  const pos=new Vector3()
  const check=()=>{
    for(const s of ['L','R']) {
      const foot=bones['foot.'+s]
      foot.getWorldPosition(pos)
      assert.ok(Math.abs(pos.y-.3*pos.x**2-.016*pos.x)<1e-6)
      assert.ok(Math.abs(pos.z-.143*pos.x)<1e-6)
      assert.ok(Math.abs(1-.18*pos.x-foot.scale.x)<1e-6)
    }
  }
  bird.update(1/60)
  feet()
  check()
  assert.ok(bird.hopBy(.2))
  for (let i=0;i<50;i++) {
    bird.update(1/60)
    feet()
    if (bird.pose.grip===1) check()
  }
  assert.ok(Math.abs(bird.root.position.x-.4)<1e-6)
  for(const [height,sign] of [[.024,-1],[.3,1],[.024,-1]]) {
    bird.update(1/60)
    bird.root.position.y=.048+height
    bird.pose.grip=0
    feet()
    const x=id=>bones['distal.toe.R.'+id].rotation.x
    assert.ok(x(2)*sign>0 && x(4)*sign<0)
    assert.ok(Number.isFinite(bones['tarsus.L'].scale.z))
  }
  bird.dispose()
})

test('the material uses shadowed directional light and retains the original feather uniforms', () => {
  const b=createBird({species:mountainGem,seed:1})
  const material=b.feathers.contour.material
  fitOptics(material)
  const src={...ShaderLib.standard,uniforms:{}}
  material.onBeforeCompile(src,{})
  const f=src.fragmentShader
  const lobe=f.indexOf('reflection += band')
  assert.ok(lobe>f.indexOf('getDirectionalLightInfo(') && lobe>f.indexOf('getShadow('))
  assert.match(f,/reflectedLight.directSpecular \+= sunReturn/)
  assert.ok(!f.includes('totalEmissiveRadiance +='))
  assert.equal(src.uniforms.uFlash,b.plumage.uFlash)
  b.dispose()
})

test('subtle, sleep and freeze reduce excursion, eye rotation stays bounded and resets at rest', () => {
  function peak(sleep,still,subtle) {
    const cycle=new Respiration()
    let high=0
    for (let i=0;i<600;i++) {
      cycle.step(1/60,sleep,.3,still,false,subtle)
      if (i>240) high=Math.max(high, Math.abs(cycle.chest))
    }
    return high
  }
  const normal=peak(0,false,false)
  assert.ok(peak(1,false,false)<normal*.6)
  assert.ok(peak(0,true,false)<normal*.4)
  assert.ok(peak(0,false,true)<normal*.7)
  const b=createBird({species:mountainGem,seed:1})
  const life={drowsy:0,alert:0}
  const stabilize=fitVitality(b,life,()=>false)
  const rest=b.rig.rest['eye.L'].quat
  const motion=()=>b.rig.eyes.L.eye.quaternion.angleTo(rest)
  stabilize(1/60)
  b.rig.bones.head.rotateY(.016)
  stabilize(1/60)
  assert.ok(motion()>.001 && motion()<.016)
  b.rig.bones.head.rotateY(1)
  stabilize(1/60)
  assert.ok(motion()<1e-6)
  life.drowsy=1
  for(let i=0;i<100;i++) { b.update(1/60); stabilize(1/60) }
  assert.ok(motion()<1e-6)
  b.dispose()
})
