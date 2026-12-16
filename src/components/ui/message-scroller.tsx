"use client"

import * as luma from './presets/luma/message-scroller'
import * as lyra from './presets/lyra/message-scroller'
import * as maia from './presets/maia/message-scroller'
import * as mira from './presets/mira/message-scroller'
import * as nova from './presets/nova/message-scroller'
import * as rhea from './presets/rhea/message-scroller'
import * as sera from './presets/sera/message-scroller'
import * as vega from './presets/vega/message-scroller'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility } = preset
