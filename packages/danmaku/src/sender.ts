import { Player, $ } from '@oplayer/core'
import Danmaku from 'danmaku'
import { getMode } from './danmaku-parse'
import { Comment } from './types'

function registerInputStyle() {
  const modeSelectionWrap = $.css(`
  display: none;
  box-sizing: border-box;
  width: 216px;
  height: auto;
  padding: 2px 0 0;
  position: absolute;
  bottom: 100%;
  left: 50%;
  margin-left: -108px;
  background: rgba(21,21,21,.9);
  border-radius: 2px;
  user-select: none;`)

  const modeSelectionRowSelection = $.css(`
  display: flex;
  flex-wrap: wrap;
  margin: 8px -8px 0 0;`)

  const danmakuTypeWrap = $.css({
    width: '30px',
    height: '30px',
    padding: '3px 0',
    'line-height': '30px',
    'text-align': 'center',
    color: 'hsla(0,0%,100%,.8)',
    fill: '#757575',
    position: 'relative',
    'box-sizing': 'border-box',
    cursor: 'pointer',

    '&:hover': {
      fill: 'var(--primary-color)'
    },

    [`&:hover .${modeSelectionWrap}`]: { display: 'block' },

    [`& .${modeSelectionRowSelection} label`]: {
      flex: 1,
      'margin-bottom': '8px'
    },

    '& input[type="radio"]': { display: 'none' },

    '& input[type="radio"]:checked + label > div': {
      background: 'var(--primary-color)'
    }
  })

  const danmakuType = $.css(`
    display: inline-flex;
    height: 100%;
    align-items: center;
  `)

  const danmakuTypeIcon = $.css(`
    display: block;
    width: 36px;
    height: 24px;
  `)

  const danmakuTypeSvg = $.css(`width: 100%;height: 100%;`)

  const modeSelectionRow = $.css(`
  min-height: 22px;
  margin: 10px 20px;
  width: 176px;
  line-height: 22px;
  font-size: 12px;`)

  const modeSelectionRowTitle = $.css(`text-align: left;color: #fff; line-height: 16px;`)

  const modeSelectionSpan = $.css(`
    position: relative;
    cursor: pointer;
    border-radius: 2px;
    color: #fff;
    text-align: center;
    margin-right: 8px;
    background: hsla(0,0%,100%,.2);
    font-size: 12px;
  `)

  const colorPickerInput = $.css(`
    outline: none;
    background-color: transparent;
    color: #fff;
    border: 1px solid hsla(0,0%,100%,.2);
    border-radius: 2px;
    padding: 4px 7px;
    margin: 0 auto 8px auto;
    transition: background .2s;
    color:#000;background:#fff;text-shadow: 0px 0px 6px #FFF;text-align: center;
  `)

  const colorPickerWrap = $.css(
    `display: grid;grid-template-columns: repeat(7,auto);width: 100%;justify-items: center;`
  )

  const activeColor = $.css('box-shadow: 0 0 1px 1px #fff;border-color: #000;')

  const colorPicker = $.css(`
  width: 16px;
  height: 16px;
  border: 1px solid rgba(0,0,0,.3);
  box-sizing: border-box;
  border-radius: 2px;
  margin-bottom: 4px;
  cursor: pointer;
  display: inline-block;
  `)

  //已经滑动的颜色 red 未滑动半透明 gray 利用befer和after伪元素实现
  const danmakuSlider = $.css({
    appearance: 'none',
    'margin-left': '20px',
    flex: '1',
    height: '2px',
    'border-radius': '2px',
    cursor: 'pointer',
    outline: 'none',
    background: 'rgba(255,255,255,0.3)',
    color: 'var(--primary-color)',

    ['&::-webkit-slider-thumb']: {
      background: 'var(--primary-color)',
      appearance: 'none',
      width: '12px',
      height: '12px',
      'border-radius': '50%'
    }
  })

  const inputBar = $.css(`
  max-width: 700px;
  width: 100%;
  border-radius: 6px;
  color: #999;
  height:85%;
  min-height:32px;
`)

  const inputBarWrap = $.css(`
  display: flex;
  align-items: center;
  height: 100%;
  flex: 1;
  background:rgba(255, 255, 255, 0.3);
  border-radius: 8px;
`)

  const wrap = $.css(`
    height: 100%;
    display: flex;
    align-items: center;
  `)

  const danmakuMenu = $.css(`
    display: flex;
    align-items: center;
    gap: 12px;
`)

  const danmakuSliderMenu = $.css({
    display: 'flex',
    alignItems: 'center',
    'margin-top': '12px',
    '& > .css-k9lybu': {
      width: '65px'
    }
  })

  const danmakuSettings = $.css(`
  baground: var(--shadow-background-color);
  padding: 12px 20px;
  width: 320px;
  font-size: 12px;
`)

  const input = $.css(`
  flex-grow: 1;
  padding: 0 8px;
  height: 28px;
  border: 0;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  background: none;
  line-height: 28px;
  color: #212121;
  font-size: 12px;
  text-decoration: none;
  outline: none;
  touch-action: manipulation;
`)

  const send = $.css(`
  height: 100%;
  width: 62px;
  min-width: 62px;
  border-radius: 0 6px 6px 0;
  cursor: pointer;
  width: 60px;
  min-width: 60px;
  box-sizing: border-box;
  overflow: hidden;
`)

  const sendBottom = $.css(`
  height: 100%;
  background-color: var(--primary-color,#6668ab);
  color: #fff;
  min-width: 60px;
  outline: none;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
`)

  return {
    inputBar,
    inputBarWrap,
    input,
    send,
    sendBottom,
    danmakuTypeWrap,
    danmakuType,
    danmakuTypeIcon,
    danmakuTypeSvg,
    modeSelectionWrap,
    modeSelectionRow,
    modeSelectionRowTitle,
    modeSelectionRowSelection,
    modeSelectionSpan,
    colorPicker,
    colorPickerInput,
    colorPickerWrap,
    activeColor,
    wrap,
    danmakuMenu,
    danmakuSettings,
    danmakuSlider,
    danmakuSliderMenu
  }
}

export function registerInput(
  player: Player,
  danmaku: Danmaku,
  instance: InstanceType<typeof import('./index').default>
) {
  if (!player.context.ui) return
  const {
    inputBar,
    inputBarWrap,
    input,
    send,
    sendBottom,
    danmakuTypeWrap,
    danmakuType,
    danmakuTypeIcon,
    danmakuTypeSvg,
    modeSelectionWrap,
    modeSelectionRow,
    modeSelectionRowTitle,
    modeSelectionRowSelection,
    modeSelectionSpan,
    colorPickerWrap,
    colorPicker,
    colorPickerInput,
    activeColor,
    wrap,
    danmakuMenu,
    danmakuSettings,
    danmakuSlider,
    danmakuSliderMenu
  } = registerInputStyle()

  const {
    settings,
    options: { onEmit },
    saveSettings
  } = instance

  const $tpl = $.create(
    `div.${inputBar}`,
    {
      style: `display: ${player.isFullScreen || player.$root.classList.contains('css-iphk8q') ? 'block' : 'none'}`
    },
    `
    <div class="${wrap}">
      <div class="${danmakuMenu}">
        <div class="css-1wujzgr css-1loz8ub">
          <button class="css-rte19r">
            <svg viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M22.1 11.8c0-1.1-.1-2.7-.2-3.3-.2-1.9-1.8-3.5-3.7-3.5-.9 0-1.7-.1-2.5-.1l1-1.5c.3-.4.2-1.1-.2-1.4-.5-.3-1.1-.2-1.4.2l-1.9 2.6h-2.7L8.8 2.3c-.3-.5-1-.6-1.4-.3-.5.3-.6.9-.3 1.4l1 1.5c-.7 0-1.4 0-2.2.1C4 5 2.4 6.5 2.1 8.4c-.2 1.1-.2 2.5-.2 4.2 0 2 .1 3.7.3 5.1.3 1.9 1.9 3.3 3.8 3.4h.9c1.2.1 1.8.1 3.6.1.5 0 1-.5 1-1s-.4-.9-1-1c-1.8 0-2.3 0-3.5-.1h-.9c-1 0-1.8-.8-1.9-1.7-.2-1.3-.3-2.9-.3-4.8-.1-1.6 0-2.9.1-3.9.2-1 1-1.7 2-1.8 2.4-.1 4.5-.1 6.1-.1 1.6 0 3.6 0 6.1.1 1 0 1.7.8 1.9 1.8.1.5.1 2 .1 3.1v.9c0 .5.5 1 1 1s1-.5 1-1c-.1-.3-.1-.6-.1-.9z"></path><path d="M14.5 15.1v-.8h2.3V9.6h-1.3c.3-.4.5-.9.7-1.4l-1.1-.4c-.1.6-.4 1.2-.7 1.8h-1.5l.7-.3c-.2-.5-.5-1-.8-1.4l-1 .4c.3.4.6.8.8 1.4h-1.3v4.6h2.2v.8h-2.6v1.1h2.6v.7c.4 0 .7.2 1 .4h.1v-1.1h2.7v-1.1h-2.8zm0-4.5h1.3v.9h-1.3v-.9zm0 1.8h1.3v.9h-1.3v-.9zm-1.1 0v.9h-1.2v-.9h1.2zm0-.9h-1.2v-.9h1.2v.9zM12.5 9.6zM8.4 17c-.3 0-.6 0-.9-.1l.3 1.1h.9c1-.1 1.6-.4 1.7-1.1.1-.6.2-1.9.2-3.8H8.3l.2-1.5h2V8.3H7.3v1h2.1v1.4H7.5l-.3 3.5h2.3c0 1.2 0 1.9-.1 2.3-.2.3-.5.5-1 .5z"></path><path d="M22.8 14.6c-.4-.4-1-.3-1.4.1l-5.1 5.7-2.2-2.3-.1-.1c-.4-.3-1.1-.2-1.4.2-.3.4-.3.9.1 1.3l3 3 .1.1c.4.3 1 .3 1.4-.1L23 16l.1-.1c.2-.4.1-.9-.3-1.3z" fill="#ff7a5e"></path></svg>
          </button>
        </div>

        <!-- icon expand -->
        <div class="css-1wujzgr css-1loz8ub">
          <button class="css-rte19r">
            <svg viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="m16.3 8.2-1.1-.4c-.2.6-.5 1.2-.8 1.8h-1.5l.7-.3c-.2-.5-.5-1-.8-1.4l-1 .3c.3.4.6.8.8 1.4h-1.3v4.6h2.2l.7-1.2c.1-.2.3-.4.5-.5v-.1h.2c.1 0 .3-.1.4-.1h1.6V9.6h-1.3c.2-.5.5-.9.7-1.4zm-4.1 2.4h1.2v.9h-1.2v-.9zm1.2 2.7h-1.2v-.9h1.2v.9zm2.4-2.7v.9h-1.2v-.9h1.2z"></path><path d="M22.1 11.7v-.1c0-1.1-.1-2.6-.2-3.1-.2-1.9-1.8-3.5-3.7-3.5-.9 0-1.8-.1-2.5-.1l1.1-1.5c.2-.4.1-1.1-.3-1.4-.4-.3-1.1-.2-1.4.2l-1.9 2.6h-2.7L8.8 2.3c-.3-.5-.9-.6-1.4-.3s-.6.9-.3 1.4l1 1.5c-.7 0-1.4 0-2.2.1C4 5 2.4 6.5 2.1 8.4c-.2 1.2-.2 2.5-.2 4.2 0 2 .1 3.7.4 5.1.2 1.9 1.8 3.3 3.7 3.4 1.9.1 3.3.1 5.5.1.5 0 1-.5 1-1s-.4-.9-1-1c-1.8 0-3.6 0-5.4-.1-1 0-1.8-.8-1.9-1.7-.2-1.3-.3-2.9-.3-4.8-.1-1.6 0-2.9.1-3.9.2-1 1-1.7 2-1.8 2.4-.1 4.5-.1 6.1-.1 1.6 0 3.6 0 6.1.1 1 0 1.7.8 1.9 1.8 0 .3.1 1.1.1 1.8l.1 1.1c0 .5.5 1 1 1 .3 0 .7-.3.8-.9 0 .1 0 .1 0 0 0 .1 0 .1 0 0zM22.1 11.8z"></path><path d="M10.8 16.2h1.6l.6-1.1h-2.2zM8.4 17c-.3 0-.6 0-.9-.1l.3 1.1h.9c1-.1 1.5-.4 1.7-1 .1-.6.2-1.9.2-3.8H8.3l.2-1.6h2V8.3H7.3v1h2v1.4H7.5l-.3 3.5h2.3c0 1.2 0 1.9-.1 2.3-.2.3-.5.5-1 .5z"></path><path d="m23 17.2-1.8-3c-.2-.4-.6-.6-1-.6h-4.1c-.4 0-.8.2-1 .6l-1.8 3c-.2.4-.2.8 0 1.2l1.8 3.1c.2.4.6.6 1 .6h4.1c.4 0 .8-.2 1-.6l1.8-3.1c.2-.3.2-.8 0-1.2zm-1.7 1.2-1 1.8c-.2.3-.5.5-.9.5H17c-.4 0-.7-.2-.9-.5l-1-1.8c-.2-.3-.2-.7 0-1l1-1.8c.2-.3.5-.5.9-.5h2.4c.4 0 .7.2.9.5l1 1.8c.2.2.2.6 0 1z" fill="#ff7a5e"></path><path d="M18.2 16.4c-.8 0-1.4.6-1.4 1.4 0 .8.6 1.4 1.4 1.4.8 0 1.4-.6 1.4-1.4 0-.7-.7-1.4-1.4-1.4z" fill="#ff7a5e"></path></svg>
          </button>

          <div class="css-gcl3b7 ${danmakuSettings}">

            <div class="css-k9lybu">按類型屏蔽</div>
            <div class="css-pnoun6">
              <div class="css-1vk4low ${settings.shieldTypes?.includes('rtl') ? 'css-1h2n2bk' : ''}" data-mode="rtl">滾動</div>
              <div class="css-1vk4low ${settings.shieldTypes?.includes('top') ? 'css-1h2n2bk' : ''}" data-mode="top">頂部</div>
              <div class="css-1vk4low ${settings.shieldTypes?.includes('bottom') ? 'css-1h2n2bk' : ''}" data-mode="bottom">底部</div>
              <div class="css-1vk4low ${settings.shieldTypes?.includes('ltr') ? 'css-1h2n2bk' : ''}" data-mode="ltr">反向</div>
              <div class="css-1vk4low ${settings.shieldTypes?.includes('?') ? 'css-1h2n2bk' : ''}" data-mode="?">高級</div>
            </div>

            <div class="css-k9lybu">描邊類型</div>
            <div class="css-pnoun6">
              <div class="css-1vk4low ${settings.borderType == 0 ? 'css-1h2n2bk' : ''}" data-mode="0">重墨</div>
              <div class="css-1vk4low ${settings.borderType == 1 ? 'css-1h2n2bk' : ''}" data-mode="1">描邊</div>
              <div class="css-1vk4low ${settings.borderType == 2 ? 'css-1h2n2bk' : ''}" data-mode="2">45°投影</div>
            </div>

            <div class="${danmakuSliderMenu}">
              <div class="css-k9lybu">透明度</div>
              <input type="range" min="1" max="100" step="1" value="${settings.opacity}" class="${danmakuSlider}" />
            </div>

             <div class="${danmakuSliderMenu}">
              <div class="css-k9lybu">顯示區域</div>
              <input type="range" min="25" max="100" step="25" value="${settings.area}" class="${danmakuSlider}" />
            </div>

            <div class="${danmakuSliderMenu}">
              <div class="css-k9lybu">彈幕字號</div>
              <input type="range" min="50" max="170" step="1" value="${settings.fontSize}" class="${danmakuSlider}" />
            </div>

            <div class="${danmakuSliderMenu}">
              <div class="css-k9lybu">彈幕速度</div>
              <input type="range" min="20" max="100" step="20" value="${settings.speed}" class="${danmakuSlider}" />
            </div>

          </div>
        </div>
      </div>

      <div class="${inputBarWrap}">
        <div class="${danmakuTypeWrap}">
          <span class="${danmakuType}">
            <span class="${danmakuTypeIcon}">
            <svg class="${danmakuTypeSvg}" viewBox="0 0 22 22" version="1.1" xmlns="http://www.w3.org/2000/svg" style="fill: rgb(255, 255, 255); display: block;"><path d="M7 15c.4 0 .7-.2.9-.6l.7-1.6h5l.7 1.6c.1.4.5.6.9.6.7 0 1.2-.7.9-1.3l-3.9-9c-.3-.4-.7-.7-1.2-.7s-.9.3-1.1.7l-3.9 9c-.2.6.3 1.3 1 1.3zm4-9 1.9 5H9.1L11 6z"></path><path d="M17 18H5c-.6 0-1-.4-1-1s.4-1 1-1h12c.6 0 1 .4 1 1s-.4 1-1 1z" fill="#ff7a5e"></path></svg>
            </span>
          </span class="${inputBarWrap}">
          <div class="${modeSelectionWrap}">
            <div class="${modeSelectionRow}">
              <div class="${modeSelectionRowTitle}">字号</div>
              <div class="${modeSelectionRowSelection}">
                <input type="radio" id="font-size-s" name="font-size" value="18">
                <label for=font-size-s>
                  <div class="${modeSelectionSpan}" data-type="fontsize">
                    <span>小</span>
                  </div>
                </label>
                <input type="radio" id="font-size-m" name="font-size" value="25" checked>
                <label for=font-size-m>
                  <div class="${modeSelectionSpan}" data-type="fontsize">
                    <span>标准</span>
                  </div>
                </label>
              </div>
            </div>
            <div class="${modeSelectionRow}">
              <div class="${modeSelectionRowTitle}">模式</div>
              <div class="${modeSelectionRowSelection}">
                <input type="radio" id="mode-s" name="mode" value="1" checked>
                <label for="mode-s">
                  <div class="${modeSelectionSpan}" data-type="mode">
                    <span>滚动</span>
                  </div>
                </label>
                <input type="radio" id="mode-t" name="mode" value="5">
                <label for="mode-t">
                  <div class="${modeSelectionSpan}" data-type="mode">
                    <span>顶部</span>
                  </div>
                </label>
                <input type="radio" id="mode-b" name="mode" value="4">
                <label for="mode-b">
                  <div class="${modeSelectionSpan}" data-type="mode">
                    <span>底部</span>
                  </div>
                </label>
              </div>
            </div>
            <div class="${modeSelectionRow}">
              <div class="${modeSelectionRowTitle}">颜色</div>
              <div class="${modeSelectionRowSelection}">
                <input class="${colorPickerInput}" value="#FFFFFF" >
                  <div class="${colorPickerWrap}">
                ${[
                  '#FE0302',
                  '#FF7204',
                  '#FFAA02',
                  '#FFD302',
                  '#FFFF00',
                  '#A0EE00',
                  '#00CD00',
                  '#019899',
                  '#4266BE',
                  '#89D5FF',
                  '#CC0273',
                  '#222222',
                  '#9B9B9B',
                  '#FFFFFF'
                ]
                  .map((color, i) => {
                    return `<span class="${colorPicker} ${
                      i == 13 ? activeColor : ''
                    }" style="background-color: ${color};" data-value="${color}"></span>`
                  })
                  .join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
        <input class="${input}" placeholder="发个友善的弹幕见证当下"/>
        <div class="${send}">
          <div class="${sendBottom}">发送</div>
        </div>
      </div>
    </div>`
  )
  const $colorPickerInput = $tpl.querySelector<HTMLInputElement>(`.${colorPickerInput}`)!
  const $colorPickerWrap = $tpl.querySelector<HTMLInputElement>(`.${colorPickerWrap}`)!

  $colorPickerInput.oninput = function (e: Event) {
    ;(<HTMLInputElement>e.target).style.backgroundColor = (<HTMLInputElement>e.target).value
  }
  $colorPickerWrap.onclick = function (e: Event) {
    const target = e.target as HTMLSpanElement
    if (target.tagName == 'SPAN') {
      $colorPickerInput.style.backgroundColor = $colorPickerInput.value = target.getAttribute('data-value')!

      Array.from(target.parentElement!.children).forEach((it) => it.classList.remove(activeColor))
      target.classList.add(activeColor)
    }
  }

  const parent = player.context.ui.$controllerBottom
  const $input = $tpl.querySelector<HTMLInputElement>(`.${input}`)!
  parent.insertBefore($tpl, parent.children[1]!)

  function submit() {
    const fontSize = $tpl.querySelector<HTMLInputElement>('input[name="font-size"]:checked')!.value
    const mode = $tpl.querySelector<HTMLInputElement>('input[name="mode"]:checked')!.value
    const color = $tpl.querySelector<HTMLInputElement>(`.${colorPickerInput}`)!.value || '#FFFFFF'

    if ($input.value) {
      const comment: Comment = {
        mode: getMode(+mode),
        text: $input.value,
        time: player.currentTime,
        style: { color: color, fontSize: `${fontSize}px` }
      }
      if (onEmit?.(comment) || true) {
        const primaryColor = window
          .getComputedStyle(player.context.ui.$root)
          .getPropertyValue('--primary-color')

        //@ts-ignore
        comment.style!.border = `2px solid ${primaryColor}`
        //@ts-ignore
        comment.style!.marginTop = '4px'
        danmaku.emit(comment)
        $input.value = ''
        $input.blur()
      }
    }
  }

  $tpl.querySelector(`.${sendBottom}`)!.addEventListener('click', submit)
  $input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submit()
  })

  // settings events
  $tpl.querySelector(`.${danmakuMenu}`)?.children[1]?.addEventListener('click', (e) => {
    const target = e.target as HTMLDivElement
    if (target.classList.contains('css-1vk4low')) {
      const mode = target.getAttribute('data-mode')
      if (!mode) return

      if (target.parentElement?.previousElementSibling?.textContent === '按類型屏蔽') {
        // shield types
        if (settings.shieldTypes.includes(mode)) {
          settings.shieldTypes = settings.shieldTypes.filter((t) => t !== mode)
          target.classList.remove('css-1h2n2bk')
        } else {
          settings.shieldTypes.push(mode)
          target.classList.add('css-1h2n2bk')
        }

        instance.blockByShieldTypes()
      } else {
        // border type
        settings.borderType = +mode
        Array.from(target.parentElement!.children).forEach((it) => it.classList.remove('css-1h2n2bk'))
        target.classList.add('css-1h2n2bk')
        instance.setCommentStyle()
      }

      saveSettings(settings)
    }
  })

  // slider events
  Array.from($tpl.querySelectorAll(`.${danmakuSlider}`)).forEach(($slider) => {
    $slider.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement
      const value = Number(target.value)
      if (isNaN(value)) return

      if (target.previousElementSibling?.textContent === '透明度') {
        settings.opacity = value
        instance.$root.style.opacity = (value / 100).toString()
      } else if (target.previousElementSibling?.textContent === '顯示區域') {
        settings.area = value
        instance.$root.style.height = `${value}%`
        danmaku.resize()
      } else if (target.previousElementSibling?.textContent === '彈幕字號') {
        settings.fontSize = value
        instance.setFontSize(value / 100)
      } else if (target.previousElementSibling?.textContent === '彈幕速度') {
        settings.speed = value
        instance.danmaku.speed = 144 * 2 * (value / 100)
      }
      saveSettings(settings)
    })
  })

  player.on('fullscreenchange', () => {
    setTimeout(() => {
      $tpl.style.display =
        player.isFullScreen || player.$root.classList.contains('css-iphk8q') ? 'block' : 'none'
    }, 0)
  })
}
