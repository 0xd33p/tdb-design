import * as luma from './presets/luma/marker'
import * as lyra from './presets/lyra/marker'
import * as maia from './presets/maia/marker'
import * as mira from './presets/mira/marker'
import * as nova from './presets/nova/marker'
import * as rhea from './presets/rhea/marker'
import * as sera from './presets/sera/marker'
import * as vega from './presets/vega/marker'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Marker, MarkerIcon, MarkerContent, markerVariants } = preset
