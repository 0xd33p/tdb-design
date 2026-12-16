import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs"

const onValueChange = fn()

const meta = preview.meta({
  component: Tabs,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <Tabs
      defaultValue="overview"
      className="w-[420px]"
      onValueChange={onValueChange}
    >
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="rounded-2xl border p-4">
        <h3 className="font-medium">Workspace overview</h3>
        <p className="text-muted-foreground">
          Monitor usage and recent activity across your workspace.
        </p>
      </TabsContent>
      <TabsContent value="activity" className="rounded-2xl border p-4">
        <h3 className="font-medium">Recent activity</h3>
        <p className="text-muted-foreground">
          Review changes made by your team in the last 24 hours.
        </p>
      </TabsContent>
      <TabsContent value="settings" className="rounded-2xl border p-4">
        <h3 className="font-medium">Workspace settings</h3>
        <p className="text-muted-foreground">
          Manage members, billing, and access controls.
        </p>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvas, userEvent }) => {
    onValueChange.mockClear()
    const overviewTab = canvas.getByRole("tab", { name: "Overview" })
    await expect(overviewTab).toHaveAttribute("aria-selected", "true")
    await expect(canvas.getByText("Workspace overview")).toBeVisible()
    await userEvent.click(canvas.getByRole("tab", { name: "Activity" }))
    await expect(canvas.getByRole("tab", { name: "Activity" })).toHaveAttribute(
      "aria-selected",
      "true",
    )
    await expect(overviewTab).toHaveAttribute("aria-selected", "false")
    await expect(canvas.getByText("Recent activity")).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByText("Workspace overview")).not.toBeInTheDocument(),
    )
    await expect(onValueChange).toHaveBeenCalledWith(
      "activity",
      expect.anything(),
    )
  },
})

export const LineVariant = meta.story({
  render: () => (
    <Tabs defaultValue="summary" className="w-[420px]">
      <TabsList variant="line">
        <TabsTrigger value="summary">Summary</TabsTrigger>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>
      <TabsContent value="summary">
        <p className="text-muted-foreground">
          Your current plan includes unlimited projects and priority support.
        </p>
      </TabsContent>
      <TabsContent value="details">
        <p className="text-muted-foreground">
          Billing is handled annually and renews on March 1st.
        </p>
      </TabsContent>
      <TabsContent value="history">
        <p className="text-muted-foreground">
          No changes have been made to this plan in the last 30 days.
        </p>
      </TabsContent>
    </Tabs>
  ),
})

export const Disabled = meta.story({
  render: () => (
    <Tabs defaultValue="general" className="w-[420px]">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general" className="rounded-2xl border p-4">
        <p className="text-muted-foreground">
          Update the workspace name and default language.
        </p>
      </TabsContent>
      <TabsContent value="members" className="rounded-2xl border p-4">
        <p className="text-muted-foreground">
          Invite teammates and manage their roles.
        </p>
      </TabsContent>
      <TabsContent value="billing" className="rounded-2xl border p-4">
        <p className="text-muted-foreground">
          View invoices and update your payment method.
        </p>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("tab", { name: "Billing" })).toHaveAttribute(
      "aria-disabled",
      "true",
    )
  },
})
