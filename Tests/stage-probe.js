// Inserted inside post.render only for the --stages build. Retain the exact
// active materials, samplers, focus, projection and light of the last frame.
// Rebuild the full picture before each test to refresh every dependency.
window.renderPerchStage = (stage) => {
  if (dofPasses.length !== 3 || !lens.uAperture.value || wire) throw Error('Expected the open three-pass lens')
  if (stage === 'full') drawPicture(scene, camera)
  if (stage === 'shadow') {
    // r187 needs an active render state for renderBufferDirect. Use an
    // empty pass with no clear, and the actual scene's light and casters.
    const lights = []
    scene.traverseVisible(o => { if (o.isLight && o.castShadow) lights.push(o) })
    const after = fsScene.onAfterRender, auto = renderer.autoClear
    try {
      renderer.autoClear = false
      quad.visible = false
      fsScene.onAfterRender = () => renderer.shadowMap.render(lights, scene, camera)
      renderer.render(fsScene, fsCam)
    } finally {
      fsScene.onAfterRender = after
      quad.visible = true
      renderer.autoClear = auto
    }
  } else if (stage === 'scene') {
    renderer.setRenderTarget(sceneRT)
    renderer.render(scene, camera)
  } else if (stage === 'grade' || stage === 'full' || stage === 'color') {
    quad.material = gradeMat
    renderer.setRenderTarget(null)
    const old = gradeMat.uniforms.uDof.value
    try {
      if (stage === 'color') gradeMat.uniforms.uDof.value = 0
      renderer.render(fsScene, fsCam)
    } finally {
      gradeMat.uniforms.uDof.value = old
    }
  } else {
    const pass = ['pack', 'tile', 'gather'].indexOf(stage)
    if (pass < 0) throw Error('Unknown stage ' + stage)
    const [material, rt] = dofPasses[pass]
    quad.material = material
    renderer.setRenderTarget(rt)
    renderer.render(fsScene, fsCam)
  }
  renderer.setRenderTarget(null)
}
