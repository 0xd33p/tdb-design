import * as luma from './presets/luma/collapsible'
import * as lyra from './presets/lyra/collapsible'
import * as maia from './presets/maia/collapsible'
import * as mira from './presets/mira/collapsible'
import * as nova from './presets/nova/collapsible'
import * as rhea from './presets/rhea/collapsible'
import * as sera from './presets/sera/collapsible'
import * as vega from './presets/vega/collapsible'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Collapsible, CollapsibleTrigger, CollapsibleContent } = preset
