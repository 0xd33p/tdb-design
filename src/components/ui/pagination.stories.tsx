import preview from "../../../.storybook/preview"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination"

const meta = preview.meta({
  component: Pagination,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <div className="w-[520px]">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#page-1" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-1">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-2" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-3">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-10">10</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#page-3" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  ),
})

export const MiddlePage = meta.story({
  render: () => (
    <div className="w-[520px]">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#page-4" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-1">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-4">4</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-5" isActive>
              5
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-6">6</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#page-10">10</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#page-6" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  ),
})
