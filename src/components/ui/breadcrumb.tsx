import * as luma from './presets/luma/breadcrumb'
import * as lyra from './presets/lyra/breadcrumb'
import * as maia from './presets/maia/breadcrumb'
import * as mira from './presets/mira/breadcrumb'
import * as nova from './presets/nova/breadcrumb'
import * as rhea from './presets/rhea/breadcrumb'
import * as sera from './presets/sera/breadcrumb'
import * as vega from './presets/vega/breadcrumb'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } = preset
