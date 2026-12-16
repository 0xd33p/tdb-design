import * as luma from './presets/luma/input-group'
import * as lyra from './presets/lyra/input-group'
import * as maia from './presets/maia/input-group'
import * as mira from './presets/mira/input-group'
import * as nova from './presets/nova/input-group'
import * as rhea from './presets/rhea/input-group'
import * as sera from './presets/sera/input-group'
import * as vega from './presets/vega/input-group'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea } = preset
