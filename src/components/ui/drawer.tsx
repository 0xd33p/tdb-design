"use client"

import * as luma from './presets/luma/drawer'
import * as lyra from './presets/lyra/drawer'
import * as maia from './presets/maia/drawer'
import * as mira from './presets/mira/drawer'
import * as nova from './presets/nova/drawer'
import * as rhea from './presets/rhea/drawer'
import * as sera from './presets/sera/drawer'
import * as vega from './presets/vega/drawer'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Drawer, DrawerPortal, DrawerOverlay, DrawerSwipeHandle, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription } = preset
