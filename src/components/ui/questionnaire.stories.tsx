import type { ComponentProps, FormEvent } from "react"
import preview from "../../../.storybook/preview"
import { expect, fn, waitFor } from "storybook/test"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "./questionnaire"

const surveyItems = [
  {
    name: "role",
    required: true,
    choices: [
      { value: "engineering" },
      { value: "design" },
      { value: "product" },
    ],
  },
  {
    name: "priorities",
    required: true,
    choices: [
      { value: "onboarding" },
      { value: "performance" },
      { value: "collaboration" },
    ],
  },
  {
    name: "feedback",
    required: true,
  },
] as const

function Survey(props: ComponentProps<typeof Questionnaire>) {
  return (
    <Questionnaire
      items={surveyItems}
      className="w-96"
      shortcuts="letters"
      {...props}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="role" required>
        <QuestionnaireTitle>What is your role?</QuestionnaireTitle>
        <QuestionnaireDescription>
          This helps us tailor the workspace to your daily workflow.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="engineering">
            Engineering
            <QuestionnaireChoiceDescription>
              Build and ship features
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="design">
            Design
            <QuestionnaireChoiceDescription>
              Shape flows and interfaces
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="product">
            Product
            <QuestionnaireChoiceDescription>
              Set direction and priorities
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="priorities" required multiple>
        <QuestionnaireTitle>Which areas matter most?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Select every option your team plans to invest in.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="onboarding">
            Faster onboarding
            <QuestionnaireChoiceDescription>
              Help new teammates reach their first win sooner
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="performance">
            Better performance
            <QuestionnaireChoiceDescription>
              Keep large workspaces responsive
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
          <QuestionnaireChoice value="collaboration">
            Team collaboration
            <QuestionnaireChoiceDescription>
              Improve reviews and shared editing
            </QuestionnaireChoiceDescription>
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="feedback" required>
        <QuestionnaireTitle>What should we improve first?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Share one concrete change that would make your week easier.
        </QuestionnaireDescription>
        <QuestionnaireInput placeholder="e.g. Faster search and clearer empty states" />
        <QuestionnaireError>
          Share a short answer before submitting.
        </QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  )
}

const meta = preview.meta({
  component: Questionnaire,
  parameters: { layout: "centered" },
  args: {
    defaultItem: "role",
  },
})

export const Default = meta.story({
  args: {
    defaultItem: "role",
    onSubmit: fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
    }),
  },
  render: (args) => <Survey {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const engineering = canvas.getByRole("radio", { name: /Engineering/ })
    await userEvent.click(engineering)
    await expect(engineering).toBeChecked()
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await expect(canvas.getByText("Question 2 of 3")).toBeVisible()
    const onboarding = canvas.getByRole("checkbox", {
      name: /Faster onboarding/,
    })
    const performance = canvas.getByRole("checkbox", {
      name: /Better performance/,
    })
    await userEvent.click(onboarding)
    await userEvent.click(performance)
    await expect(onboarding).toBeChecked()
    await expect(performance).toBeChecked()
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await expect(canvas.getByText("Question 3 of 3")).toBeVisible()
    await userEvent.type(
      canvas.getByRole("textbox"),
      "Faster search and clearer empty states.",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }))
    await expect(args.onSubmit).toHaveBeenCalled()
  },
})

export const MultipleChoice = meta.story({
  args: {
    defaultItem: "priorities",
  },
  render: (args) => <Survey {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Question 2 of 3")).toBeVisible()
    const onboarding = canvas.getByRole("checkbox", {
      name: /Faster onboarding/,
    })
    const collaboration = canvas.getByRole("checkbox", {
      name: /Team collaboration/,
    })
    await userEvent.click(onboarding)
    await userEvent.click(collaboration)
    await expect(onboarding).toBeChecked()
    await expect(collaboration).toBeChecked()
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await expect(canvas.getByText("Question 3 of 3")).toBeVisible()
  },
})

export const ValidationError = meta.story({
  render: (args) => <Survey {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Next" }))
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Choose an answer to continue.",
    )
    await expect(
      canvas.getByRole("radio", { name: /Engineering/ }),
    ).toHaveAttribute("aria-invalid", "true")
  },
})

export const OptionalQuestion = meta.story({
  args: {
    defaultItem: "notes",
    onSubmit: fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
    }),
  },
  render: (args) => (
    <Questionnaire {...args} className="w-96" shortcuts="numbers">
      <QuestionnaireProgress />
      <QuestionnaireItem name="notes">
        <QuestionnaireTitle>Anything else we should know?</QuestionnaireTitle>
        <QuestionnaireDescription>
          This question is optional. Skip it if nothing comes to mind.
        </QuestionnaireDescription>
        <QuestionnaireInput placeholder="Share context for the team..." />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Skip" }))
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalled())
  },
})
