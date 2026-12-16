import * as luma from './presets/luma/scroll-area'
import * as lyra from './presets/lyra/scroll-area'
import * as maia from './presets/maia/scroll-area'
import * as mira from './presets/mira/scroll-area'
import * as nova from './presets/nova/scroll-area'
import * as rhea from './presets/rhea/scroll-area'
import * as sera from './presets/sera/scroll-area'
import * as vega from './presets/vega/scroll-area'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { ScrollArea, ScrollBar } = preset
