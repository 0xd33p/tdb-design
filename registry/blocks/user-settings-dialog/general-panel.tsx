import { Monitor, Moon, Sun } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { defaultLanguages, defaultTheme } from "./defaults"
import { SettingsRow } from "./settings-row"
import type {
  SettingsOption,
  SettingsTheme,
  UserSettingsDialogLabels,
} from "./types"

const THEME_OPTIONS = [
  { value: "system", icon: Monitor },
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
] as const satisfies readonly {
  value: SettingsTheme
  icon: typeof Monitor
}[]

export type GeneralPanelProps = {
  labels: UserSettingsDialogLabels
  theme?: SettingsTheme
  defaultTheme?: SettingsTheme
  onThemeChange?: (theme: SettingsTheme) => void
  language?: string
  defaultLanguage?: string
  languages?: SettingsOption[]
  onLanguageChange?: (language: string) => void
}

export function GeneralPanel({
  labels,
  theme,
  defaultTheme: initialTheme = defaultTheme,
  onThemeChange,
  language,
  defaultLanguage = defaultLanguages[0]?.value ?? "en",
  languages = defaultLanguages,
  onLanguageChange,
}: GeneralPanelProps) {
  const [internalTheme, setInternalTheme] = useState(initialTheme)
  const [internalLanguage, setInternalLanguage] = useState(defaultLanguage)
  const activeTheme = theme ?? internalTheme
  const activeLanguage = language ?? internalLanguage

  function chooseTheme(value: SettingsTheme) {
    if (theme === undefined) setInternalTheme(value)
    onThemeChange?.(value)
  }

  function chooseLanguage(value: string) {
    if (language === undefined) setInternalLanguage(value)
    onLanguageChange?.(value)
  }

  return (
    <div className="flex flex-col gap-8">
      <section>
        <div className="flex flex-col divide-y divide-border">
          <SettingsRow label={labels.general.appearance} inlineOnMobile>
            <ButtonGroup
              aria-label={labels.general.appearance}
              className="ml-auto"
            >
              {THEME_OPTIONS.map(({ value, icon: Icon }) => (
                <Button
                  key={value}
                  type="button"
                  variant={activeTheme === value ? "default" : "outline"}
                  size="sm"
                  aria-label={labels.general.themes[value]}
                  aria-pressed={activeTheme === value}
                  title={labels.general.themes[value]}
                  data-testid={`settings-theme-${value}`}
                  onClick={() => chooseTheme(value)}
                >
                  <Icon />
                </Button>
              ))}
            </ButtonGroup>
          </SettingsRow>
          <SettingsRow
            label={labels.general.language}
            htmlFor="settings-language"
            inlineOnMobile
          >
            <Select
              value={activeLanguage}
              onValueChange={(value) => {
                if (value) chooseLanguage(value)
              }}
              items={languages.map((option) => ({
                value: option.value,
                label: option.label,
              }))}
            >
              <SelectTrigger
                id="settings-language"
                size="sm"
                className="ml-auto"
                data-testid="settings-language"
                aria-label={labels.general.language}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </SettingsRow>
        </div>
      </section>
    </div>
  )
}
