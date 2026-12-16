import * as luma from './presets/luma/accordion'
import * as lyra from './presets/lyra/accordion'
import * as maia from './presets/maia/accordion'
import * as mira from './presets/mira/accordion'
import * as nova from './presets/nova/accordion'
import * as rhea from './presets/rhea/accordion'
import * as sera from './presets/sera/accordion'
import * as vega from './presets/vega/accordion'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Accordion, AccordionItem, AccordionTrigger, AccordionContent } = preset
