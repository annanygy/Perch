// Inserted only in the image driver. Collect the actual source and
// destination coordinates sent to WebGL, independently of the planner.
const observed = []
const captureBlit = glp.blitFramebuffer
glp.blitFramebuffer = function(...args) {
  if (args[8] & this.DEPTH_BUFFER_BIT) {
    const [x,y,r,t] = args
    if (args.join() !== [x,y,r,t,x,y,r,t,this.COLOR_BUFFER_BIT | this.DEPTH_BUFFER_BIT,this.NEAREST].join())
      throw Error('Not a joint unscaled resolve')
    observed.push([x,y,r,t])
  }
  return captureBlit.apply(this,args)
}
function verifyResolve(info) {
  const region = info.region
  if (!region?.active) return
  const {renderWidth:w,renderHeight:h} = info
  let end = 0, pixels = 0
  for (const [x,y,r,t] of observed) {
    requireState(x>=end && r>x && r<=w && y>=0 && t>y && t<=h, 'overlap or out-of-range resolve')
    requireState(!(x%8 || y%8 || (r!==w && r%8) || (t!==h && t%8)), 'partial interior depth tile')
    pixels += (r-x)*(t-y)
    end = r
  }
  requireState(observed.length===region.rects && pixels>0 && pixels<w*h &&
    pixels/(w*h)===region.fraction && info.hybrid.mode!=='full', 'inconsistent resolved area')
}
