import * as luma from './presets/luma/popover'
import * as lyra from './presets/lyra/popover'
import * as maia from './presets/maia/popover'
import * as mira from './presets/mira/popover'
import * as nova from './presets/nova/popover'
import * as rhea from './presets/rhea/popover'
import * as sera from './presets/sera/popover'
import * as vega from './presets/vega/popover'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } = preset
