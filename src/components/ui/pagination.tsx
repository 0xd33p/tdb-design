import * as luma from './presets/luma/pagination'
import * as lyra from './presets/lyra/pagination'
import * as maia from './presets/maia/pagination'
import * as mira from './presets/mira/pagination'
import * as nova from './presets/nova/pagination'
import * as rhea from './presets/rhea/pagination'
import * as sera from './presets/sera/pagination'
import * as vega from './presets/vega/pagination'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } = preset
