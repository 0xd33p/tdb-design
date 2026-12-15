# Search Bar Block

Create `registry/blocks/search-bar/search-bar.tsx`:

```tsx
import { SearchIcon, X } from 'lucide-react'
import {
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { cn } from '@/lib/utils'

const MOBILE_QUERY = '(max-width: 639px)'

function subscribeToMobile(callback: () => void) {
  const mediaQuery = window.matchMedia(MOBILE_QUERY)
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches
}

function getServerSnapshot() {
  return false
}

type SearchBarProps = {
  onSearch?: (value: string) => void
  debounceMs?: number
}

export function SearchBar({ onSearch, debounceMs = 300 }: SearchBarProps) {
  const isMobile = useSyncExternalStore(
    subscribeToMobile,
    getMobileSnapshot,
    getServerSnapshot,
  )
  const [isOpen, setIsOpen] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => onSearch?.(value), debounceMs)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape' && isMobile) {
      setIsOpen(false)
    }
  }

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setIsOpen(true)
    }
  }

  return (
    <div
      className={cn(
        isMobile && !isOpen ? 'w-8' : 'w-full max-w-md',
        isMobile && isOpen && 'animate-in fade-in slide-in-from-left-4 duration-200',
      )}
    >
      {isMobile && !isOpen ? (
        <InputGroup
          role="button"
          tabIndex={0}
          aria-label="Mở tìm kiếm"
          onClick={() => setIsOpen(true)}
          onKeyDown={handleTriggerKeyDown}
        >
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      ) : (
        <InputGroup>
          <InputGroupInput
            type="search"
            placeholder="Tìm kiếm..."
            aria-label="Tìm kiếm"
            autoFocus={isMobile}
            className="[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          {isMobile && (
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
      )}
    </div>
  )
}
```

Verify the block:

```bash
bun run lint
bun run build
```
