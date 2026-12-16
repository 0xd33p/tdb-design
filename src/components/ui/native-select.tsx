import * as luma from './presets/luma/native-select'
import * as lyra from './presets/lyra/native-select'
import * as maia from './presets/maia/native-select'
import * as mira from './presets/mira/native-select'
import * as nova from './presets/nova/native-select'
import * as rhea from './presets/rhea/native-select'
import * as sera from './presets/sera/native-select'
import * as vega from './presets/vega/native-select'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { NativeSelect, NativeSelectOptGroup, NativeSelectOption } = preset
