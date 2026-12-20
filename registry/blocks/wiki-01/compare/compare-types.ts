import type {
  WikiPageType,
  WikiScope,
} from "../schema"
import type { BlockRow } from "./diff"

export type CompareTarget = {
  baseId: string
  headId: string
}

export type CompareStatus = "added" | "modified" | "removed"

type SectionBase = {
  id: string
  label: string
  status: CompareStatus
  additions: number
  removals: number
}

export type TextSection = SectionBase & {
  kind: "text"
  before: string
  after: string
}

export type BodySection = SectionBase & {
  kind: "body"
  rows: BlockRow[]
}

export type PropertyRow =
  | {
      key: "type"
      label: string
      before?: WikiPageType
      after: WikiPageType
    }
  | {
      key: "scope"
      label: string
      before?: WikiScope
      after: WikiScope
    }

export type PropertiesSection = SectionBase & {
  kind: "properties"
  rows: PropertyRow[]
}

export type TermsSection = SectionBase & {
  kind: "terms"
  added: string[]
  removed: string[]
}

export type CompareSection =
  | TextSection
  | BodySection
  | PropertiesSection
  | TermsSection

export type CompareModel = {
  sections: CompareSection[]
  unchangedLabels: string[]
  additions: number
  removals: number
}
