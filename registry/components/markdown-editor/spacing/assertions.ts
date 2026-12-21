import { expect } from "storybook/test"

export function elementWithText<T extends Element>(
  root: ParentNode,
  selector: string,
  text: string,
) {
  const element = [...root.querySelectorAll<T>(selector)].find(
    (candidate) => candidate.textContent?.trim() === text,
  )
  if (!element) {
    throw new Error(`Missing ${selector} with text "${text}"`)
  }
  return element
}

export function requireElement<T extends Element>(
  element: T | null,
  label: string,
) {
  if (!element) {
    throw new Error(`Missing ${label}`)
  }
  return element
}

export function expectPixels(actual: number, expected: number) {
  expect(Math.abs(actual - expected)).toBeLessThan(0.5)
}

export function marginTop(element: Element) {
  return parseFloat(getComputedStyle(element).marginTop)
}

export function expectGap(first: Element, second: Element, expected: number) {
  expectPixels(
    second.getBoundingClientRect().top - first.getBoundingClientRect().bottom,
    expected,
  )
}
