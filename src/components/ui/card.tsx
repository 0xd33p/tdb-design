import * as luma from './presets/luma/card'
import * as lyra from './presets/lyra/card'
import * as maia from './presets/maia/card'
import * as mira from './presets/mira/card'
import * as nova from './presets/nova/card'
import * as rhea from './presets/rhea/card'
import * as sera from './presets/sera/card'
import * as vega from './presets/vega/card'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent } = preset
