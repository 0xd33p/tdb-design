"use client"

import * as luma from './presets/luma/sidebar'
import * as lyra from './presets/lyra/sidebar'
import * as maia from './presets/maia/sidebar'
import * as mira from './presets/mira/sidebar'
import * as nova from './presets/nova/sidebar'
import * as rhea from './presets/rhea/sidebar'
import * as sera from './presets/sera/sidebar'
import * as vega from './presets/vega/sidebar'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar } = preset
