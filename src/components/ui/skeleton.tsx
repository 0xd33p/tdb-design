import * as luma from './presets/luma/skeleton'
import * as lyra from './presets/lyra/skeleton'
import * as maia from './presets/maia/skeleton'
import * as mira from './presets/mira/skeleton'
import * as nova from './presets/nova/skeleton'
import * as rhea from './presets/rhea/skeleton'
import * as sera from './presets/sera/skeleton'
import * as vega from './presets/vega/skeleton'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Skeleton } = preset
