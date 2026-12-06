declare module 'mpegts.js' {
  interface MpegtsPlayer {
    attachMediaElement(el: HTMLMediaElement): void
    load(): void
    play(): Promise<void> | void
    pause(): void
    destroy(): void
    on(event: string, listener: (...args: unknown[]) => void): void
  }

  interface MpegtsLib {
    isSupported(): boolean
    createPlayer(conf: { type: string; isLive?: boolean; url: string }): MpegtsPlayer
  }

  const mpegts: MpegtsLib
  export default mpegts
}

declare module 'hls.js' {
  export default class Hls {
    static isSupported(): boolean
    loadSource(url: string): void
    attachMedia(el: HTMLMediaElement): void
    destroy(): void
    on(event: string, listener: (...args: unknown[]) => void): void
  }
}
