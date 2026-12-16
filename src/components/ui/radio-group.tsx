import * as luma from './presets/luma/radio-group'
import * as lyra from './presets/lyra/radio-group'
import * as maia from './presets/maia/radio-group'
import * as mira from './presets/mira/radio-group'
import * as nova from './presets/nova/radio-group'
import * as rhea from './presets/rhea/radio-group'
import * as sera from './presets/sera/radio-group'
import * as vega from './presets/vega/radio-group'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { RadioGroup, RadioGroupItem } = preset
