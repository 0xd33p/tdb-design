import { useState } from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { PasswordInput } from "./password-input"
import { SettingsRow } from "./settings-row"
import type { UserSettingsDialogLabels } from "./types"

type PasswordField = "currentPassword" | "newPassword" | "confirmPassword"

type PasswordValues = Record<PasswordField, string>

type PasswordErrors = Partial<Record<PasswordField, string>>

const EMPTY_VALUES: PasswordValues = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
}

export type PasswordSectionProps = {
  labels: UserSettingsDialogLabels
  onPasswordChange?: (input: {
    currentPassword: string
    newPassword: string
  }) => Promise<void> | void
}

export function PasswordSection({
  labels,
  onPasswordChange,
}: PasswordSectionProps) {
  const [values, setValues] = useState<PasswordValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<PasswordErrors>({})
  const [pending, setPending] = useState(false)

  function validate(): PasswordErrors {
    const next: PasswordErrors = {}
    if (!values.currentPassword) {
      next.currentPassword = labels.account.passwordRequired
    } else if (values.currentPassword.length < 8) {
      next.currentPassword = labels.account.passwordMin
    }
    if (!values.newPassword) {
      next.newPassword = labels.account.passwordRequired
    } else if (values.newPassword.length < 8) {
      next.newPassword = labels.account.passwordMin
    }
    if (!values.confirmPassword) {
      next.confirmPassword = labels.account.passwordConfirmRequired
    } else if (values.newPassword !== values.confirmPassword) {
      next.confirmPassword = labels.account.passwordMismatch
    }
    return next
  }

  function changeField(field: PasswordField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  async function submit() {
    const next = validate()
    setErrors(next)
    if (Object.values(next).some(Boolean)) return
    setPending(true)
    try {
      await onPasswordChange?.({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      })
      setValues(EMPTY_VALUES)
      setErrors({})
    } catch {
      return
    } finally {
      setPending(false)
    }
  }

  const fields: {
    field: PasswordField
    id: string
    testId: string
    label: string
  }[] = [
    {
      field: "currentPassword",
      id: "current_password",
      testId: "current-password-input",
      label: labels.account.currentPassword,
    },
    {
      field: "newPassword",
      id: "new_password",
      testId: "new-password-input",
      label: labels.account.newPassword,
    },
    {
      field: "confirmPassword",
      id: "confirm_password",
      testId: "confirm-password-input",
      label: labels.account.confirmPassword,
    },
  ]

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
      className="flex flex-col divide-y divide-border"
    >
      {fields.map(({ field, id, testId, label }) => (
        <SettingsRow key={field} label={label} htmlFor={id}>
          <div className="flex flex-col gap-2">
            <PasswordInput
              id={id}
              data-testid={testId}
              className="h-8"
              placeholder="••••••••"
              aria-invalid={Boolean(errors[field])}
              value={values[field]}
              showLabel={labels.account.showPassword}
              hideLabel={labels.account.hidePassword}
              onChange={(event) => changeField(field, event.target.value)}
            />
            {errors[field] ? (
              <FieldError errors={[{ message: errors[field] }]} />
            ) : null}
          </div>
        </SettingsRow>
      ))}
      <div className="flex justify-end pt-5">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? <Spinner /> : null}
          {labels.account.update}
        </Button>
      </div>
    </form>
  )
}
