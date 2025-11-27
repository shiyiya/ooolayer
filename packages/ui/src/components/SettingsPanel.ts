import { $ } from '@oplayer/core'
import type { UIInterface } from '../types'

const settingsCls = $.css({
  'border-radius': '4px',
  width: '270px',
  'font-size': '12px',

  '& > div': {
    padding: '10px 20px'
  }
})

const name = $.css({
  color: '#fff',
  'margin-bottom': '6px'
})

const options = $.css({
  display: 'flex',
  gap: '8px',
  'margin-bottom': '15px'
})

const option = $.css({
  'border-radius': '3px',
  background: 'rgba(255, 255, 255, 0.3)',
  color: '#fff',
  cursor: 'pointer',
  'text-align': 'center',
  flex: '1 1 auto',
  'line-height': '22px'
})

const active = $.css({
  background: 'var(--primary-color)'
})

const checkboxGroup = $.css({
  display: 'grid',
  'grid-template-columns': '1fr 1fr',
  gap: '10px',
  'margin-bottom': '10px'
})

const checkmark = $.css({
  position: 'absolute',
  left: 0,
  top: 0,
  height: '1em',
  width: '1em',
  'border-radius': '2px',
  'background-color': 'rgba(255, 255, 255, 0.3)',

  '&::after': {
    content: "''",
    position: 'absolute',
    display: 'none',
    left: '0.35em',
    top: '0.1em',
    width: '0.25em',
    height: '0.5em',
    border: 'solid var(--shadow-background-color)',
    'border-width': '0 2px 2px 0',
    transform: 'rotate(45deg)'
  }
})

const checkbox = $.css({
  position: 'relative',
  padding: '0 1.5em',
  cursor: 'pointer',
  color: '#fff',
  height: '1em',
  'line-height': '1em',

  '& input': {
    position: 'absolute',
    opacity: 0,
    cursor: 'pointer',
    height: 0,
    width: 0,

    [`&:checked ~ .${checkmark}`]: {
      'background-color': 'var(--primary-color)',

      '&::after': {
        display: 'block'
      }
    }
  }
})

const render = (it: UIInterface, $el: HTMLDivElement) => {
  const { player } = it
  player.$root.classList.add(
    $.css({
      display: 'flex',
      'justify-content': 'center',
      'align-items': 'center',

      [`& video`]: {
        width: 'auto',
        'object-fit': 'fill'
      }
    })
  )

  type AutoplayMode = 'autoPause' | 'autoPlay'
  interface Settings {
    autoplayMode: AutoplayMode
    autoplay: boolean
    mirror: boolean
    loop: boolean
    aspect: string
  }

  const STORAGE_KEY = 'ooolayer.settings'

  const defaults: Settings = {
    autoplayMode: 'autoPause',
    autoplay: Boolean(player.options.autoplay),
    mirror: false,
    loop: false,
    aspect: 'auto'
  }

  const loadSettings = (): Settings => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return { ...defaults }
      const parsed = JSON.parse(raw)
      return { ...defaults, ...parsed } as Settings
    } catch {
      return { ...defaults }
    }
  }

  const saveSettings = (s: Settings) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
    } catch {
      // ignore
    }
  }

  const settings = loadSettings()

  const $dom = $.create(
    `div.${settingsCls}`,
    {},
    `
<div>
    <div class="${name}">播放方式</div>
    <div class="${options}">
        <div class="${option} ${settings.autoplayMode === 'autoPause' ? active : ''}" data-mode="autoPause">自動切集</div>
        <div class="${option} ${settings.autoplayMode === 'autoPlay' ? active : ''}" data-mode="autoPlay">播完暫停</div>
    </div>

    <div class="${name}">影片比例</div>
    <div class="${options}">
        <div class="${option} ${settings.aspect === 'auto' ? active : ''}" data-aspect="auto">自動</div>
        <div class="${option} ${settings.aspect === '4:3' ? active : ''}" data-aspect="4:3">4:3</div>
        <div class="${option} ${settings.aspect === '16:9' ? active : ''}" data-aspect="16:9">16:9</div>
    </div>

    <div class="${name}">其他設置</div>
    <div class="${checkboxGroup}">
        <label class="${checkbox}">
            <input type="checkbox" ${settings.autoplay ? 'checked' : ''} data-setting="autoplay" />
            <span class="${checkmark}"></span>
            自動播放
        </label>

        <label class="${checkbox}">
            <input type="checkbox" ${settings.mirror ? 'checked' : ''} data-setting="mirror" />
            <span class="${checkmark}"></span>
            镜像界面
        </label>

        <label class="${checkbox}">
            <input type="checkbox" ${settings.loop ? 'checked' : ''} data-setting="loop" />
            <span class="${checkmark}"></span>
            洗脑循环
        </label>
    </div>
</div>`
  ) as HTMLDivElement

  const findOptionsContainer = (attr: string) =>
    Array.from($dom.querySelectorAll(`.${options}`)).find((c) => c.querySelector(`[data-${attr}]`)) as
      | HTMLElement
      | undefined

  const modeContainer = findOptionsContainer('mode')
  modeContainer?.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest(`.${option}`) as HTMLElement | null
    const mode = target?.dataset.mode as AutoplayMode | undefined
    if (!mode) return
    settings.autoplayMode = mode
    saveSettings(settings)
    modeContainer.querySelectorAll(`.${option}`).forEach((el) => el.classList.remove(active))
    target?.classList.add(active)
  })

  const aspectContainer = findOptionsContainer('aspect')
  aspectContainer?.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest(`.${option}`) as HTMLElement | null
    const aspect = target?.dataset.aspect
    if (!aspect) return
    settings.aspect = aspect
    saveSettings(settings)
    aspectContainer.querySelectorAll(`.${option}`).forEach((el) => el.classList.remove(active))
    target.classList.add(active)
    player.$video.style.aspectRatio = aspect === 'auto' ? '' : aspect.replace(':', '/')
  })

  $dom.querySelectorAll('input[data-setting]').forEach((input) => {
    input.addEventListener('change', (e) => {
      const el = e.target as HTMLInputElement
      const key = el.dataset.setting as keyof Settings
      const value = el.checked
      if (key === 'autoplay' || key === 'mirror' || key === 'loop') {
        settings[key] = value as any
        saveSettings(settings)
      }

      if (key === 'mirror') {
        if (value) {
          player.$video.style.transform = 'scaleX(-1)'
        } else {
          player.$video.style.transform = ''
        }
      }

      if (key === 'loop') {
        player.$video.loop = value
      } else if (key === 'autoplay') {
        player.$video.autoplay = value
      }
    })
  })

  // apply settings
  player.on('ended', () => {
    if (settings.autoplayMode === 'autoPause') {
      player.emit('autonext')
    }
  })

  if (settings.autoplay && !player.options.autoplay) {
    player.$video.autoplay = true
    player.once('canplay', () => {
      player.play()
    })
  }

  if (settings.mirror) {
    const mirrorInput = $dom.querySelector('input[data-setting="mirror"]') as HTMLInputElement
    mirrorInput.click()
  }
  if (settings.loop) {
    const loopInput = $dom.querySelector('input[data-setting="loop"]') as HTMLInputElement
    loopInput.click()
  }
  if (settings.aspect !== 'auto') {
    const aspectOption = aspectContainer?.querySelector(
      `div[data-aspect="${settings.aspect}"]`
    ) as HTMLElement
    aspectOption.click()
  }

  $.render($dom, $el)
}

export default render
