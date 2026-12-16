import * as luma from './presets/luma/badge'
import * as lyra from './presets/lyra/badge'
import * as maia from './presets/maia/badge'
import * as mira from './presets/mira/badge'
import * as nova from './presets/nova/badge'
import * as rhea from './presets/rhea/badge'
import * as sera from './presets/sera/badge'
import * as vega from './presets/vega/badge'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Badge, badgeVariants } = preset
