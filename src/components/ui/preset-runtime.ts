export const presetNames = [
  'luma',
  'lyra',
  'maia',
  'mira',
  'nova',
  'rhea',
  'sera',
  'vega',
] as const

export type PresetName = (typeof presetNames)[number]

export const defaultPreset: PresetName = 'mira'

const knownPresets = new Set<string>(presetNames)

let activePreset: PresetName = defaultPreset

export function isPresetName(preset: string): preset is PresetName {
  return knownPresets.has(preset)
}

export function setActivePreset(preset: string) {
  if (isPresetName(preset)) {
    activePreset = preset
  }
}

function isObjectLike(value: unknown): value is object {
  return (typeof value === 'object' && value !== null) || typeof value === 'function'
}

function forwardProperties(resolve: () => unknown, callable: boolean) {
  const target = callable ? function () {} : {}

  return new Proxy(target, {
    apply(_target, _thisArg, args) {
      const current = resolve()
      if (typeof current !== 'function') {
        throw new TypeError('Preset export is not callable')
      }
      return Reflect.apply(current as (...args: unknown[]) => unknown, undefined, args)
    },
    get(_target, property) {
      const current = resolve()
      return isObjectLike(current) ? Reflect.get(current, property) : undefined
    },
    set(_target, property, value) {
      const current = resolve()
      return isObjectLike(current) ? Reflect.set(current, property, value) : false
    },
    has(_target, property) {
      const current = resolve()
      return isObjectLike(current) && Reflect.has(current, property)
    },
    ownKeys() {
      const current = resolve()
      return isObjectLike(current) ? Reflect.ownKeys(current) : []
    },
    getOwnPropertyDescriptor(_target, property) {
      const current = resolve()
      if (!isObjectLike(current)) {
        return undefined
      }
      const descriptor = Reflect.getOwnPropertyDescriptor(current, property)
      return descriptor ? { ...descriptor, configurable: true } : undefined
    },
  })
}

function createPresetValue(resolve: () => unknown) {
  const initial = resolve()

  if (typeof initial === 'function') {
    return forwardProperties(resolve, true)
  }

  if (isObjectLike(initial)) {
    return forwardProperties(resolve, false)
  }

  return initial
}

export function createPresetProxy<T extends object>(
  modules: Record<PresetName, T>,
): T {
  return new Proxy({} as T, {
    get(_target, property) {
      if (typeof property !== 'string') {
        return undefined
      }
      return createPresetValue(() => {
        const current = modules[activePreset] as Record<string, unknown>
        return current[property]
      })
    },
  })
}
