# Search Bar Block

Create `registry/blocks/search-bar/search-bar.tsx`:

```tsx
import { Search, X } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react'
import { Button } from '@/components/ui/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { cn } from '@/lib/utils'

type SearchBarProps = {
  onSearch?: (value: string) => void
  debounceMs?: number
}

export function SearchBar({ onSearch, debounceMs = 300 }: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => onSearch?.(value), debounceMs)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false)
    }
  }

  return (
    <div className="flex w-full max-w-md items-center gap-2">
      {!isOpen && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Mở tìm kiếm"
          className="sm:hidden"
          onClick={() => setIsOpen(true)}
        >
          <Search />
        </Button>
      )}
      <div
        ref={(node) => {
          if (isOpen && node) {
            node.querySelector('input')?.focus()
          }
        }}
        className={cn('w-full', isOpen ? 'block' : 'hidden sm:block')}
      >
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            placeholder="Tìm kiếm..."
            aria-label="Tìm kiếm"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />
          {isOpen && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                aria-label="Đóng tìm kiếm"
                onClick={() => setIsOpen(false)}
              >
                <X />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>
    </div>
  )
}
```

Verify the block:

```bash
bun run lint
bun run build
```
