import type Player from '@oplayer/core'
import { $, isMobile } from '@oplayer/core'

import { icon, playing, loading, controllerHidden, error } from '../style'

const hidden = {
  opacity: 0,
  'pointer-events': 'none'
}

const styles = $.css(
  Object.assign(
    {
      bottom: '65px',
      'max-width': '110px',
      opacity: '.6',
      right: '35px',
      width: '99px',
      transition: 'opacity 100ms linear',
      position: 'absolute',
      margin: 'auto',
      fill: '#fff',
      'z-index': '7',

      '& > button': {
        width: '100%',
        height: '100%',
        'border-radius': '100%',
        opacity: 0.9,
        transition: 'transform .2s ease-in-out',
        '&:active': { transform: 'scale(.85)' }
        // '& > *': {
        //   position: 'relative',
        //   width: '1.5em',
        //   height: '1.5em',
        //   left: '-0.2em',
        //   top: '-0.25em'
        // }
      },

      [`@global .${playing} &`]: hidden,
      [`@global .${loading} &`]: hidden,
      [`@global .${error} &`]: hidden
    },
    isMobile && {
      [`@global .${controllerHidden} &`]: hidden
    }
  )
)

const render = (player: Player, el: HTMLElement) => {
  const $dom = $.create(
    `div.${styles}`,
    {},
    `<button aria-label="Play" class="${icon}" type="button">
      <svg data-v-65cab131="" viewBox="0 0 990 720" xmlns="http://www.w3.org/2000/svg"><path d="M984.1 432.4 972.2 319c-2.8-26.3-26.3-45.3-52.5-42.5-26.3 2.8-45.3 26.3-42.5 52.5l11.3 108.6c4.2 40.3-25 76.4-65.2 80.6l-49 5.1V289.1c0-82.5-64.1-150.1-145.2-155.6L654.2 90c16-27.4 6.6-62.8-21.1-78.7l-.8-.5c-27.6-15.9-62.8-6.6-78.8 21.1L495 133.1H272.2L213.7 31.9c-16-27.5-51.1-37.1-78.8-21.1l-.8.5C106.6 27.3 97 62.4 113 90.1l25.8 44.6C63.2 145.5 5 210.5 5 289.1v271.8c0 86.1 69.8 156 156 156h457.4c64.5 0 119.8-39.1 143.6-94.9l75-7.9c90.9-9.6 156.7-90.9 147.1-181.7zM86.5 559.8V289.7c0-41.8 34-75.8 75.8-75.8h454.6c41.8 0 75.8 34 75.8 75.8V559.8c0 41.9-33.9 75.8-75.8 75.8H162.3c-41.8 0-75.8-34-75.8-75.8z"></path><path d="m524.1 445.5-248 126.6c-15.3 7.8-33.5-3.3-33.5-20.5V298.4c0-17.2 18.2-28.3 33.5-20.5l248 126.6c16.7 8.6 16.7 32.5 0 41z"></path></svg>
    </button>`
  )

  $.render($dom, el).addEventListener('click', () => player.play())

  return $dom
}

export default render
