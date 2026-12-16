import * as luma from './presets/luma/message'
import * as lyra from './presets/lyra/message'
import * as maia from './presets/maia/message'
import * as mira from './presets/mira/message'
import * as nova from './presets/nova/message'
import * as rhea from './presets/rhea/message'
import * as sera from './presets/sera/message'
import * as vega from './presets/vega/message'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { MessageGroup, Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader } = preset
