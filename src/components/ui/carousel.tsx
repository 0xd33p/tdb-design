"use client"

import * as luma from './presets/luma/carousel'
import * as lyra from './presets/lyra/carousel'
import * as maia from './presets/maia/carousel'
import * as mira from './presets/mira/carousel'
import * as nova from './presets/nova/carousel'
import * as rhea from './presets/rhea/carousel'
import * as sera from './presets/sera/carousel'
import * as vega from './presets/vega/carousel'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export type { CarouselApi } from './presets/rhea/carousel'
export const { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, useCarousel } = preset
