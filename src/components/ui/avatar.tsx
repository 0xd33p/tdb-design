import * as luma from './presets/luma/avatar'
import * as lyra from './presets/lyra/avatar'
import * as maia from './presets/maia/avatar'
import * as mira from './presets/mira/avatar'
import * as nova from './presets/nova/avatar'
import * as rhea from './presets/rhea/avatar'
import * as sera from './presets/sera/avatar'
import * as vega from './presets/vega/avatar'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge } = preset
