import * as luma from './presets/luma/spinner'
import * as lyra from './presets/lyra/spinner'
import * as maia from './presets/maia/spinner'
import * as mira from './presets/mira/spinner'
import * as nova from './presets/nova/spinner'
import * as rhea from './presets/rhea/spinner'
import * as sera from './presets/sera/spinner'
import * as vega from './presets/vega/spinner'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Spinner } = preset
