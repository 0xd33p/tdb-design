import * as luma from './presets/luma/toast'
import * as lyra from './presets/lyra/toast'
import * as maia from './presets/maia/toast'
import * as mira from './presets/mira/toast'
import * as nova from './presets/nova/toast'
import * as rhea from './presets/rhea/toast'
import * as sera from './presets/sera/toast'
import * as vega from './presets/vega/toast'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Toaster, Toast, ToastAction, ToastClose, ToastContent, ToastDescription, ToastPortal, ToastProvider, ToastTitle, ToastViewport, createToastManager, toast, useToastManager } = preset
