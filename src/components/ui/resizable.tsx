"use client"

import * as luma from './presets/luma/resizable'
import * as lyra from './presets/lyra/resizable'
import * as maia from './presets/maia/resizable'
import * as mira from './presets/mira/resizable'
import * as nova from './presets/nova/resizable'
import * as rhea from './presets/rhea/resizable'
import * as sera from './presets/sera/resizable'
import * as vega from './presets/vega/resizable'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { ResizableHandle, ResizablePanel, ResizablePanelGroup } = preset
