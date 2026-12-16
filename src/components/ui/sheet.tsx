"use client"

import * as luma from './presets/luma/sheet'
import * as lyra from './presets/lyra/sheet'
import * as maia from './presets/maia/sheet'
import * as mira from './presets/mira/sheet'
import * as nova from './presets/nova/sheet'
import * as rhea from './presets/rhea/sheet'
import * as sera from './presets/sera/sheet'
import * as vega from './presets/vega/sheet'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription } = preset
