import * as luma from './presets/luma/combobox'
import * as lyra from './presets/lyra/combobox'
import * as maia from './presets/maia/combobox'
import * as mira from './presets/mira/combobox'
import * as nova from './presets/nova/combobox'
import * as rhea from './presets/rhea/combobox'
import * as sera from './presets/sera/combobox'
import * as vega from './presets/vega/combobox'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem, ComboboxGroup, ComboboxLabel, ComboboxCollection, ComboboxEmpty, ComboboxSeparator, ComboboxChips, ComboboxChip, ComboboxChipsInput, ComboboxTrigger, ComboboxValue, useComboboxAnchor } = preset
