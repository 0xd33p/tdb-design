import { fireEvent } from "storybook/test"

export function dragWithMouse(source: Element, target: Element) {
  const sourceRect = source.getBoundingClientRect()
  const targetRect = target.getBoundingClientRect()
  const startX = sourceRect.left + sourceRect.width / 2
  const startY = sourceRect.top + sourceRect.height / 2
  const endX = targetRect.left + targetRect.width / 2
  const endY = targetRect.top + targetRect.height / 2

  fireEvent.mouseDown(source, {
    button: 0,
    clientX: startX,
    clientY: startY,
  })
  fireEvent.mouseMove(source, {
    clientX: startX,
    clientY: startY + 12,
  })
  fireEvent.mouseMove(target, {
    clientX: (startX + endX) / 2,
    clientY: (startY + endY) / 2,
  })
  fireEvent.mouseMove(target, {
    clientX: endX,
    clientY: endY,
  })
  fireEvent.mouseUp(target, {
    button: 0,
    clientX: endX,
    clientY: endY,
  })
}
