import * as luma from './presets/luma/empty'
import * as lyra from './presets/lyra/empty'
import * as maia from './presets/maia/empty'
import * as mira from './presets/mira/empty'
import * as nova from './presets/nova/empty'
import * as rhea from './presets/rhea/empty'
import * as sera from './presets/sera/empty'
import * as vega from './presets/vega/empty'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia } = preset
