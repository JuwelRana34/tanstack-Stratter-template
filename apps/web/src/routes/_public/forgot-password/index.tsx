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
import { requestPasswordReset } from '#/lib/auth-client'
import { ForgotPasswordSchema, type ForgotPasswordInput } from '@repo/validator'
import { useForm } from '@tanstack/react-form'
import { createFileRoute, Link } from '@tanstack/react-router'
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/_public/forgot-password/')({
  component: ForgotPasswordForm,
})

function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSent, setIsSent] = useState(false)

  const form = useForm({
    defaultValues: { email: '' } satisfies ForgotPasswordInput,
    validators: {
      onBlur: ForgotPasswordSchema,
      onSubmit: ForgotPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setServerError(null)
      try {
        const { error } = await requestPasswordReset({
          email: value.email,
          redirectTo: `${window.location.origin}/reset-password`,
        })

        if (error) {
          setServerError(error.message || 'রিসেট লিংক পাঠানো সম্ভব হয়নি।')
          return
        }

        setIsSent(true)
      } catch {
        setServerError('সার্ভারের সাথে সংযোগ করা যাচ্ছে না। আবার চেষ্টা করুন।')
      }
    },
  })

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="border-primary/15 shadow-sm">
        <CardHeader className="space-y-1.5 text-center">
          <CardTitle className="text-2xl font-bold text-brand-gradient">
            Forgot Password
          </CardTitle>
          <CardDescription>
            আপনার একাউন্টের ইমেইল দিন, আমরা পাসওয়ার্ড রিসেট লিংক পাঠিয়ে দেব
          </CardDescription>
        </CardHeader>

        <CardContent>
          {isSent ? (
            <div className="space-y-4 text-center py-2">
              <div className="inline-flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
                <CheckCircle2 className="size-6" />
              </div>
              <p className="text-sm">
                আপনার ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। অনুগ্রহ করে
                ইনবক্স (অথবা স্প্যাম ফোল্ডার) চেক করুন।
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link to="/login">Back to Login</Link>
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit()
              }}
            >
              <FieldGroup className="gap-4">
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

                {serverError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                  >
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                <Field className="gap-3">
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
                            Sending link...
                          </>
                        ) : (
                          'Send Reset Link'
                        )}
                      </Button>
                    )}
                  />

                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
                  >
                    <ArrowLeft className="size-4" />
                    Back to Login
                  </Link>
                </Field>
              </FieldGroup>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
