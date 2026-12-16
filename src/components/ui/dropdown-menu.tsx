import * as luma from './presets/luma/dropdown-menu'
import * as lyra from './presets/lyra/dropdown-menu'
import * as maia from './presets/maia/dropdown-menu'
import * as mira from './presets/mira/dropdown-menu'
import * as nova from './presets/nova/dropdown-menu'
import * as rhea from './presets/rhea/dropdown-menu'
import * as sera from './presets/sera/dropdown-menu'
import * as vega from './presets/vega/dropdown-menu'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { DropdownMenu, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } = preset
