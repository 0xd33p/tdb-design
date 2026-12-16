import * as luma from './presets/luma/attachment'
import * as lyra from './presets/lyra/attachment'
import * as maia from './presets/maia/attachment'
import * as mira from './presets/mira/attachment'
import * as nova from './presets/nova/attachment'
import * as rhea from './presets/rhea/attachment'
import * as sera from './presets/sera/attachment'
import * as vega from './presets/vega/attachment'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Attachment, AttachmentGroup, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction, AttachmentTrigger } = preset
