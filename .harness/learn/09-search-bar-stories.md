# Search Bar Stories

Create `registry/blocks/search-bar/search-bar.stories.tsx`:

```tsx
import preview from '../../../.storybook/preview'
import { expect, fn, waitFor } from 'storybook/test'
import { SearchBar } from './search-bar'

const meta = preview.meta({
  title: 'Blocks/SearchBar',
  component: SearchBar,
  args: { onSearch: fn(), debounceMs: 0 },
})

export const Desktop = meta.story()

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole('button', { name: 'Mở tìm kiếm' })
    await userEvent.click(trigger)

    const input = canvas.getByRole('searchbox')
    await expect(input).toHaveFocus()

    await userEvent.type(input, 'áo')
    await waitFor(() => expect(args.onSearch).toHaveBeenLastCalledWith('áo'))

    await userEvent.keyboard('{Escape}')
    await expect(canvas.getByRole('button', { name: 'Mở tìm kiếm' })).toBeVisible()
  },
})
```

Verify the stories:

```bash
bun run lint
bun run build-storybook
bunx vitest --project=storybook --run
```
