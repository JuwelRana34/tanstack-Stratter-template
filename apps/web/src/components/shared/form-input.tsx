import { Field, FieldLabel } from '#/components/ui/field.tsx'
import { Input } from '#/components/ui/input.tsx'
import type { AnyFieldApi } from '@tanstack/react-form'
import { EyeIcon, EyeOff } from 'lucide-react'
import { useState } from 'react'

interface FormInputProps extends React.ComponentProps<'input'> {
  field: AnyFieldApi
  label: string
  labelRight?: React.ReactNode // যেমন: "Forgot your password?" লিংক বসানোর জন্য
}

export function FormInput({
  field,
  label,
  labelRight,
  type = 'text',
  ...props
}: FormInputProps) {
  // ফিল্ড টাচ করার পর যদি কোনো ভ্যালিডেশন এরর থাকে তা বের করা
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const errorMessage =
    field.state.meta.isTouched && field.state.meta.errors.length > 0
      ? field.state.meta.errors
          .map((err) => (typeof err === 'string' ? err : err?.message))
          .filter(Boolean)
          .join(', ')
      : null

  return (
    <Field>
      <div className="flex items-center">
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
        {labelRight}
      </div>

      <div className="flex items-center relative">
        <Input
          id={field.name}
          name={field.name}
          type={type === 'password' && isPasswordVisible ? 'text' : type}
          value={field.state.value ?? ''}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={!!errorMessage}
          {...props}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className="ml-2 text-sm text-muted-foreground hover:text-foreground absolute right-2 top-1/2 transform -translate-y-1/2"
          >
            {isPasswordVisible ? <EyeOff /> : <EyeIcon />}
          </button>
        )}
      </div>

      {errorMessage && (
        <p className="text-sm font-medium text-destructive">{errorMessage}</p>
      )}
    </Field>
  )
}
