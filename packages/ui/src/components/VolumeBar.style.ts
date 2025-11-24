import { $ } from '@oplayer/core'

export const wrap = $.css`
  width: 34px;
  display: flex;
  height: 130px;
  box-sizing: border-box;
  flex-direction: column;
`

export const volumeValue = $.css(`
  width: 100%;
  text-align: center;
  height: 28px;
  line-height: 28px;
  margin-bottom: 2px;
  font-size: 0.75em;
  color: #ccc;
  font-weight: 700;
`)

export const track = $.css(`
  position: relative;
  display: flex;
  justify-content: center;
  flex: 1;
  cursor: pointer;
  padding: 5px 0 14px;
`)

export const sliderWrap = $.css(`
  height: 100%;
  width: 2px;
  position: relative;
`)

export const slider = $.css(`
  width: 2px;
  height: 100%;
  overflow: hidden;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.3);
`)

export const line = $.css(`
  height: 100%;
  background-color: var(--primary-color);
  transform-origin: 0 100%;
`)

export const thumb = $.css`
  position:absolute;
  bottom: 0;
  top: auto;
  left: -6px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: var(--primary-color);
  vertical-align: middle;
  pointer-events: none;
  `
