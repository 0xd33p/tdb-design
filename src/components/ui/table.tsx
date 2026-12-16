"use client"

import * as luma from './presets/luma/table'
import * as lyra from './presets/lyra/table'
import * as maia from './presets/maia/table'
import * as mira from './presets/mira/table'
import * as nova from './presets/nova/table'
import * as rhea from './presets/rhea/table'
import * as sera from './presets/sera/table'
import * as vega from './presets/vega/table'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption } = preset
