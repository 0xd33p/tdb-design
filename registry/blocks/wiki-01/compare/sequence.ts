export type ChangeKind = "same" | "added" | "removed"

export type SequenceOp<T> = {
  kind: ChangeKind
  value: T
}

export function diffSequences<T>(
  left: T[],
  right: T[],
  key: (value: T) => string,
): SequenceOp<T>[] {
  let prefix = 0
  while (
    prefix < left.length &&
    prefix < right.length &&
    key(left[prefix]) === key(right[prefix])
  ) {
    prefix += 1
  }

  let leftEnd = left.length
  let rightEnd = right.length
  while (
    leftEnd > prefix &&
    rightEnd > prefix &&
    key(left[leftEnd - 1]) === key(right[rightEnd - 1])
  ) {
    leftEnd -= 1
    rightEnd -= 1
  }

  const leftMiddle = left.slice(prefix, leftEnd)
  const rightMiddle = right.slice(prefix, rightEnd)
  const leftKeys = leftMiddle.map(key)
  const rightKeys = rightMiddle.map(key)
  const table = Array.from({ length: leftKeys.length + 1 }, () =>
    Array.from({ length: rightKeys.length + 1 }, () => 0),
  )

  for (let row = leftKeys.length - 1; row >= 0; row -= 1) {
    for (let column = rightKeys.length - 1; column >= 0; column -= 1) {
      table[row][column] =
        leftKeys[row] === rightKeys[column]
          ? table[row + 1][column + 1] + 1
          : Math.max(table[row + 1][column], table[row][column + 1])
    }
  }

  const middle: SequenceOp<T>[] = []
  let row = 0
  let column = 0

  while (row < leftMiddle.length && column < rightMiddle.length) {
    if (leftKeys[row] === rightKeys[column]) {
      middle.push({ kind: "same", value: leftMiddle[row] })
      row += 1
      column += 1
    } else if (table[row + 1][column] >= table[row][column + 1]) {
      middle.push({ kind: "removed", value: leftMiddle[row] })
      row += 1
    } else {
      middle.push({ kind: "added", value: rightMiddle[column] })
      column += 1
    }
  }

  while (row < leftMiddle.length) {
    middle.push({ kind: "removed", value: leftMiddle[row] })
    row += 1
  }
  while (column < rightMiddle.length) {
    middle.push({ kind: "added", value: rightMiddle[column] })
    column += 1
  }

  return [
    ...left.slice(0, prefix).map((value) => ({ kind: "same" as const, value })),
    ...middle,
    ...left
      .slice(leftEnd)
      .map((value) => ({ kind: "same" as const, value })),
  ]
}
