declare module 'three' {
  export class Vector3 {
    constructor(x?: number, y?: number, z?: number)
    set(x: number, y: number, z: number): this
    x: number
    y: number
    z: number
  }
  export class Color {
    constructor(hex?: number | string)
    setHSL(h: number, s: number, l: number): this
    r: number
    g: number
    b: number
  }
  export class BufferGeometry {
    setAttribute(name: string, attr: BufferAttribute): this
    computeBoundingSphere(): void
    dispose(): void
    boundingSphere?: { center: Vector3; radius: number }
  }
  export class BufferAttribute {
    constructor(array: ArrayLike<number>, itemSize: number)
  }
  export class PointsMaterial {
    constructor(opts: { size?: number; vertexColors?: boolean; sizeAttenuation?: boolean })
    size: number
    dispose(): void
  }
  export class Points {
    constructor(geo: BufferGeometry, mat: PointsMaterial)
    geometry: BufferGeometry
    material: PointsMaterial
    rotation: { x: number; y: number }
    position: Vector3
  }
  export class PerspectiveCamera {
    constructor(fov: number, aspect: number, near: number, far: number)
    position: Vector3
    lookAt(v: Vector3): void
    aspect: number
    updateProjectionMatrix(): void
  }
  export class Scene {
    add(obj: unknown): void
    remove(obj: unknown): void
    background: Color | null
  }
  export class WebGLRenderer {
    constructor(opts: { canvas: HTMLCanvasElement; antialias?: boolean; alpha?: boolean })
    setSize(w: number, h: number, updateStyle?: boolean): void
    setPixelRatio(r: number): void
    render(scene: Scene, camera: PerspectiveCamera): void
    dispose(): void
    domElement: HTMLCanvasElement
  }
}

declare module 'ol/Map.js' {
  export default class Map {
    constructor(opts: Record<string, unknown>)
    setTarget(el: HTMLElement | string | undefined): void
    getView(): {
      setZoom(z: number): void
      setCenter(c: number[]): void
    }
    addLayer(layer: unknown): void
    removeLayer(layer: unknown): void
    addOverlay(o: unknown): void
    on(type: string, fn: (evt: { pixel: number[]; coordinate: number[] }) => void): void
    forEachFeatureAtPixel(
      pixel: number[],
      cb: (feature: unknown) => unknown,
    ): unknown
    updateSize(): void
  }
}

declare module 'ol/View.js' {
  export default class View {
    constructor(opts: Record<string, unknown>)
  }
}

declare module 'ol/layer/Tile.js' {
  export default class TileLayer {
    constructor(opts: Record<string, unknown>)
  }
}

declare module 'ol/layer/Vector.js' {
  export default class VectorLayer {
    constructor(opts: Record<string, unknown>)
    setVisible(v: boolean): void
  }
}

declare module 'ol/source/OSM.js' {
  export default class OSM {
    constructor(opts?: Record<string, unknown>)
  }
}

declare module 'ol/source/XYZ.js' {
  export default class XYZ {
    constructor(opts?: Record<string, unknown>)
  }
}

declare module 'ol/ol.css'

declare module 'ol/source/Vector.js' {
  export default class VectorSource {
    constructor(opts?: Record<string, unknown>)
    addFeatures(features: unknown[]): void
    clear(): void
  }
}

declare module 'ol/format/GeoJSON.js' {
  export default class GeoJSON {
    constructor(opts?: Record<string, unknown>)
    readFeatures(data: unknown): unknown[]
    writeFeatureObject(feature: unknown): {
      type?: string
      properties?: Record<string, unknown>
      geometry?: unknown
    }
  }
}

declare module 'ol/Overlay.js' {
  export default class Overlay {
    constructor(opts: Record<string, unknown>)
    setPosition(coord: number[] | undefined): void
  }
}

declare module 'ol/proj.js' {
  export function fromLonLat(coord: number[], projection?: string): number[]
}

declare module 'ol/control.js' {
  export function defaults(opts?: Record<string, unknown>): unknown
}
