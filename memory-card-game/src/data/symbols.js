const iconModules = import.meta.glob('../icons/*.{svg,png,jpg,jpeg,webp}', {
  eager: true,
})

const symbols = Object.entries(iconModules)
  .map(([path, mod]) => {
    const src = mod.default
    const name = path.split('/').pop().replace(/\.\w+$/, '')
    return { src, name, id: name }
  })

export default symbols
