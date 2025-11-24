import { html, render } from 'lit'

import { Player } from '@oplayer/core'
import Danmaku from '@oplayer/danmaku'
import hls from '@oplayer/hls'
import ui from '@oplayer/ui'
import { Playlist, Chromecast } from '@oplayer/plugins'

import vercel from '../../packages/docs/public/vercel.svg'

import emptyBuffer from './emptyBuffer'
import { highlight } from './constants'

interface Ctx {
  ui: ReturnType<typeof ui>
  hls: ReturnType<typeof hls>
  danmaku: Danmaku
  playlist: Playlist
}

const POSTER = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/poster.png`
const DANMAKU = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/danmaku.xml`
const THUMB = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/thumbnails.jpg`
const SRT = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/君の名は.srt`
const JPSRT = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/君の名は-jp.srt`
const SUPER_DANMAKU = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/天气之子.xml`
const FLV = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/weathering-with-you.flv`
const MP4 = `https://cdn.jsdelivr.net/gh/shiyiya/QI-ABSL@master/o/君の名は.mp4`

function stopLoad() {
  player.loader?.destroy()
  const u8 = Uint8Array.from(emptyBuffer)
  player.$video.src = URL.createObjectURL(new Blob([u8.buffer]))
}

let player: Player<Ctx>

render(
  html`
    <div>
      <h4>Oh-Player v${Player.version}</h4>
      <p>
        STAR ON <a target="_blank" href="https://github.com/shiyiya/oplayer">GitHub</a> |
        <a href="./script.html" target="_blank">SCRIPT DEMO</a> |
        <button target="_blank" @click="${() => !player && init()}">CREATE</button> |
        <button target="_blank" @click="${() => (player.destroy(), (player = null))}">DESTORY</button>
      </p>
    </div>
  `,
  document.getElementById('meta')!
)

const init = () => {
  player = Player.make<Ctx>('#player', {
    // muted: true,
    volume: 0.5,
    // isLive: true,
    // autoplay: true,
    // preload: 'none',
    source: {
      src: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
      poster: POSTER,
      title: '君の名は'
    },
    // videoAttr: { crossorigin: 'anonymous' }, // screenshot
    lang: 'en',
    languages: {
      en: {
        Play: '👏'
      }
    }
    // isNativeUI: () => true
  })
    .use([
      ui({
        menu: [
          {
            name: localStorage.getItem('speed') ? localStorage.getItem('speed')! + 'x' : '倍速',
            children: ['2.0', '1.5', '1.25', '1.0', '0.75', '0.5'].map((speed) => ({
              name: speed + 'x',
              value: speed,
              default: (localStorage.getItem('speed') || '1.0') == speed
            })),
            onChange({ name, value }, elm, player) {
              elm.innerText = name
              player.setPlaybackRate(+value)
              localStorage.setItem('speed', value)
            }
          }
        ],
        subtitles: [
          {
            name: 'Default',
            src: SRT,
            offset: 2
          }
        ],

        theme: {
          primaryColor: '#ff7a5e',
          progress: {},
          controller: {
            setting: 'auto',
            display: 'always',
            coverButton: true,
            displayBehavior: 'hover',
            header: { back: 'always' },
            slideToSeek: 'always'
          }
        },
        // autoFocus: true,
        keyboard: { global: true },
        screenshot: true,
        pictureInPicture: true,
        // showControls: 'played',
        settings: [],
        highlight: { color: 'pink' },
        subtitle: { background: true },
        icons: {
          progressIndicator: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="レイヤー_1" x="0px" y="0px" viewBox="0 0 1024 1024" style="enable-background:new 0 0 1024 1024;" xml:space="preserve">
<style type="text/css">
	.st0{fill:#FF4D29;}
	.st1{fill:#FF7A5E;}
	.st2{fill:#FFFFFF;}
	.st3{fill:#7F7F7F;}
</style>
<g>
	<g>
		<path class="st0" d="M671.2,177.3l-76.5,132.4c-16,27.7-51.2,37-78.8,21.1l-0.8-0.5c-27.7-16-37-51.2-21.1-78.8l76.5-132.3    c16-27.7,51.2-37,78.8-21.1l0.8,0.5C677.8,114.5,687.2,149.9,671.2,177.3z"/>
		<path class="st0" d="M206.5,309.7l-76.5-132.3c-16-27.7-6.4-62.8,21.1-78.8l0.8-0.5c27.7-16,62.8-6.4,78.8,21.1l76.5,132.4    c16,27.7,6.4,62.8-21.1,78.8l-0.9,0.4C257.7,346.7,222.5,337.3,206.5,309.7z"/>
	</g>
	<path class="st0" d="M905.5,524.9c4.2,40.3-25,76.4-65.2,80.6l-295.6,31l10.2,96.4l299.1-31.5c90.9-9.6,156.7-90.9,147.1-181.7   l-11.9-113.4c-2.8-26.3-26.3-45.3-52.5-42.5l0,0c-26.3,2.8-45.3,26.3-42.5,52.5L905.5,524.9z"/>
	<g>
		<path class="st1" d="M635.4,804.2H178c-86.2,0-156-69.9-156-156V376.4c0-86.2,69.9-156,156-156h457.3c86.2,0,156,69.9,156,156    v271.9C791.4,734.5,721.5,804.2,635.4,804.2z"/>
		<path class="st2" d="M634,723.1H179.4c-41.8,0-75.7-34-75.7-75.7V377.3c0-41.8,34-75.7,75.7-75.7H634c41.8,0,75.7,34,75.7,75.7    v270.1C709.8,689.3,675.9,723.1,634,723.1z"/>
	</g>
	<g>
		<path class="st3" d="M273.9,510.1H273c-31.3,0-56.5-25.2-56.5-56.5v-0.9c0-31.3,25.2-56.5,56.5-56.5h0.9    c31.3,0,56.5,25.2,56.5,56.5v0.9C330.5,484.6,305.1,510.1,273.9,510.1z"/>
		<path class="st3" d="M495.6,510.1h-0.9c-31.3,0-56.5-25.2-56.5-56.5v-0.9c0-31.3,25.2-56.5,56.5-56.5h0.9    c31.3,0,56.5,25.2,56.5,56.5v0.9C552.1,484.6,526.8,510.1,495.6,510.1z"/>
	</g>
</g>
</svg>`,
          fullscreen: [
            `<svg style="transform:rotate(-45deg);" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" data-v-65cab131=""><path fill="#888888" d="M512 942.1C274.8 942.1 81.9 749.2 81.9 512S274.8 81.9 512 81.9 942.1 274.8 942.1 512 749.2 942.1 512 942.1zm0-798.7c-203.3 0-368.6 165.4-368.6 368.6S308.7 880.6 512 880.6 880.6 715.3 880.6 512 715.3 143.4 512 143.4z"></path><path fill="#ffffff" d="M649 355.4c-12 12-12 31.5 0 43.4l21.8 21.8 73.8 73.8c9.8 9.8 9.8 25.6 0 35.4l-73.8 73.8-21.8 21.7c-12 12-12 31.5 0 43.4 12 12 31.5 12 43.4 0l100.1-100.1c31.3-31.3 31.3-81.9 0-113.1l-100-100.1c-12-12-31.4-12-43.5 0zM375 668.6c12-12 12-31.5 0-43.4l-21.8-21.8-73.8-73.8c-9.8-9.8-9.8-25.6 0-35.4l73.8-73.8 21.8-21.8c12-12 12-31.5 0-43.4-12-12-31.5-12-43.5-.1L231.4 455.4c-31.3 31.3-31.3 81.9 0 113.1l100.1 100.1c12.1 12.1 31.5 12 43.5 0z"></path></svg>`,
            `<svg style="transform:rotate(-45deg);" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" data-v-65cab131=""><path fill="#888888" d="M512 942.1C274.8 942.1 81.9 749.2 81.9 512S274.8 81.9 512 81.9 942.1 274.8 942.1 512 749.2 942.1 512 942.1zm0-798.7c-203.3 0-368.6 165.4-368.6 368.6S308.7 880.6 512 880.6 880.6 715.3 880.6 512 715.3 143.4 512 143.4z"></path><path fill="#ffffff" d="M649 355.4c-12 12-12 31.5 0 43.4l21.8 21.8 73.8 73.8c9.8 9.8 9.8 25.6 0 35.4l-73.8 73.8-21.8 21.7c-12 12-12 31.5 0 43.4 12 12 31.5 12 43.4 0l100.1-100.1c31.3-31.3 31.3-81.9 0-113.1l-100-100.1c-12-12-31.4-12-43.5 0zM375 668.6c12-12 12-31.5 0-43.4l-21.8-21.8-73.8-73.8c-9.8-9.8-9.8-25.6 0-35.4l73.8-73.8 21.8-21.8c12-12 12-31.5 0-43.4-12-12-31.5-12-43.5-.1L231.4 455.4c-31.3 31.3-31.3 81.9 0 113.1l100.1 100.1c12.1 12.1 31.5 12 43.5 0z"></path></svg>`
          ],
          pip: [
            `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" data-v-65cab131=""><path fill="#ffffff" d="M795.5 713h-290c-13.8 0-25-11.2-25-25V523c0-13.8 11.2-25 25-25h290c13.8 0 25 11.2 25 25v165c0 13.8-11.2 25-25 25z"></path><path fill="#888888" d="M892 189.5H132c-27.6 0-50 22.4-50 50v545c0 27.6 22.4 50 50 50h760c27.6 0 50-22.4 50-50v-545c0-27.6-22.4-50-50-50zM880.5 748c0 13.8-11.2 25-25 25h-687c-13.8 0-25-11.2-25-25V276c0-13.8 11.2-25 25-25h687c13.8 0 25 11.2 25 25v472z"></path></svg>`,
            `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" data-v-65cab131=""><path fill="#ffffff" d="M795.5 713h-290c-13.8 0-25-11.2-25-25V523c0-13.8 11.2-25 25-25h290c13.8 0 25 11.2 25 25v165c0 13.8-11.2 25-25 25z"></path><path fill="#888888" d="M892 189.5H132c-27.6 0-50 22.4-50 50v545c0 27.6 22.4 50 50 50h760c27.6 0 50-22.4 50-50v-545c0-27.6-22.4-50-50-50zM880.5 748c0 13.8-11.2 25-25 25h-687c-13.8 0-25-11.2-25-25V276c0-13.8 11.2-25 25-25h687c13.8 0 25 11.2 25 25v472z"></path></svg>`
          ],
          screenshot: `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" data-v-65cab131=""><path fill="#ffffff" d="M512 341.3c-117.8 0-213.3 95.5-213.3 213.3C298.7 672.5 394.2 768 512 768c117.8 0 213.3-95.5 213.3-213.4 0-117.8-95.5-213.3-213.3-213.3zm0 358.4c-80.2 0-145.1-65-145.1-145.1s65-145.1 145.1-145c80.1 0 145 64.9 145 145 .1 80.2-64.9 145.1-145 145.1z"></path><path fill="#888888" d="M874.7 256h-91.3c-9.2 0-17.3-5.9-20.2-14.6L746.7 192c-12.8-38.2-48.5-64-88.8-64H366.1c-40.3 0-76 25.8-88.8 64l-16.5 49.4c-2.9 8.7-11 14.6-20.2 14.6h-91.3c-58.9 0-106.7 47.8-106.7 106.7V768c0 70.7 57.3 128 128 128h682.7c70.7 0 128-57.3 128-128V362.7c0-58.9-47.7-106.7-106.6-106.7zm38.4 512l-.3 5.8c-3 30.6-28.7 54-59.5 54H170.7l-5.8-.3c-30.6-3-54-28.7-54-59.5V362.7l.3-4.8c2.4-19.2 18.8-33.6 38.1-33.6h91.3l7.1-.3c35.8-2.9 66.5-26.9 77.8-61l16.5-49.4 1.6-3.7c4.4-8.4 13-13.6 22.4-13.6h291.8l4 .3c9.3 1.5 17 8 20 17l16.5 49.4 2.6 6.7c14.1 33.1 46.5 54.5 82.4 54.5h91.3l4.8.3c19.2 2.4 33.6 18.8 33.6 38.1V768z"></path><circle fill="#888888" cx="810.7" cy="426.7" r="42.7"></circle></svg>`,
          volume: [
            `<svg data-v-65cab131="" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path fill="#888888" d="M502.1 929.3c-26.2 0-51.7-10.7-70.5-30.6L321.2 781.9c-6.8-7.1-16.2-11.2-26.1-11.2H178.9c-73.4 0-133.1-59.7-133.1-133.1V385.1c0-73.4 59.7-133.1 133.1-133.1h110.5c9.5 0 18.5-3.7 25.3-10.4l119-118.3c28.4-28.2 69-36.2 106-20.8s60 49.8 60 89.9V832c0 40.1-24.1 75.6-61.3 90.4-11.9 4.6-24.1 6.9-36.3 6.9zM178.9 313.4c-39.5 0-71.7 32.2-71.7 71.7v252.5c0 39.5 32.2 71.7 71.7 71.7h116.2c26.6 0 52.4 11.1 70.7 30.5l110.4 116.8c15.5 16.4 34 10.8 39.3 8.7 5.3-2.1 22.6-10.8 22.6-33.3V192.2c0-22.2-16.9-31-22.1-33.1-5.2-2.1-23.3-8-39.1 7.7L358 285.1c-18.4 18.2-42.7 28.3-68.6 28.3H178.9z"></path><path fill="#ffffff" d="M688.7 731.6c-9.6 0-19-4.5-25-12.9-9.9-13.8-6.7-33 7.1-42.9 52.2-37.4 83.4-97.9 83.4-162 0-66.3-32.8-127.9-87.8-165.1-14-9.5-17.8-28.5-8.3-42.6 0 0 0-.1.1-.1 9.5-14.1 28.6-17.7 42.6-8.2 71.9 48.6 114.8 129.3 114.8 216 0 83.9-40.8 163.1-109 212-5.2 3.8-11.4 5.8-17.9 5.8z"></path><path fill="#ffffff" d="M811.5 849.7c-8.3 0-16.6-3.3-22.6-9.9-11.5-12.5-10.6-31.9 1.8-43.4 80.1-73.5 126.1-178 126.1-286.7 0-107.7-43-207.9-121.1-282.1-12.3-11.7-12.8-31.1-1.1-43.4 11.7-12.3 31.1-12.8 43.4-1.1C928.5 269 978.2 385 978.2 509.8c0 125.8-53.2 246.8-146 332-5.6 5-13 7.9-20.7 7.9z"></path></svg>`,
            `<svg data-v-65cab131="" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"><path fill="#888888" d="M502.1 929.3c-26.2 0-51.7-10.7-70.5-30.6L321.2 781.9c-6.8-7.1-16.2-11.2-26.1-11.2H178.9c-73.4 0-133.1-59.7-133.1-133.1V385.1c0-73.4 59.7-133.1 133.1-133.1h110.5c9.5 0 18.5-3.7 25.3-10.4l119-118.3c28.4-28.2 69-36.2 106-20.8s60 49.8 60 89.9V832c0 40.1-24.1 75.6-61.3 90.4-11.9 4.6-24.1 6.9-36.3 6.9zM178.9 313.4c-39.5 0-71.7 32.2-71.7 71.7v252.5c0 39.5 32.2 71.7 71.7 71.7h116.2c26.6 0 52.4 11.1 70.7 30.5l110.4 116.8c15.5 16.4 34 10.8 39.3 8.7 5.3-2.1 22.6-10.8 22.6-33.3V192.2c0-22.2-16.9-31-22.1-33.1-5.2-2.1-23.3-8-39.1 7.7L358 285.1c-18.4 18.2-42.7 28.3-68.6 28.3H178.9z"></path><path fill="#ffffff" d="M968.5 665.4c-11.9 11.9-31.3 11.9-43.2 0L661.8 401.9c-11.9-11.9-11.9-31.3 0-43.2 11.9-11.9 31.3-11.9 43.2 0l263.6 263.6c11.9 11.8 11.9 31.2-.1 43.1z"></path><path fill="#fff" d="M661.9 665.5c-11.9-11.9-11.9-31.3 0-43.2l263.6-263.6c11.9-11.9 31.3-11.9 43.2 0 11.9 11.9 11.9 31.3 0 43.2L705.1 665.5c-11.9 12-31.3 12-43.2 0z"></path></svg>`
          ],
          setting: `<svg viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" data-v-65cab131=""><path fill="#888888" d="M933.7 427.8c-5.1-27-21.7-44.5-42.9-44.5h-3.7c-57.4 0-104.1-46.7-104.1-104.1 0-18.1 8.7-38.8 9-39.6 10.6-23.8 2.5-53-19-68l-107.7-60-1.6-.8c-21.5-9.3-51-3.4-67.1 13.4-11.6 12-51.7 46.2-82.3 46.2-31 0-71.2-34.9-82.8-47.1-16-16.9-45.2-23.2-67-13.9L253 170.5l-1.7 1.1c-21.4 14.9-29.6 44.1-19.1 67.9.4.9 9.1 21.4 9.1 39.8 0 57.4-46.7 104.1-104.1 104.1h-4.4c-20.6 0-37.2 17.5-42.3 44.5-.4 1.9-9 47.7-9 84.4 0 36.6 8.6 82.4 9 84.3 5.1 27.1 21.7 44.6 42.9 44.6h3.7c57.4 0 104.1 46.7 104.1 104.1 0 18.3-8.7 38.9-9.1 39.7-10.6 23.9-2.5 53 18.9 67.9l105.7 59.3 1.6.7c21.9 9.6 51.4 3.3 67.4-14.1 14.8-15.9 54.8-49.1 84.1-49.1 31.8 0 72.8 37.1 84.6 50.1 10.9 11.9 27.6 19.1 44.8 19.1 8 0 15.6-1.6 22.5-4.6l109.6-60.4 1.6-1c21.4-15 29.6-44.1 19-67.9-.4-.9-9.1-21.4-9.1-39.8 0-57.4 46.7-104.1 104.1-104.1h4.3c20.6 0 37.2-17.5 42.3-44.6.4-1.9 9-47.6 9-84.3.2-36.7-8.5-82.5-8.8-84.4m-53.5 84.4c0 23.7-4.7 54.2-6.9 66.9-86.1 7.1-152.9 79-152.9 166 0 24.6 7.8 48.1 11.9 58.9l-93.5 51.6c-4.6-4.8-18.2-18.5-36.6-32.3-32.4-24-63.6-36.3-92.4-36.3-28.6 0-59.5 12-91.8 35.7-18.4 13.4-31.8 26.7-36.5 31.7l-89.9-50.3c4.4-11.4 12-34.6 12-59 0-87-66.7-159-152.8-166-2.2-12.7-6.9-43.2-6.9-66.9 0-23.8 4.7-54.2 6.9-67 86.1-7 152.8-79 152.8-166 0-24.4-7.8-48-11.9-58.8l95.8-52.6c4.2 4.2 17.8 17.5 36.5 30.8 31.8 22.7 62.2 34.2 90.2 34.2 27.8 0 57.9-11.3 89.5-33.6 18.8-13.2 32.5-26.4 36.4-30.2l92.2 51.2c-4.2 10.7-12 34.3-12 58.9 0 87 66.7 159 152.9 166 2.3 12.9 7 43.5 7 67.1"></path><path fill="#ffffff" d="M512 358.5c-84.5 0-153.2 68.7-153.2 153.2S427.5 664.9 512 664.9s153.2-68.7 153.2-153.2c0-84.5-68.7-153.2-153.2-153.2zm0 243.9c-50 0-90.7-40.7-90.7-90.7S462 421 512 421s90.7 40.7 90.7 90.7-40.7 90.7-90.7 90.7z"></path></svg>`,
          loadingIndicator: `<svg data-v-65cab131="" viewBox="0 0 100 100" version="1.1" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" style="opacity:0.7; width: 108.15px;"><g transform="rotate(.24 50 50)"><animateTransform attributeName="transform" type="rotate" values="360 50 50;0 50 50" keyTimes="0;1" dur="1.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.5 0 0.5 1" begin="-0.15000000000000002s"></animateTransform><circle cx="50" cy="50" r="39.891" stroke="#ffc254" stroke-width="14.4" fill="none" stroke-dasharray="0 300"><animate attributeName="stroke-dasharray" values="15 300;55.1413599195142 300;15 300" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.069s"></animate></circle><circle cx="50" cy="50" r="39.891" stroke="#fff1cf" stroke-width="7.2" fill="none" stroke-dasharray="0 300"><animate attributeName="stroke-dasharray" values="15 300;55.1413599195142 300;15 300" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.069s"></animate></circle><circle cx="50" cy="50" r="32.771" stroke="#000" fill="none" stroke-dasharray="0 300"><animate attributeName="stroke-dasharray" values="15 300;45.299378454348094 300;15 300" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.069s"></animate></circle><circle cx="50" cy="50" r="47.171" stroke="#000" fill="none" stroke-dasharray="0 300"><animate attributeName="stroke-dasharray" values="15 300;66.03388996804073 300;15 300" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite" calcMode="linear" keySplines="0 0.4 0.6 1;0.4 0 1 0.6" begin="-0.069s"></animate></circle></g><g transform="rotate(7.842 50 50)"><animateTransform attributeName="transform" type="rotate" values="360 50 50;0 50 50" keyTimes="0;1" dur="1.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.5 0 0.5 1"></animateTransform><path fill="#ffc254" stroke="#000" d="M97.2 50c0 6.1-1.2 12.2-3.5 17.8l-13.3-5.4c1.6-3.9 2.4-8.2 2.4-12.4"></path><path fill="#fff1cf" d="M93.6 49.9c0 1.2 0 2.4-.1 3.6l-.5 3.6c-.4 2-2.3 3.3-4.2 2.8l-.2-.1c-1.8-.5-3.1-2.3-2.7-3.9l.4-3c.1-1 .1-2 .1-3"></path><path fill="#ffc254" stroke="#000" d="M85.4 62.5c-.2.7-.5 1.4-.8 2.1-.3.7-.6 1.4-.9 2-.6 1.1-2 1.4-3.2.8-1.1-.7-1.7-2-1.2-2.9.3-.6.5-1.2.8-1.8.2-.6.6-1.2.7-1.8M94.5 65.7c-.3.9-.7 1.7-1 2.6-.4.8-.7 1.7-1.1 2.5-.7 1.4-2.3 1.9-3.4 1.3-1.1-.7-1.5-2.2-.9-3.4.4-.8.7-1.5 1-2.3.3-.8.7-1.5.9-2.3M85.6 67c0 .8.1 1.6.3 2.4.6-.5 1.1-1 1.4-1.7.2-.7.2-1.5-.1-2.2-.7-1.5-1.6.8-1.6 1.5z"></path></g><g transform="rotate(.24 50 50)"><animateTransform attributeName="transform" type="rotate" values="360 50 50;0 50 50" keyTimes="0;1" dur="1.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.5 0 0.5 1" begin="-0.15000000000000002s"></animateTransform><path fill="#fff1cf" stroke="#000" d="m91 33.6-10 4c-.4-1.2-1.1-2.4-1.7-3.5-.2-.5.3-1.1.9-1 3.4-.2 7.2-.2 10.8.5z"></path><path fill="#fff1cf" stroke="#000" d="m83.2 36.7 10-4c-.6-1.7-1.5-3.3-2.3-4.9-.3-.7-1.2-.6-1.4.1-1.9 3.2-3.8 6.1-6.3 8.8z"></path><path fill="#ffc254" stroke="#000" d="M82.8 50.2c0-3.4-.5-6.8-1.5-10-.2-.8-.4-1.5-.3-2.3.1-.8.4-1.6.7-2.4.7-1.5 1.9-3.1 3.7-4 1.8-.9 3.7-1 5.6-.3.9.4 1.7 1 2.4 1.8s1.3 1.7 1.7 2.8c1.5 4.6 2.2 9.5 2.2 14.4"></path><path fill="#fff1cf" d="M86.4 50.3v-.9l-.1-.9-.1-1.9c0-.9.2-1.7.7-2.3.5-.7 1.3-1.2 2.3-1.4h.3c.9-.2 1.9 0 2.6.6.7.5 1.3 1.4 1.4 2.4l.2 2.2.1 1.1v1.1"></path><path d="M88.6 36.6c.1.3-.2.7-.6.8-.5.2-.9 0-1.1-.3-.1-.3.2-.7.6-.8.5-.2 1-.1 1.1.3z"></path><path fill="none" stroke="#000" d="M86 38.7c.2.6.8.9 1.4.7.6-.2.9-.9.6-2.1.3 1.2 1 1.7 1.6 1.5.6-.2.9-.8.8-1.4"></path><path fill="#ffc254" stroke="#000" d="m86.8 42.2.4 2.2c.1.4.1.7.2 1.1l.1 1.1c.1 1.2-.9 2.3-2.2 2.3-1.3 0-2.5-.8-2.5-1.9l-.1-1c0-.3-.1-.6-.2-1l-.3-1.9M96.2 40.2l.5 2.7c.1.5.2.9.2 1.4l.1 1.4c.1 1.5-.9 2.8-2.2 2.8-1.3 0-2.5-1.1-2.6-2.4l-.1-1.2c0-.4-.1-.8-.2-1.2l-.4-2.5"></path><path fill="none" stroke="#000" d="M90.9 36.4c1.1-1.1 2.7-1.6 4.3-1.9M91.6 37.5c1.3-.5 2.8-.8 4.2-.7M91.7 38.8c.2-.1.4-.1.7-.1 1.2-.1 2.5 0 3.8.3M85 38.4c-1.6-.1-3.1.6-4.6 1.2M85 39.5c-1.4.3-2.8.9-4 1.6M85.5 40.4c-.2 0-.4.1-.7.2-1.1.5-2.2 1.1-3.2 1.8"></path><path fill="#ff7bac" d="M92.8 34.2c.1.3-.3.8-.9 1-.6.2-1.2.1-1.4-.2-.1-.3.3-.8.9-1 .7-.2 1.3-.1 1.4.2zM82.2 38.2c.1.3.7.3 1.3.1.6-.2 1-.6.9-.9-.1-.3-.7-.3-1.3-.1-.6.2-1.1.6-.9.9z"></path><path d="m90 35.7-.7.3-.3-.7c-.3-.9.1-1.9.9-2.3l.7-.3.3.7c.4 1 0 2-.9 2.3zM85.3 37.4l.7-.2-.2-.6c-.3-.8-1.3-1.2-2.1-.8l-.8.2.2.6c.4.8 1.3 1.1 2.2.8z"></path></g></svg>`
        }
      }),

      hls({ forceHLS: true, library: 'https://cdn.jsdelivr.net/npm/hls.js@latest' }),
      new Danmaku({
        enable: true
        // displaySender: true,
        // source: DANMAKU //SUPER_DANMAKU
      })
    ])
    .create()
}

init()
