import { useState } from 'react'
import { cn } from '#/lib/utils'
import { Button } from '#/components/ui/button.tsx'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card.tsx'
import { Field, FieldDescription, FieldGroup } from '#/components/ui/field.tsx'

import { useForm } from '@tanstack/react-form'
import { LoginSchema, type LoginInput } from '@repo/validator'
import { FormInput } from './shared/form-input'
import { Link, useNavigate } from '@tanstack/react-router'
import { signIn } from '#/lib/auth-client'
import { AlertCircle, Loader2 } from 'lucide-react'

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    } satisfies LoginInput,
    validators: {
      onBlur: LoginSchema,
      onSubmit: LoginSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const { error } = await signIn.email({
          email: value.email,
          password: value.password,
          callbackURL: import.meta.env.VITE_CALLBACK_URL || "http://localhost:3000"
        })

        if (error) {
          setServerError(
            error.message || 'Invalid email or password. Please try again.',
          )
          return
        }

        setServerError(null)
        navigate({ to: '/' })
      } catch {
        setServerError('Something went wrong. Please check your connection.')
      }
    },
  })

  return (
    <div className={cn('w-full max-w-md mx-auto', className)} {...props}>
      <Card className="border-primary/15 shadow-sm">
        <CardHeader className="space-y-1.5 text-center">
          {/* ✅ হার্ডকোডেড indigo-purple-pink সরিয়ে গ্লোবাল text-brand-gradient ব্যবহার করা হয়েছে */}
          <CardTitle className="text-2xl font-bold capitalize py-0.5 text-brand-gradient">
            Login to your account
          </CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              e.stopPropagation()
              form.handleSubmit()
            }}
          >
            <FieldGroup className="gap-4">
              {/* Reusable Email Input */}
              <form.Field
                name="email"
                children={(field) => (
                  <FormInput
                    field={field}
                    label="Email"
                    type="email"
                    placeholder="m@example.com"
                  />
                )}
              />

              {/* Reusable Password Input */}
              <form.Field
                name="password"
                children={(field) => (
                  <FormInput
                    field={field}
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    labelRight={
                      <Link
                        to="/forgot-password"
                        className="ml-auto inline-block text-xs font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </Link>
                    }
                  />
                )}
              />

              {/* সার্ভার এরর অ্যালার্ট */}
              {serverError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                >
                  <AlertCircle className="size-4 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              <Field className="gap-2.5 pt-1">
                <form.Subscribe
                  selector={(state) => [state.canSubmit, state.isSubmitting]}
                  children={([canSubmit, isSubmitting]) => (
                    <Button
                      type="submit"
                      className="w-full h-10 bg-brand-gradient border-0 font-semibold hover:opacity-95"
                      disabled={!canSubmit || isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 size-4 animate-spin" />
                          Logging in...
                        </>
                      ) : (
                        'Login'
                      )}
                    </Button>
                  )}
                />

                <Button
                  disabled
                  variant="outline"
                  type="button"
                  className="w-full h-10"
                >
                  Login with Google
                </Button>

                <FieldDescription className="text-center pt-1">
                  Don&apos;t have an account?{' '}
                  <Link
                    to="/"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Sign up
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
