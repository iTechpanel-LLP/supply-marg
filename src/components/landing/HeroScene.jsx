import { useEffect, useRef, useSyncExternalStore } from 'react'
import { fetchPublicItems } from '@/lib/publicApi'
import { itemImage, pickItems } from '@/lib/itemImage'

// Where each floating item sits, as a fraction of the visible half width and height.
const SPOTS = [
  [-0.84, 0.52, -1], [0.86, 0.6, -2], [-0.78, -0.2, 0],
  [0.8, -0.08, -1], [-0.6, 0.82, -4], [0.56, 0.86, -5],
]
// On narrow screens the headline fills the width, so items sit lower, beside the phone.
const NARROW_SPOTS = [
  [-0.82, -0.18, 0], [0.82, -0.1, -1], [-0.86, -0.48, 0], [0.84, -0.42, 0],
]

function cardTexture(THREE, image) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')
  context.beginPath()
  context.roundRect(0, 0, 256, 256, 56)
  context.clip()
  context.drawImage(image, 0, 0, 256, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// Phones (either way up) and data saver keep the CSS gradient: the 3D engine is a large download and drains battery.
const SMALL_SCREEN = '(max-width: 767px), (pointer: coarse) and (max-height: 500px)'
const wantsScene = () => !window.matchMedia(SMALL_SCREEN).matches && !navigator.connection?.saveData
const watchScreen = (onChange) => {
  const query = window.matchMedia(SMALL_SCREEN)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

// The "marg": a delivery route in the logo's orange, with a parcel light travelling along it
// and the things vendors deliver floating around it. Decorative, so hidden from screen readers.
export function HeroScene({ items }) {
  const host = useRef(null)
  const show = useSyncExternalStore(watchScreen, wantsScene, () => false)

  useEffect(() => {
    let disposed = false
    let cleanup = () => {}

    if (!show) return undefined

    import('three').then((THREE) => {
      const el = host.current
      if (disposed || !el) return

      let renderer
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      } catch {
        return // no WebGL: the CSS gradient behind stays
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      el.appendChild(renderer.domElement)

      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
      camera.position.z = 14
      const owned = []
      const own = (thing) => {
        owned.push(thing)
        return thing
      }

      const curve = new THREE.CatmullRomCurve3(
        [[-16, -5.5, -5], [-8, -2, -2], [-3, -5, 0], [3, -2.5, -3], [8, -4.5, 0], [16, 0, -5]].map((p) => new THREE.Vector3(...p)),
      )
      for (const [radius, opacity] of [[0.045, 1], [0.22, 0.13]]) {
        scene.add(
          new THREE.Mesh(
            own(new THREE.TubeGeometry(curve, 240, radius, 8)),
            own(new THREE.MeshBasicMaterial({ color: 0xf27536, transparent: true, opacity })),
          ),
        )
      }

      const stopGeometry = own(new THREE.TorusGeometry(0.3, 0.06, 10, 40))
      const stopMaterial = own(new THREE.MeshBasicMaterial({ color: 0xffffff }))
      const stops = [0.2, 0.38, 0.56, 0.74].map((t) => {
        const ring = new THREE.Mesh(stopGeometry, stopMaterial)
        ring.position.copy(curve.getPointAt(t))
        scene.add(ring)
        return ring
      })

      const parcel = new THREE.Mesh(
        own(new THREE.SphereGeometry(0.22, 20, 20)),
        own(new THREE.MeshBasicMaterial({ color: 0xffd2b0 })),
      )
      scene.add(parcel)

      const dots = new Float32Array(420 * 3).map((_, i) => (Math.random() - 0.5) * [44, 26, 16][i % 3] - (i % 3 === 2 ? 6 : 0))
      const dotGeometry = own(new THREE.BufferGeometry())
      dotGeometry.setAttribute('position', new THREE.BufferAttribute(dots, 3))
      const field = new THREE.Points(dotGeometry, own(new THREE.PointsMaterial({ color: 0x6f9bd8, size: 0.06, transparent: true, opacity: 0.8 })))
      scene.add(field)

      const cards = []
      const plane = own(new THREE.PlaneGeometry(1.5, 1.5))
      const addCard = (item, index) => {
        const image = new Image()
        image.src = itemImage(item.image)
        image.onload = () => {
          if (disposed) return
          const material = own(new THREE.MeshBasicMaterial({ map: own(cardTexture(THREE, image)), transparent: true }))
          const card = new THREE.Mesh(plane, material)
          card.userData.index = index
          cards.push(card)
          scene.add(card)
          place()
          draw(performance.now())
        }
      }
      // Without the catalogue the route still animates, just without cards.
      // The server usually sends the items; the names are not shown here, so either language does.
      Promise.resolve(items ?? fetchPublicItems('en'))
        .then((list) => {
          if (!disposed) pickItems(list, SPOTS.length).forEach(addCard)
        })
        .catch(() => {})

      let halfWidth = 1
      let halfHeight = 1
      const place = () => {
        for (const card of cards) {
          const narrow = halfWidth < 5
          const spot = (narrow ? NARROW_SPOTS : SPOTS)[card.userData.index]
          card.visible = Boolean(spot)
          const [x, y, z] = spot ?? SPOTS[card.userData.index]
          const depth = (camera.position.z - z) / camera.position.z
          card.userData.home = [x * halfWidth * depth, y * halfHeight * depth, z]
          card.scale.setScalar(narrow ? 0.6 : 1)
        }
      }
      const resize = () => {
        renderer.setSize(el.clientWidth, el.clientHeight)
        camera.aspect = el.clientWidth / Math.max(1, el.clientHeight)
        camera.updateProjectionMatrix()
        halfHeight = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
        halfWidth = halfHeight * camera.aspect
        place()
        draw(performance.now())
      }

      const pointer = { x: 0, y: 0 }
      // The clock only advances while the scene is playing, so Play carries on where Pause left it.
      let seconds = 2
      let last = null
      const draw = (time) => {
        const playing = !still && document.documentElement.dataset.motion !== 'off'
        if (playing && last !== null) seconds += Math.min(0.1, (time - last) / 1000)
        last = playing ? time : null
        parcel.position.copy(curve.getPointAt((seconds * 0.07) % 1))
        stops.forEach((ring, i) => ring.scale.setScalar(1 + Math.sin(seconds * 2 - i) * 0.12))
        field.rotation.y = Math.sin(seconds * 0.05) * 0.15
        for (const card of cards) {
          const { home, index } = card.userData
          card.position.set(home[0], home[1] + Math.sin(seconds * 0.9 + index * 1.7) * 0.3, home[2])
          card.rotation.set(Math.sin(seconds * 0.5 + index) * 0.18, Math.sin(seconds * 0.7 + index * 2) * 0.45, Math.sin(seconds * 0.4 + index) * 0.08)
        }
        if (playing) {
          camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.04
          camera.position.y += (-pointer.y * 0.8 - camera.position.y) * 0.04
        }
        camera.lookAt(0, 0, 0)
        renderer.render(scene, camera)
      }

      const onPointer = (event) => {
        pointer.x = event.clientX / window.innerWidth - 0.5
        pointer.y = event.clientY / window.innerHeight - 0.5
      }
      window.addEventListener('pointermove', onPointer, { passive: true })
      window.addEventListener('resize', resize)
      resize()

      // Only animate while the hero is on screen.
      let visible = false
      const run = () => {
        last = null
        const playing = !still && document.documentElement.dataset.motion !== 'off'
        renderer.setAnimationLoop(visible && playing ? draw : null)
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        run()
      })
      observer.observe(el)
      const pauseWatch = new MutationObserver(run)
      pauseWatch.observe(document.documentElement, { attributeFilter: ['data-motion'] })

      cleanup = () => {
        observer.disconnect()
        pauseWatch.disconnect()
        window.removeEventListener('pointermove', onPointer)
        window.removeEventListener('resize', resize)
        renderer.setAnimationLoop(null)
        for (const thing of owned) thing.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    })

    return () => {
      disposed = true
      cleanup()
    }
  }, [show, items])

  return <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-0" />
}
