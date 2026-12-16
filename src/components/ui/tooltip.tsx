import * as luma from './presets/luma/tooltip'
import * as lyra from './presets/lyra/tooltip'
import * as maia from './presets/maia/tooltip'
import * as mira from './presets/mira/tooltip'
import * as nova from './presets/nova/tooltip'
import * as rhea from './presets/rhea/tooltip'
import * as sera from './presets/sera/tooltip'
import * as vega from './presets/vega/tooltip'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } = preset
