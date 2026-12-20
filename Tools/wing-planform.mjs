// Offline only. Intersect the unfolded, skinned wing with spanwise stations.
// The union of projected triangle intervals counts overlaps once and leaves
// actual gaps open. Positions are in the coordinate system of the wing bones.
import { Vector3 as V } from 'three'

function width(intervals) {
  let total = 0, end = -Infinity
  for (const [lo, hi] of intervals.sort((a,b) => a[0] - b[0])) {
    total += Math.max(0, hi - Math.max(end, lo))
    end = Math.max(end, hi)
  }
  return total
}

function intersect(a, b, j, dir) {
  const t = (j - a.station) / (b.station - a.station)
  return (1 - t) * a.point.dot(dir) + t * b.point.dot(dir)
}

function sections(triangles, vertices, tip, wing, stations, metres) {
  wing.bones[0].updateWorldMatrix(true, true)
  const shoulder = new V().setFromMatrixPosition(wing.bones[0].matrixWorld)
  for (const v of vertices) v.point.copy(v.local).applyMatrix4(v.bone.matrixWorld).sub(shoulder)
  const span = tip.point.length()
  const along = tip.point.clone().normalize()
  for (const v of vertices) v.station = v.point.dot(along) / span * stations - .5
  const inner = new V(0,1,0).transformDirection(wing.bones[1].matrixWorld)
  const outer = new V(0,1,0).transformDirection(tip.bone.matrixWorld)
  const cuts = Array.from({length:stations}, (_,j) => ({
    dir: along.clone().cross(inner.clone().lerp(outer, (j+.5)/stations)).normalize(),
    intervals: [],
  }))
  for (const tri of triangles) {
    const [a,b,c] = tri.sort((x,y) => x.station - y.station)
    for (let j=Math.max(0, Math.ceil(a.station)); j<c.station && j<stations; j++) {
      const {dir,intervals} = cuts[j]
      const u = intersect(a,c,j,dir)
      const v = j < b.station ? intersect(a,b,j,dir) : intersect(b,c,j,dir)
      intervals.push([Math.min(u,v), Math.max(u,v)])
    }
  }
  return cuts.map(c => width(c.intervals) * span * metres**2 / stations)
}

// Sixty phases divide both the normal and the doubled integration grids.
export function measurePlanform(bird, frame, metres, phases = 60, stations = 128) {
  const { wing } = frame
  const { index, attributes } = bird.feathers.flight.geometry
  const { position, skinIndex, uv, aFlight } = attributes
  const vertices = new Map(), triangles = []
  let tip
  for (const i of new Set(index.array)) {
    // Before binding, the open blades have their own triangles. Afterwards
    // aFlight holds their open endpoints on the folded triangles instead.
    const paired = aFlight && aFlight.getW(i) > 0
    const id = paired ? aFlight.getW(i) : skinIndex.getX(i)
    const bone = bird.rig.list[id]
    if (!wing.bones.includes(bone)) continue
    const local = new V().fromBufferAttribute(paired ? aFlight : position, i)
      .applyMatrix4(bird.rig.skeleton.boneInverses[id])
    const v = { bone, local, point: new V() }
    if (bone === wing.primaries.at(-1) && uv.getX(i) === 0 && uv.getY(i) === 1) tip = v
    vertices.set(i, v)
  }
  for (let i=0; i<index.count; i+=3) {
    const tri = [0,1,2].map(k => vertices.get(index.getX(i+k)))
    if (!tri.some(Boolean)) continue
    if (!tri.every(Boolean)) throw Error('Unexpected triangle across wing bindings')
    triangles.push(tri)
  }
  if (!tip || !triangles.length) throw Error('Missing deployed wing geometry')
  // Sweep, centre and stroke plane rotate all sections together. Sample the
  // within-beat flexion once and reuse it for every row of the load table.
  const points = [...vertices.values()]
  const samples = Array.from({length:phases}, (_,i) => {
    frame.sample(i * 2 * Math.PI / phases, 1, 1, 0, 1.26)
    frame.apply()
    return sections(triangles, points, tip, wing, stations, metres)
  })
  const sum = row => row.reduce((a,b) => a+b, 0)
  const mean = values => sum(values) / values.length
  const area = samples.map(sum)
  const meanArea = mean(area)
  if (!(meanArea > 0)) throw Error('Invalid deployed wing area')
  const outerArea = mean(samples.map(row => sum(row.slice(stations/2))))
  const radius2 = samples[0].map((_,j) => ((j+.5)/stations)**2)
  const secondMoment = mean(samples.map(row => sum(row.map((w,j) => w*radius2[j]))))
  const summary = { phases, stations, meanArea, minArea:Math.min(...area), maxArea:Math.max(...area),
    outerArea, outerFraction:outerArea/meanArea, rmsRadiusFraction:Math.sqrt(secondMoment/meanArea) }

  // A single normalisation preserves relative area changes through the beat.
  // Merge fine sections at their RMS radii to preserve the r² force weights.
  function strips(steps, count) {
    const bands = samples.map(row => {
      const bins = Array.from({length:count}, () => ({ area:0, moment:0 }))
      row.forEach((w,j) => {
        const bin = bins[Math.floor((j+.5)*count/stations)]
        bin.area += w
        bin.moment += w * radius2[j]
      })
      return bins
    })
    return Array.from({length:steps}, (_,i) => {
      const t = (i+.5) * phases / steps, k = Math.floor(t), f = t-k
      return bands[k].map((a,j) => {
        const b = bands[(k+1)%phases][j]
        const area = (1-f)*a.area + f*b.area
        const moment = (1-f)*a.moment + f*b.moment
        return { r:area ? Math.sqrt(moment/area) : 0, fraction:area/meanArea }
      })
    })
  }
  return { summary, strips }
}
