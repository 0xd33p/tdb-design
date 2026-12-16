import * as luma from './presets/luma/code-block'
import * as lyra from './presets/lyra/code-block'
import * as maia from './presets/maia/code-block'
import * as mira from './presets/mira/code-block'
import * as nova from './presets/nova/code-block'
import * as rhea from './presets/rhea/code-block'
import * as sera from './presets/sera/code-block'
import * as vega from './presets/vega/code-block'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { CodeBlock, CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockCopyButton, CodeBlockContent, CodeBlockLine, CodeBlockFooter } = preset
