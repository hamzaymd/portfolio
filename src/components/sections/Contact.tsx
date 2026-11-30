import { useState, type ChangeEvent, type FormEvent } from 'react'
import { profile, socials, type SocialId } from '../../data/site'
import { isFormEndpointConfigured, sendMessage } from '../../lib/contact'
import { useLanguage } from '../../lib/languageContext'
import { pick } from '../../i18n/localized'
import { SectionHeading } from '../ui/SectionHeading'
import { Panel } from '../ui/Panel'
import { Button } from '../ui/Button'
import { Alert, ArrowUpRight, Check, GitHub, LinkedIn, Mail, Send } from '../icons'
import { cn } from '../../lib/cn'

type FieldName = 'name' | 'email' | 'message'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, boolean>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const emptyValues: FormValues = { name: '', email: '', message: '' }

const socialIcons: Record<SocialId, typeof GitHub> = {
  github: GitHub,
  linkedin: LinkedIn,
  email: Mail,
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) errors.name = true
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = true
  if (values.message.trim().length < 10) errors.message = true
  return errors
}

function fieldClass(invalid: boolean) {
  return cn(
    'w-full border bg-bg/60 px-3 py-2.5 font-mono text-[12px] text-fg transition-colors placeholder:text-fg-3/70',
    'focus:border-accent/60',
    invalid ? 'border-amber/60' : 'border-line hover:border-line-strong',
  )
}

export function Contact() {
  const { language, t } = useLanguage()
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [mode, setMode] = useState<'api' | 'mailto' | null>(null)
  const [honey, setHoney] = useState('')

  const onChange =
    (field: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: event.target.value }
      setValues(next)
      if (touched[field]) setErrors(validate(next))
    }

  const onBlur = (field: FieldName) => () => {
    setTouched((current) => ({ ...current, [field]: true }))
    setErrors(validate(values))
  }

  const reset = () => {
    setValues(emptyValues)
    setErrors({})
    setTouched({})
    setStatus('idle')
    setMode(null)
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Bots fill the hidden field; humans never see it.
    if (honey) {
      setMode('api')
      setStatus('success')
      return
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })

    const firstInvalid = (['name', 'email', 'message'] as const).find(
      (field) => nextErrors[field],
    )
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const result = await sendMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      })
      setMode(result.mode)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const endpointReady = isFormEndpointConfigured()

  return (
    <section id="contact" className="section" aria-label={t.contact.kicker}>
      <div className="shell">
        <SectionHeading
          index="05"
          kicker={t.contact.kicker}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="max-w-md font-display text-[clamp(1.4rem,3vw,1.9rem)] leading-tight text-fg">
              {t.contact.introTitle}
            </p>
            <p className="mt-4 max-w-md text-[12.5px] leading-relaxed text-fg-2">
              {t.contact.introBody(profile.name, pick(profile.role, language))}
            </p>

            <ul className="mt-7 space-y-2">
              {socials.map((social) => {
                const Icon = socialIcons[social.id]
                const external = social.href.startsWith('http')
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-3 border border-line bg-surface-1 px-4 py-3 transition-colors hover:border-accent/50"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="size-4 text-fg-2 transition-colors group-hover:text-accent" />
                        <span className="text-[12px] text-fg">{t.social[social.id]}</span>
                      </span>
                      <span className="flex items-center gap-2 font-mono text-[10px] text-fg-2">
                        {social.handle}
                        <ArrowUpRight className="size-3.5 text-fg-3 transition-colors group-hover:text-accent" />
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-6 flex items-center gap-3 border border-line bg-surface-1 px-4 py-3">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent led-pulse" />
              <div>
                <p className="text-[11px] text-fg">{t.status.available}</p>
                <p className="font-mono text-[9px] tracking-[0.12em] text-fg-2 uppercase">
                  {t.contact.reply}
                </p>
              </div>
            </div>
          </div>

          <div className="pb-3">
            <Panel className="receipt-sheet receipt-edge relative p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-dashed border-line pb-4">
                <div>
                  <p className="font-display text-sm text-fg">{t.contact.formTitle}</p>
                  <p className="mt-1 font-mono text-[8.5px] tracking-[0.18em] text-fg-2 uppercase">
                    {t.contact.formSubtitle}
                  </p>
                </div>
                <span className="border border-line px-2 py-1 font-mono text-[8.5px] tracking-[0.16em] text-fg-2 uppercase">
                  {t.contact.formTag}
                </span>
              </div>

              {status === 'success' ? (
                <div className="py-6 text-center" role="status">
                  <span className="mx-auto grid size-11 place-items-center border border-accent/50 bg-accent-soft text-accent">
                    <Check className="size-5" />
                  </span>
                  <p className="mt-4 font-display text-lg text-fg">
                    {mode === 'mailto' ? t.contact.successMailto : t.contact.success}
                  </p>
                  <p className="mx-auto mt-2 max-w-xs text-[12px] leading-relaxed text-fg-2">
                    {mode === 'mailto'
                      ? t.contact.successMailtoCopy(profile.email)
                      : t.contact.successApiCopy}
                  </p>
                  <p className="mt-4 font-mono text-[9px] tracking-[0.14em] text-fg-3 uppercase">
                    {t.contact.ref}{' '}
                    {new Date().toISOString().slice(0, 16).replace('T', ' ')}Z
                  </p>
                  <Button variant="outline" size="sm" onClick={reset} className="mt-5">
                    {t.contact.sendAnother}
                  </Button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="mt-5">
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <label
                          htmlFor="contact-name"
                          className="font-mono text-[9.5px] tracking-[0.18em] text-fg-2 uppercase"
                        >
                          <span aria-hidden="true" className="text-accent">&gt;</span>{' '}
                          {t.contact.name}
                        </label>
                        <span className="font-mono text-[8.5px] text-fg-3 uppercase">
                          {t.contact.required}
                        </span>
                      </div>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={onChange('name')}
                        onBlur={onBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder={t.contact.placeholders.name}
                        className={cn('mt-2', fieldClass(Boolean(errors.name)))}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[10px] text-amber"
                        >
                          <Alert className="size-3 shrink-0" />
                          {t.contact.errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <label
                          htmlFor="contact-email"
                          className="font-mono text-[9.5px] tracking-[0.18em] text-fg-2 uppercase"
                        >
                          <span aria-hidden="true" className="text-accent">&gt;</span>{' '}
                          {t.contact.email}
                        </label>
                        <span className="font-mono text-[8.5px] text-fg-3 uppercase">
                          {t.contact.required}
                        </span>
                      </div>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={onChange('email')}
                        onBlur={onBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder={t.contact.placeholders.email}
                        className={cn('mt-2', fieldClass(Boolean(errors.email)))}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[10px] text-amber"
                        >
                          <Alert className="size-3 shrink-0" />
                          {t.contact.errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <label
                          htmlFor="contact-message"
                          className="font-mono text-[9.5px] tracking-[0.18em] text-fg-2 uppercase"
                        >
                          <span aria-hidden="true" className="text-accent">&gt;</span>{' '}
                          {t.contact.message}
                        </label>
                        <span className="font-mono text-[8.5px] text-fg-3 uppercase">
                          {values.message.length}/600
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        maxLength={600}
                        value={values.message}
                        onChange={onChange('message')}
                        onBlur={onBlur('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        placeholder={t.contact.placeholders.message}
                        className={cn('mt-2 resize-y', fieldClass(Boolean(errors.message)))}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 flex items-center gap-1.5 text-[10px] text-amber"
                        >
                          <Alert className="size-3 shrink-0" />
                          {t.contact.errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
                  >
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honey}
                      onChange={(event) => setHoney(event.target.value)}
                    />
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="mt-5 flex items-start gap-2 border border-amber/40 bg-amber-soft p-3 text-[11px] leading-relaxed text-amber"
                    >
                      <Alert className="mt-0.5 size-3.5 shrink-0" />
                      <span>
                        {t.contact.errorBefore}{' '}
                        <a className="underline underline-offset-2" href={`mailto:${profile.email}`}>
                          {profile.email}
                        </a>
                        {t.contact.errorAfter}
                      </span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === 'sending'}
                    className="mt-5 w-full"
                  >
                    {status === 'sending' ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="size-2 animate-pulse rounded-full bg-accent-ink"
                        />
                        {t.contact.sending}
                      </>
                    ) : (
                      <>
                        {t.contact.send}
                        <Send className="size-3.5" />
                      </>
                    )}
                  </Button>

                  <p className="mt-3 text-center font-mono text-[8.5px] leading-relaxed tracking-[0.1em] text-fg-3 uppercase">
                    {endpointReady ? t.contact.inboxNote : t.contact.endpointNote}
                  </p>
                </form>
              )}
            </Panel>
          </div>
        </div>
      </div>
    </section>
  )
}
