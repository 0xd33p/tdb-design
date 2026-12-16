"use client"

import * as luma from './presets/luma/chart'
import * as lyra from './presets/lyra/chart'
import * as maia from './presets/maia/chart'
import * as mira from './presets/mira/chart'
import * as nova from './presets/nova/chart'
import * as rhea from './presets/rhea/chart'
import * as sera from './presets/sera/chart'
import * as vega from './presets/vega/chart'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export type { ChartConfig } from './presets/rhea/chart'
export const { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle } = preset
