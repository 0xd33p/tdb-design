import * as luma from './presets/luma/button'
import * as lyra from './presets/lyra/button'
import * as maia from './presets/maia/button'
import * as mira from './presets/mira/button'
import * as nova from './presets/nova/button'
import * as rhea from './presets/rhea/button'
import * as sera from './presets/sera/button'
import * as vega from './presets/vega/button'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Button, buttonVariants } = preset
