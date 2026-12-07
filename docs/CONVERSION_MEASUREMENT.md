# Conversion measurement – LVI-Ekborg Oy

Nothing is tracked in the demo: no analytics, pixels or cookies. The events below are already sent to the starter's `track()` function, which is a no-op until a production analytics provider is configured with visitor consent (Apollo: analytics is an optional production add-on).

## Primary conversion metric

**Completed quote requests** (`form_submit_success`, form `contact`) – a qualified inquiry only when the request contains a real job. Not a sale.

## Secondary metrics

| Event | Where | Meaning |
|---|---|---|
| `phone_click` | header, hero, mobile call bar, cards, CTAs, FAQ (`location` param) | Intent to call (not a completed call) |
| `email_click` | footer, contact card, form hint | Intent to e-mail |
| `cta_click` | "Pyydä tarjous" CTAs (`location`, `label` = service) | Movement toward the form |
| `form_start` | first input in the form | Engagement with the form |
| `service_interest` | service selector on the home page (`label` = service) | Which service visitors look at |
| `map_load` | area map on the contact page | Checking the service area |

Micro-conversions (clicks, form starts) are kept separate from qualified inquiries, confirmed jobs and revenue, which only the company knows (ask the customer to note "where did you find us").

## Implementation requirements for production

- Choose the tool with the customer (GA4 via the starter's provider, or a privacy-friendly alternative).
- Consent banner designed in the site's style before any analytics loads; no personal data in events (the starter sanitises parameters).
- Update the tietosuojaseloste (the starter's generator adds analytics only when it is active).

## Baseline

- No baseline exists: the old website is offline and had no accessible analytics data.
- No lab speed baseline was measured for the demo (Prompt §15); speed comes from the starter's rules and `npm run check`. Real visitors' speed can be followed after launch.

## Optimisation opportunities after launch

- Hero headline and the order of the two CTAs (quote vs. phone).
- Share of quote requests per service (selector interest vs. requests).
- Form completion rate and the effect of the optional e-mail field.
- Mobile call-bar usage vs. form usage.
