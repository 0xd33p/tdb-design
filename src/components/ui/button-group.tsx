import * as luma from './presets/luma/button-group'
import * as lyra from './presets/lyra/button-group'
import * as maia from './presets/maia/button-group'
import * as mira from './presets/mira/button-group'
import * as nova from './presets/nova/button-group'
import * as rhea from './presets/rhea/button-group'
import * as sera from './presets/sera/button-group'
import * as vega from './presets/vega/button-group'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants } = preset
