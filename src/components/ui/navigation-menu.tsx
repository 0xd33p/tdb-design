import * as luma from './presets/luma/navigation-menu'
import * as lyra from './presets/lyra/navigation-menu'
import * as maia from './presets/maia/navigation-menu'
import * as mira from './presets/mira/navigation-menu'
import * as nova from './presets/nova/navigation-menu'
import * as rhea from './presets/rhea/navigation-menu'
import * as sera from './presets/sera/navigation-menu'
import * as vega from './presets/vega/navigation-menu'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuPositioner } = preset
