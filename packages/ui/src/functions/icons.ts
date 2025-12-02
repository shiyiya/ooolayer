import expandSvg from '../icons/fullscreen-enter.svg?raw'
import compressSvg from '../icons/fullscreen-exit.svg?raw'
import loopSvg from '../icons/loop.svg?raw'
import pauseSvg from '../icons/pause.svg?raw'
import pipEnterSvg from '../icons/pip-enter.svg?raw'
import pipExitSvg from '../icons/pip-exit.svg?raw'
import playSvg from '../icons/play.svg?raw'
import screenshotSvg from '../icons/screenshot.svg?raw'
import settingsSvg from '../icons/settings.svg?raw'
import volumeOffSvg from '../icons/sound-off.svg?raw'
import volumeSvg from '../icons/sound-on.svg?raw'
import speedSvg from '../icons/speed.svg?raw'
import subtitleSvg from '../icons/subtitles.svg?raw'
import qualitySvg from '../icons/quality.svg?raw'
import langSvg from '../icons/lang.svg?raw'

import type { UiConfig } from '../types'

export const ICONS_MAP = {
  play: playSvg,
  pause: pauseSvg,
  volume: [volumeSvg, volumeOffSvg],
  fullscreen: [expandSvg, compressSvg],
  pip: [pipEnterSvg, pipExitSvg],
  setting: settingsSvg,
  screenshot: screenshotSvg,
  playbackRate: speedSvg,
  subtitle: subtitleSvg,
  loop: loopSvg,
  quality: qualitySvg,
  lang: langSvg,
  progressIndicator: null,
  loadingIndicator: null,
  previous: null,
  next: null,
  // plugins
  chromecast: null,
  airplay: null,
  danmaku: null,
  playlist: null,
  webfullscreen: [
    `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" style="display: block;"><path fill="#888888" d="M512 942.1C274.8 942.1 81.9 749.2 81.9 512S274.8 81.9 512 81.9 942.1 274.8 942.1 512 749.2 942.1 512 942.1zm0-798.7c-203.3 0-368.6 165.4-368.6 368.6S308.7 880.6 512 880.6 880.6 715.3 880.6 512 715.3 143.4 512 143.4z"></path><path fill="#ffffff" d="M649 355.4c-12 12-12 31.5 0 43.4l21.8 21.8 73.8 73.8c9.8 9.8 9.8 25.6 0 35.4l-73.8 73.8-21.8 21.7c-12 12-12 31.5 0 43.4 12 12 31.5 12 43.4 0l100.1-100.1c31.3-31.3 31.3-81.9 0-113.1l-100-100.1c-12-12-31.4-12-43.5 0zM375 668.6c12-12 12-31.5 0-43.4l-21.8-21.8-73.8-73.8c-9.8-9.8-9.8-25.6 0-35.4l73.8-73.8 21.8-21.8c12-12 12-31.5 0-43.4-12-12-31.5-12-43.5-.1L231.4 455.4c-31.3 31.3-31.3 81.9 0 113.1l100.1 100.1c12.1 12.1 31.5 12 43.5 0z"></path></svg>`,
    `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" style="display: block;"><path fill="#888888" d="M512 942.1C274.8 942.1 81.9 749.2 81.9 512S274.8 81.9 512 81.9 942.1 274.8 942.1 512 749.2 942.1 512 942.1zm0-798.7c-203.3 0-368.6 165.4-368.6 368.6S308.7 880.6 512 880.6 880.6 715.3 880.6 512 715.3 143.4 512 143.4z"></path><path fill="#ffffff" d="M252.6 355.4c-12 12-12 31.5 0 43.4l21.8 21.8 73.8 73.8c9.8 9.8 9.8 25.6 0 35.4l-73.8 73.8-21.8 21.8c-12 12-12 31.5 0 43.4 12 12 31.5 12 43.4 0l100.1-100.1c31.3-31.3 31.3-81.9 0-113.1L296 355.3c-12-12-31.4-11.9-43.4.1zM771.4 668.6c12-12 12-31.5 0-43.4l-21.8-21.8-73.8-73.8c-9.8-9.8-9.8-25.6 0-35.4l73.8-73.8 21.8-21.8c12-12 12-31.5 0-43.4-12-12-31.5-12-43.5-.1L627.8 455.4c-31.3 31.3-31.3 81.9 0 113.1L728 668.7c12 12 31.4 11.9 43.4-.1z"></path></svg>`
  ]
}

export namespace Icons {
  export const setupIcons = (icons: UiConfig['icons']) => {
    for (const key in icons) {
      if (Object.prototype.hasOwnProperty.call(icons, key)) {
        ICONS_MAP[key as keyof UiConfig['icons']] = icons[key as keyof UiConfig['icons']]
      }
    }

    return ICONS_MAP
  }

  export const get = <K extends keyof typeof ICONS_MAP>(name: K): (typeof ICONS_MAP)[K] => ICONS_MAP[name]!
}
