import { FormInput } from '#/components/shared/form-input'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { Field, FieldGroup } from '#/components/ui/field'
import { resetPassword } from '#/lib/auth-client'
import { ResetPasswordSchema } from '@repo/validator'
import { useForm } from '@tanstack/react-form'
import { useNavigate, useSearch, createFileRoute } from '@tanstack/react-router'
import { AlertCircle, Loader2 } from 'lucide-react'
import { useState } from 'react'


export const Route = createFileRoute('/_public/reset-password/')({
  component: ResetPasswordForm,
})

function ResetPasswordForm() {
  const navigate = useNavigate()
  // রাউট ফাইলে validateSearch: v.object({ token: v.optional(v.string()) }) দিন
  const { token } = useSearch({ strict: false }) as { token?: string }
  const [serverError, setServerError] = useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
    validators: {
      onBlur: ResetPasswordSchema,
      onSubmit: ResetPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      if (!token) {
        setServerError('রিসেট টোকেন পাওয়া যায়নি বা মেয়াদ শেষ হয়ে গেছে।')
        return
      }

      setServerError(null)
      const { error } = await resetPassword({
        newPassword: value.newPassword,
        token,
      })

      if (error) {
        setServerError(error.message || 'পাসওয়ার্ড পরিবর্তন করা সম্ভব হয়নি।')
        return
      }

      navigate({ to: '/login' })
    },
  })

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="border-primary/15 shadow-sm">
        <CardHeader className="space-y-1.5 text-center">
          <CardTitle className="text-2xl font-bold text-brand-gradient">
            Reset Password
          </CardTitle>
          <CardDescription>আপনার নতুন পাসওয়ার্ড সেট করুন</CardDescription>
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
              <form.Field
                name="newPassword"
                children={(field) => (
                  <FormInput
                    field={field}
                    label="New Password"
                    type="password"
                    placeholder="কমপক্ষে ৮ অক্ষর"
                  />
                )}
              />

              <form.Field
                name="confirmPassword"
                children={(field) => (
                  <FormInput
                    field={field}
                    label="Confirm Password"
                    type="password"
                    placeholder="পুনরায় পাসওয়ার্ড দিন"
                  />
                )}
              />

              {serverError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                >
                  <AlertCircle className="size-4 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              <Field>
                <form.Subscribe
                  selector={(state) => [state.canSubmit, state.isSubmitting]}
                  children={([canSubmit, isSubmitting]) => (
                    <Button
                      type="submit"
                      className="w-full h-10 bg-brand-gradient border-0 font-semibold"
                      disabled={!canSubmit || isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 size-4 animate-spin" />
                          Updating...
                        </>
                      ) : (
                        'Reset Password'
                      )}
                    </Button>
                  )}
                />
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
