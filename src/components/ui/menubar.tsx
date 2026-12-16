import * as luma from './presets/luma/menubar'
import * as lyra from './presets/lyra/menubar'
import * as maia from './presets/maia/menubar'
import * as mira from './presets/mira/menubar'
import * as nova from './presets/nova/menubar'
import * as rhea from './presets/rhea/menubar'
import * as sera from './presets/sera/menubar'
import * as vega from './presets/vega/menubar'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Menubar, MenubarPortal, MenubarMenu, MenubarTrigger, MenubarContent, MenubarGroup, MenubarSeparator, MenubarLabel, MenubarItem, MenubarShortcut, MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarSub, MenubarSubTrigger, MenubarSubContent } = preset
