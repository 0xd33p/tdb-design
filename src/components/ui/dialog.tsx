import * as luma from './presets/luma/dialog'
import * as lyra from './presets/lyra/dialog'
import * as maia from './presets/maia/dialog'
import * as mira from './presets/mira/dialog'
import * as nova from './presets/nova/dialog'
import * as rhea from './presets/rhea/dialog'
import * as sera from './presets/sera/dialog'
import * as vega from './presets/vega/dialog'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } = preset
