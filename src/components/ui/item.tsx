import * as luma from './presets/luma/item'
import * as lyra from './presets/lyra/item'
import * as maia from './presets/maia/item'
import * as mira from './presets/mira/item'
import * as nova from './presets/nova/item'
import * as rhea from './presets/rhea/item'
import * as sera from './presets/sera/item'
import * as vega from './presets/vega/item'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Item, ItemMedia, ItemContent, ItemActions, ItemGroup, ItemSeparator, ItemTitle, ItemDescription, ItemHeader, ItemFooter } = preset
