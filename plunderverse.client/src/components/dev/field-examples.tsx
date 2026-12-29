import { useId, useState } from 'react'
import { CircleAlert } from 'lucide-react'
import { z } from 'zod'

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '#/components/base/field'
import { Input } from '#/components/base/input'
import { Label } from '#/components/base/label'
import { Textarea } from '#/components/base/textarea'

export function LabelExample() {
  const id = useId()

  return (
    <div className="grid max-w-sm gap-1">
      <Label htmlFor={id}>Captain name</Label>
      <Input
        id={id}
        defaultValue="Vexara Korr"
        aria-describedby={`${id}-hint`}
      />
      <FieldDescription id={`${id}-hint`}>
        Select the label to focus the name.
      </FieldDescription>
    </div>
  )
}

const emailSchema = z.email()

export function InputExample() {
  const id = useId()
  const [email, setEmail] = useState('captain@invalid')
  const invalid = !emailSchema.safeParse(email).success

  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor={`${id}-name`}>Display name</FieldLabel>
        <Input id={`${id}-name`} defaultValue="Elias Vance" />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
        <Input
          id={`${id}-password`}
          type="password"
          autoComplete="new-password"
          placeholder="Enter a sample password"
        />
      </Field>
      <Field data-invalid={invalid}>
        <FieldLabel htmlFor={`${id}-email`}>Email address</FieldLabel>
        <Input
          type="email"
          id={`${id}-email`}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
        />
        {invalid && (
          <FieldError id={`${id}-error`} className="flex items-center gap-1">
            <CircleAlert aria-hidden className="size-3.5 shrink-0" />
            Enter a valid email address.
          </FieldError>
        )}
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-campaign`}>
          Campaign ID (read-only)
        </FieldLabel>
        <Input
          id={`${id}-campaign`}
          readOnly
          value="CMP-0492-A"
          className="font-mono"
        />
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor={`${id}-ship`}>Ship name (disabled)</FieldLabel>
        <Input id={`${id}-ship`} disabled value="Kestrel-9" />
      </Field>
    </div>
  )
}

export function TextareaExample() {
  const id = useId()

  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor={`${id}-background`}>Captain background</FieldLabel>
        <Textarea
          id={`${id}-background`}
          rows={3}
          defaultValue="A former navigation officer who knows every shortcut through the Outer Rim, including two that no longer exist."
        />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${id}-action`}>Custom action</FieldLabel>
        <Textarea
          id={`${id}-action`}
          rows={3}
          placeholder="Describe your action or dialogue…"
        />
      </Field>
    </div>
  )
}

export function FieldExample() {
  const id = useId()
  const [description, setDescription] = useState('')
  const invalid = !description.trim()

  return (
    <FieldSet>
      <FieldLegend>Starting story</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor={`${id}-title`}>Story title</FieldLabel>
          <Input
            id={`${id}-title`}
            defaultValue="Debt Collector at Port Halcyon"
          />
        </Field>
        <Field data-invalid={invalid}>
          <FieldLabel htmlFor={`${id}-description`}>Opening scene</FieldLabel>
          <Textarea
            id={`${id}-description`}
            rows={4}
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Your loan broker waits on a rain-slicked dock…"
            aria-invalid={invalid}
            aria-describedby={invalid ? `${id}-error ${id}-hint` : `${id}-hint`}
          />
          {invalid && (
            <FieldError id={`${id}-error`}>Enter an opening scene.</FieldError>
          )}
          <FieldDescription id={`${id}-hint`}>
            Set the scene and give the captain a reason to act.
          </FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
