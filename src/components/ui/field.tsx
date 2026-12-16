"use client"

import * as luma from './presets/luma/field'
import * as lyra from './presets/lyra/field'
import * as maia from './presets/maia/field'
import * as mira from './presets/mira/field'
import * as nova from './presets/nova/field'
import * as rhea from './presets/rhea/field'
import * as sera from './presets/sera/field'
import * as vega from './presets/vega/field'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet, FieldContent, FieldTitle } = preset
