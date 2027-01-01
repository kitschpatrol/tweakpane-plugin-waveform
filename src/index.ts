import type { TpPlugin } from '@tweakpane/core'
import { WaveformPlugin } from './plugin'
import pluginCss from './styles/plugin.scss?inline'

export const id = 'waveform'

// The annotation keeps the public type independent of Vite's ambient ?inline
// declaration, and `export…from` would make the bundled .d.ts import a missing chunk.
// eslint-disable-next-line ts/no-unnecessary-type-annotations
export const css: string = pluginCss

export const plugins: TpPlugin[] = [WaveformPlugin]

export type { WaveformMonitorParams } from './plugin'
export type { WaveformStyles, WaveformValue } from './view/waveform'
