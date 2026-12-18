import { expect } from "storybook/test"

export function expectToolbarControlHeights(
  controls: (Element | null)[],
  height = 28,
) {
  for (const control of controls) {
    expect(control).not.toBeNull()
    if (control) {
      expect(Math.round(control.getBoundingClientRect().height)).toBe(height)
    }
  }
}
