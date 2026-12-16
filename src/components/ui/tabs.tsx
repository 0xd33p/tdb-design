import * as luma from './presets/luma/tabs'
import * as lyra from './presets/lyra/tabs'
import * as maia from './presets/maia/tabs'
import * as mira from './presets/mira/tabs'
import * as nova from './presets/nova/tabs'
import * as rhea from './presets/rhea/tabs'
import * as sera from './presets/sera/tabs'
import * as vega from './presets/vega/tabs'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants } = preset
