/**
 * PROJECT FORM REGISTRY – LVI-Ekborg has one form: the quote request (tarjouspyyntö) on the contact
 * page. Short on purpose: what, where, who, how to reach you. Phone is required because the
 * company works by phone ("soita p. 040 653 1855 / Marko"); e-mail is optional.
 * apps-script/Site.js mirrors it (apps-script/site-sync.test.ts).
 */
import type { FormSpec } from './core/forms/types'

export const customerOptions = [
  { value: 'koti', label: 'Koti tai mökki' },
  { value: 'taloyhtio', label: 'Taloyhtiö' },
  { value: 'yritys', label: 'Yritys tai rakennusliike' },
] as const

export const serviceOptions = [
  { value: 'putkityot', label: 'Putkityöt tai putkiremontti' },
  { value: 'lammitys', label: 'Lämmitysjärjestelmä' },
  { value: 'ilmanvaihto', label: 'Ilmanvaihto' },
  { value: 'remontit', label: 'Kylpyhuone- tai huoneistoremontti' },
  { value: 'muu', label: 'Muu työ tai en ole varma' },
] as const

export const inquiryForm: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'customer', label: 'Kenen kohteeseen?', type: 'radio', required: true, options: customerOptions },
    { name: 'service', label: 'Mitä pitäisi tehdä?', type: 'select', required: true, options: serviceOptions },
    { name: 'message', label: 'Kerro kohteesta', type: 'textarea', required: true, minLength: 10, maxLength: 2000 },
    { name: 'location', label: 'Kohteen paikkakunta', type: 'text', maxLength: 120, autoComplete: 'address-level2' },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: inquiryForm,
}

/** Plain names of the collected data for the privacy notice (the labels are questions). */
export const privacyFieldNames = ['kohteen tyyppi', 'toivottu työ', 'kuvaus kohteesta', 'kohteen paikkakunta', 'nimi', 'puhelinnumero', 'sähköposti']
