import * as luma from './presets/luma/alert'
import * as lyra from './presets/lyra/alert'
import * as maia from './presets/maia/alert'
import * as mira from './presets/mira/alert'
import * as nova from './presets/nova/alert'
import * as rhea from './presets/rhea/alert'
import * as sera from './presets/sera/alert'
import * as vega from './presets/vega/alert'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Alert, AlertTitle, AlertDescription, AlertAction } = preset
