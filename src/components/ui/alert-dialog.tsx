"use client"

import * as luma from './presets/luma/alert-dialog'
import * as lyra from './presets/lyra/alert-dialog'
import * as maia from './presets/maia/alert-dialog'
import * as mira from './presets/mira/alert-dialog'
import * as nova from './presets/nova/alert-dialog'
import * as rhea from './presets/rhea/alert-dialog'
import * as sera from './presets/sera/alert-dialog'
import * as vega from './presets/vega/alert-dialog'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogOverlay, AlertDialogPortal, AlertDialogTitle, AlertDialogTrigger } = preset
