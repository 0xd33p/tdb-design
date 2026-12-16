import * as luma from './presets/luma/trace'
import * as lyra from './presets/lyra/trace'
import * as maia from './presets/maia/trace'
import * as mira from './presets/mira/trace'
import * as nova from './presets/nova/trace'
import * as rhea from './presets/rhea/trace'
import * as sera from './presets/sera/trace'
import * as vega from './presets/vega/trace'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Trace, TraceLine, TraceIcon, TraceTitle, TraceDescription, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent } = preset
