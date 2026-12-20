declare module '*.glb' {
  const bytes: Uint8Array<ArrayBuffer>
  export default bytes
}
interface Window {
  initial?: Partial<import('./cycle').Settings>
  webkit?: { messageHandlers: { perch: { postMessage: (v: unknown) => void } } }
  perch?: {
    set: (v: Partial<import('./cycle').Settings>) => void
    pause: (p: boolean) => void
    input: (x: number, y: number, click: boolean) => void
    action: (a: string) => void
    orbit: (dx: number, dy: number, zoom: number) => void
    capture?: (tag: string) => void
    thumbnail: () => void
    explain: () => Record<string, unknown>
    info: () => Record<string, unknown>
  }
}
