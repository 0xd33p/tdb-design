import * as luma from './presets/luma/input-otp'
import * as lyra from './presets/lyra/input-otp'
import * as maia from './presets/maia/input-otp'
import * as mira from './presets/mira/input-otp'
import * as nova from './presets/nova/input-otp'
import * as rhea from './presets/rhea/input-otp'
import * as sera from './presets/sera/input-otp'
import * as vega from './presets/vega/input-otp'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } = preset
