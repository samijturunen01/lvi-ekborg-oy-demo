/**
 * Tarjouspyyntö (src/forms.ts → inquiryForm). Delivery comes from the build's transport: the demo
 * sends nothing ("Demoversio – viestiä ei lähetetty."), production posts to Apps Script with
 * invisible Turnstile. The phone number is always offered as the alternative.
 */
import type { FormValues } from '../core/forms/types'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { customerOptions, inquiryForm, serviceOptions } from '../forms'

const inputClass =
  'mt-2 block min-h-12 w-full rounded-none border-2 border-line bg-white px-4 py-3 text-ink placeholder:text-steel/80 hover:border-grey focus:border-navy focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-red-ink aria-[invalid=true]:border-red-ink'
const errorClass = 'mt-2 text-sm font-semibold text-red-ink'

function Label({ form, name, children, optional }: { form: FormController; name: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={form.ids[name]} className="font-semibold text-navy">
      {children}
      {optional ? <span className="font-normal text-steel"> (vapaaehtoinen)</span> : <span aria-hidden="true" className="text-red-ink"> *</span>}
    </label>
  )
}

export function InquiryForm({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(inquiryForm, { initialValues })

  return (
    <form {...form.formProps} className="grid gap-7">
      <ErrorSummary
        form={form}
        className="border-l-4 border-red-ink bg-[#fff0f0] p-5 text-[#8a0000] focus:outline-none [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&>p]:font-semibold"
      />
      <p className="text-sm text-steel">Tähdellä (*) merkityt kentät ovat pakollisia.</p>

      <fieldset aria-describedby={form.errors.customer ? `${form.ids.customer}-error` : undefined}>
        <legend className="font-semibold text-navy">
          Kenen kohteeseen?<span aria-hidden="true" className="text-red-ink"> *</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {customerOptions.map((o) => {
            const props = form.option('customer', o.value)
            return (
              <label
                key={o.value}
                className={`inline-flex min-h-12 items-center gap-2.5 border-2 px-4 py-2 font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red-ink ${
                  props.checked ? 'border-navy bg-navy text-white' : 'border-line bg-white text-navy hover:border-grey'
                }`}
              >
                <input {...props} className="size-4 accent-red-ink" />
                {o.label}
              </label>
            )
          })}
        </div>
        <FieldError form={form} name="customer" className={errorClass} />
      </fieldset>

      <div>
        <Label form={form} name="service">
          Mitä pitäisi tehdä?
        </Label>
        <select {...form.input('service')} className={`${inputClass} cursor-pointer`}>
          <option value="">Valitse työ</option>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <FieldError form={form} name="service" className={errorClass} />
      </div>

      <div>
        <Label form={form} name="message">
          Kerro kohteesta
        </Label>
        <textarea
          {...form.input('message')}
          rows={5}
          className={inputClass}
          placeholder="Esim. omakotitalon putkiremontti, rakennettu 1970-luvulla, kaksi kylpyhuonetta. Toivottu ajankohta keväällä."
        />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label form={form} name="location" optional>
            Kohteen paikkakunta
          </Label>
          <input {...form.input('location')} className={inputClass} placeholder="Esim. Outokumpu, Joensuu, Polvijärvi" />
          <FieldError form={form} name="location" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="name">
            Nimi
          </Label>
          <input {...form.input('name')} className={inputClass} />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="phone">
            Puhelinnumero
          </Label>
          <input {...form.input('phone')} inputMode="tel" className={inputClass} />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
        <div className="sm:col-span-2">
          <Label form={form} name="email" optional>
            Sähköposti
          </Label>
          <input {...form.input('email')} inputMode="email" className={inputClass} />
          <FieldError form={form} name="email" className={errorClass} />
        </div>
      </div>

      <Honeypot form={form} />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button {...form.submitProps} className="btn btn-red disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
        </button>
        <p className="text-sm text-steel">
          Tai soita: <PhoneLink phone={site.business.phone} location="form" className="link nowrap" />
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="font-semibold text-navy focus:outline-none data-[form-status=demo]:border-l-4 data-[form-status=demo]:border-navy data-[form-status=demo]:bg-mist data-[form-status=demo]:p-4 data-[form-status=error]:border-l-4 data-[form-status=error]:border-red-ink data-[form-status=error]:bg-[#fff0f0] data-[form-status=error]:p-4 data-[form-status=error]:text-[#8a0000]"
      />
      <p className="border-t border-line pt-5 text-sm text-steel">
        Jos lomakkeen lähetys ei onnistu, soita <PhoneLink phone={site.business.phone} location="form_error_hint" className="link nowrap" /> tai lähetä
        sähköpostia: <EmailLink email={site.business.email} location="form_error_hint" className="link break-words" />.
      </p>
    </form>
  )
}
