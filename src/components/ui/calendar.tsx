import * as luma from './presets/luma/calendar'
import * as lyra from './presets/lyra/calendar'
import * as maia from './presets/maia/calendar'
import * as mira from './presets/mira/calendar'
import * as nova from './presets/nova/calendar'
import * as rhea from './presets/rhea/calendar'
import * as sera from './presets/sera/calendar'
import * as vega from './presets/vega/calendar'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Calendar, CalendarDayButton } = preset
