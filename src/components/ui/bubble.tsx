import * as luma from './presets/luma/bubble'
import * as lyra from './presets/lyra/bubble'
import * as maia from './presets/maia/bubble'
import * as mira from './presets/mira/bubble'
import * as nova from './presets/nova/bubble'
import * as rhea from './presets/rhea/bubble'
import * as sera from './presets/sera/bubble'
import * as vega from './presets/vega/bubble'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { BubbleGroup, Bubble, BubbleContent, BubbleReactions } = preset
