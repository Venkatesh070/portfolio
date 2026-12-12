# Portfolio analytics email reports

This document explains how visitor analytics are collected on the portfolio site, how the daily report is built, and exactly how that report is emailed.

There is one scheduled analytics email: the **Daily Portfolio Analytics Report**. Contact-form enquiry emails are a separate mail path and are described at the end so they are not confused with analytics reporting.

The report is built only from real Firebase Analytics events that have been exported to Google BigQuery. Visitor rows are never invented. If a field was not recorded, the email shows a fallback such as `Anonymous`, `Not recorded`, `Unknown device`, or `Unknown model`.

## 1. What the email is

Every day at **10:00 PM IST**, the deployed site sends one email titled:

```text
Daily Portfolio Analytics Report – <DD Mon YYYY>
```

Example subject:

```text
Daily Portfolio Analytics Report – 11 Dec 2026
```

The message has two bodies:

- An HTML layout with a dark header, summary cards, and a visitor table.
- A plain-text version of the same numbers, used by mail clients that do not render HTML.

The report covers one calendar day in `Asia/Kolkata`. Sessions are counted separately from page views.

## 2. End-to-end flow

```text
Visitor opens the site
        |
        v
Firebase Analytics records browser events
(page views, clicks, project views, IP, device, optional name)
        |
        v
Google Analytics 4 exports those events to BigQuery
(daily tables, and intraday tables when streaming export is on)
        |
        v
Vercel Cron calls /api/cron/daily-analytics-report
at 16:30 UTC = 10:00 PM IST
        |
        v
The route checks CRON_SECRET, then builds the report
from BigQuery for the current IST date
        |
        v
HTML and text email are generated
        |
        v
Gmail SMTP is used when GMAIL_APP_PASSWORD is set.
Otherwise Resend is used when RESEND_API_KEY is set.
        |
        v
Inbox receives the daily visitor report
```

Local development does not send this email by itself. A developer can trigger the same route manually against the running app.

## 3. How events are collected

### 3.1 Firebase startup

`AnalyticsProvider` is mounted in the root layout, so tracking runs on every page.

Firebase starts only in the browser, and only when these public values exist:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`

The other Firebase config values are also read from environment variables. If Analytics is not supported in the current browser, events are skipped.

Each browser gets an anonymous Firebase `user_pseudo_id`. That value is the stable visitor key used later in BigQuery. The email does not print the raw id. Rows are labeled `Visitor 001`, `Visitor 002`, and so on, ordered by first visit time on the report day.

### 3.2 Page and screen views

On every route or query-string change, the site logs:

| Event | What it stores | Used by the email |
| --- | --- | --- |
| `page_view` | `page_path`, `page_title`, `page_location` | `Pages Viewed` counts these events |
| `screen_view` | `firebase_screen`, `firebase_screen_class` | Recorded for Analytics; not a separate email column |

Screen names are derived from the path:

| Path | Screen name |
| --- | --- |
| `/` | `home` |
| `/works...` | `works` |
| `/contact...` | `contact` |
| `/projects/<slug>` | `project_<slug>` |
| `/privacy` | `privacy` |
| `/terms` | `terms` |
| anything else | path with slashes replaced by underscores |

### 3.3 Project views

A `project_view` event is logged when a case study is opened. Sources:

- A `/projects/<slug>` page.
- A works hash such as `#work-<slug>` or `#work-<slug>-details`.
- Opening a project detail panel in the works gallery.

Parameters include `project_name`, `project_slug`, and `page_path`. The email lists distinct project names in `Projects Viewed`. The summary card `Project views` counts those distinct names across visitors, not the raw event count.

### 3.4 Button and CTA clicks

A capture-phase click listener watches links, buttons, elements with `role="button"`, submit inputs, and elements marked `data-analytics`.

Ignored clicks:

- Default-prevented clicks
- Non-primary mouse buttons
- Elements with `data-analytics="false"`
- Disabled elements

Every accepted click logs `select_content` with:

- `content_type`: `button`
- `item_id`
- `item_name`
- `link_url`
- `page_location`
- `cta_type`

The CTA type is classified from the link, label, class name, and analytics id:

| CTA type | Typical match | Extra event | Email column |
| --- | --- | --- | --- |
| `email` | `mailto:`, email label or id | `email_click` | Email Clicked |
| `whatsapp` | `wa.me`, WhatsApp link, `wa-chat`, `ft-wa` | `whatsapp_click` | WhatsApp Clicked |
| `start_project` | Let's connect, Start a project, Talk about your project, `vp-talk` | `start_project_click` | Start Project Clicked |
| `contact` | `/contact`, Contact, Get in touch, Send enquiry | `contact_click` | Contact Clicked |
| `case_study` | View case study, `/works`, `/projects/` | none | not a Yes/No column |
| `other` | everything else | `cta_click` only if later classified | not a Yes/No column |

Case-study and other clicks are stored, but they do not become Yes/No columns. External links also log a `click` event with `outbound: true`.

### 3.5 Visitor IP, device, and name

Once per browser tab session, the site logs `visitor_context`. The session flag is `vt_visitor_context` in `sessionStorage`.

The event includes:

| Parameter | Source |
| --- | --- |
| `ip_address` | `GET /api/analytics/context`, or `unknown` if lookup fails |
| `device_name` | Browser user agent, plus browser name when detected |
| `device_model` | Device model from the user agent or Client Hints |
| `visitor_name` | Previously saved contact-form name, if any |
| `page_path` | Current path |

IP lookup order on the server:

1. First address in `x-forwarded-for`
2. `x-real-ip`
3. `cf-connecting-ip`
4. First address in `x-vercel-forwarded-for`

If that address is empty or a loopback address (`127.0.0.1`, `::1`, `::ffff:127.0.0.1`), the server asks `https://api.ipify.org?format=json` for the public IP. The response is not cached.

Google Analytics export does not store the visitor IP by itself. Historical visits from before `visitor_context` existed therefore show `Not recorded`.

Device name detection:

| Signal | Device name | Default model |
| --- | --- | --- |
| iPhone | Apple iPhone | iPhone |
| iPad, including iPadOS desktop mode | Apple iPad | iPad |
| Android mobile | Android phone | model text from the user agent when present |
| Android non-mobile | Android tablet | same |
| Macintosh | Apple Mac | Mac |
| Windows | Windows PC | Windows NT version when present |
| Linux | Linux PC | Linux |
| Client Hints platform | platform name, with `phone` when mobile | platform name |

When the browser exposes high-entropy Client Hints, a real model can replace the default. Browser names appended to the device name are Edge, Chrome, Safari, or Firefox.

If `visitor_context` has not arrived yet, the report falls back to the standard GA4 `device` record:

- Device name: brand + model or operating system + browser, for example `Apple iPhone · Safari`
- Device model: model + operating system version + browser, for example `iPhone · iOS 27.2 · Safari`

### 3.6 Visitor name

A name is known only when the visitor types it on the contact form.

`trackVisitorName` runs when:

- The name field loses focus and the trimmed value is at least 2 characters
- The enquiry is sent successfully

The name is:

1. Trimmed and cut to 80 characters
2. Saved in `localStorage` as `vt_visitor_name`
3. Stored as the Analytics user property `visitor_name` (cut to 36 characters)
4. Logged as `visitor_identity` with `visitor_name`

A successful enquiry also logs `generate_lead` with `visitor_name`, method, project type, scope, and currency. Failed enquiries log `enquiry_error`. Those enquiry events are stored in Analytics, but the daily email does not have a separate enquiry column.

On a later visit in the same browser, `visitor_context` includes the saved name. The report uses the latest name for that `user_pseudo_id`, including a name recorded on an earlier day. If no name exists, the row shows `Anonymous`.

String event parameters are cut to 100 characters before they are sent.

## 4. How events reach BigQuery

The daily email cannot read the Firebase console directly. Firebase / GA4 must export Analytics events into BigQuery.

Expected tables:

| Table pattern | Meaning |
| --- | --- |
| `events_YYYYMMDD` | Completed daily export for one UTC table date |
| `events_intraday_YYYYMMDD` | Same-day streaming export, if enabled |

For this project the dataset is `analytics_569312042` in location `asia-south1`. The table prefix is `events`.

Daily export is delayed. A day's table can appear after that day has ended. If the 10:00 PM job runs before the export lands, the email can show no visitors even though visits happened. Streaming export helps the same day, but the current dataset may contain only completed daily tables.

The report reads about 400 days of history so it can decide whether a visitor is new or returning, and so a previously entered name can still be shown.

## 5. Schedule and trigger

`vercel.json` registers:

```json
{
  "crons": [
    {
      "path": "/api/cron/daily-analytics-report",
      "schedule": "30 16 * * *"
    }
  ]
}
```

Vercel Cron uses UTC. `16:30 UTC` is `10:00 PM` in India Standard Time, every day.

The route accepts both `GET` and `POST`. The handler may run for up to 60 seconds.

### 5.1 Authorization

The request is rejected with HTTP 401 unless `CRON_SECRET` is set and one of these matches:

| Method | Value |
| --- | --- |
| Header | `Authorization: Bearer <CRON_SECRET>` |
| Query | `?secret=<CRON_SECRET>` |
| Header | `x-vercel-cron-secret: <CRON_SECRET>` |

Vercel Cron sends the cron secret when `CRON_SECRET` is configured on the project.

### 5.2 Query options

| Parameter | Default | Effect |
| --- | --- | --- |
| `date` | today's date in `Asia/Kolkata`, as `YYYY-MM-DD` | Builds the report for that IST day |
| `force=1` | off | Sends again even if that date was already marked as sent |

Example local trigger, with the dev server running:

```text
GET /api/cron/daily-analytics-report?date=2026-12-11&force=1
Authorization: Bearer <CRON_SECRET>
```

## 6. Report build sequence

`runDailyAnalyticsReport` does the following, in order:

1. Choose the report date. If none was passed, use today's IST date.
2. Stop with `BIGQUERY_NOT_CONFIGURED` if the project id, dataset, or service-account credentials are missing.
3. Unless `force` is set, check whether this date was already sent. If it was, return `ALREADY_SENT` with HTTP 200 and do not email again.
4. Query BigQuery and aggregate one row per visitor.
5. Stop with `EMAIL_NOT_CONFIGURED` if neither `GMAIL_APP_PASSWORD` nor `RESEND_API_KEY` is set.
6. Send the email.
7. Try to record that this date was sent.
8. Return success details: date, recipient, provider, summary, and visitor count.

A failure while writing the sent log does not undo a successful email. The log write is attempted after the message has already been sent.

## 7. BigQuery query in detail

### 7.1 Credentials

The server creates a BigQuery client from:

1. `GOOGLE_SERVICE_ACCOUNT_JSON`, a single-line service-account JSON string. Escaped newlines in the private key are restored before use.
2. Otherwise `GOOGLE_APPLICATION_CREDENTIALS`, a local path to the key file.
3. Otherwise Application Default Credentials.

The service account needs permission to run queries and read the Analytics dataset. Creating the duplicate-send log table also needs table-create permission.

### 7.2 Date window

For report date `D`:

- Day start is `D` at the beginning of the IST day, compared as a datetime.
- Day end is the next IST calendar date.
- Daily tables are scanned from 400 days before `D` through the next calendar suffix, so late UTC events that still belong to the IST day are included.
- Intraday tables are scanned from the report date suffix through the next suffix.

Event timestamps are microseconds. The query converts them with:

```sql
DATETIME(TIMESTAMP_MICROS(event_timestamp), 'Asia/Kolkata')
```

Only rows with a `user_pseudo_id` are kept.

### 7.3 Daily plus intraday, then daily-only fallback

The first query unions daily export tables with intraday tables. If that fails, commonly because `events_intraday_*` does not exist, the same query is retried without the intraday union.

### 7.4 Fields extracted from each event

| Field | Origin |
| --- | --- |
| `session_id` | integer event param `ga_session_id` |
| `project_name` | string event param `project_name` |
| `cta_type` | string event param `cta_type` |
| `ip_address` | string event param `ip_address` |
| `device_name` | string event param `device_name` |
| `device_model` | string event param `device_model` |
| `visitor_name` | event param `visitor_name`, else user property `visitor_name` |
| device brand, model, OS, OS version, category, browser | GA4 `device` record |

### 7.5 One row per visitor

Events on the report day are grouped by `user_pseudo_id`.

| Report value | Rule |
| --- | --- |
| First visit | Earliest event time that day |
| Last visit | Latest event time that day |
| Total visits | Distinct `ga_session_id` values. If a session id is missing, the event timestamp is used instead |
| Pages viewed | Count of `page_view` events |
| Projects viewed | Distinct `project_name` values from `project_view` |
| Contact clicked | Any `contact_click`, or `select_content` with `cta_type = contact` |
| Email clicked | Any `email_click`, or any event with `cta_type = email` |
| WhatsApp clicked | Any `whatsapp_click`, or any event with `cta_type = whatsapp` |
| Start project clicked | Any `start_project_click`, or any event with `cta_type = start_project` |
| IP address | Latest non-empty IP that day, ignoring the value `unknown` |
| Visitor name | Latest name that day, otherwise the latest known name in the scanned history |
| Device name | Latest custom device name, otherwise the GA4 device fallback |
| Device model | Latest custom device model, otherwise the GA4 device fallback |

A visitor is **new** when their earliest event in the scanned history falls on the report date. Otherwise the visitor is **returning**.

Rows are ordered by first visit time. The mapper then assigns `Visitor 001`, `Visitor 002`, and so on.

Fallbacks after mapping:

| Missing value | Shown as |
| --- | --- |
| Visitor name | `Anonymous` |
| IP address | `Not recorded` |
| Device name | `Unknown device` |
| Device model | `Unknown model` |
| Projects | `—` in HTML, `-` in text |

### 7.6 Summary cards

| Card | Calculation |
| --- | --- |
| Unique visitors | Number of visitor rows |
| New visitors | Rows marked new |
| Returning | Rows not marked new |
| Sessions | Sum of each visitor's total visits |
| Page views | Sum of each visitor's page views |
| Project views | Sum of distinct project names per visitor |
| Contact CTA | Number of visitors who clicked contact at least once |
| Email CTA | Number of visitors who clicked email at least once |
| WhatsApp CTA | Number of visitors who clicked WhatsApp at least once |
| Start project CTA | Number of visitors who clicked start-project at least once |
| Timezone | Always `Asia/Kolkata` |
| Report date | Formatted as `11 Dec 2026` |

CTA summary cards count visitors, not raw click totals. A visitor who clicked Contact three times still adds 1 to the Contact CTA card. The table cell is Yes if that visitor clicked at least once.

## 8. Email contents

### 8.1 HTML layout

The HTML email uses inline styles so common mail clients keep the layout.

1. Dark header with the label `Portfolio analytics`, the title `Daily visitor report`, and the date, timezone, and a note that sessions are counted separately from page views.
2. Summary section with the cards listed above, four cards per row.
3. Visitor details table.

Visitor table columns, left to right:

1. Visitor ID
2. Visitor Name
3. IP Address
4. Device Name
5. Device Model
6. First Visit (Date & Time)
7. Last Visit (Date & Time)
8. Total Visits
9. Pages Viewed
10. Projects Viewed
11. Contact Clicked
12. Email Clicked
13. WhatsApp Clicked
14. Start Project Clicked

Visit times are formatted in IST, for example `11 Dec 07:42 PM`.

If the query returns no visitors, the table shows one message:

```text
No visitors recorded for this day in BigQuery export yet.
```

A footnote explains that visitor ids are anonymous labels mapped from Firebase `user_pseudo_id`, and that a name appears only when the person entered it on the contact form.

All visitor-provided text is HTML-escaped before it is inserted.

### 8.2 Plain-text layout

The text body repeats the subject line, timezone, summary counts, and one line per visitor:

```text
Visitor 001 · name=Anonymous · ip=Not recorded · device=Apple iPhone · Safari · model=iPhone · iOS 27.2 · Safari · 11 Dec 07:42 PM · 11 Dec 08:10 PM · visits=1 · pages=12 · projects=PropFlo · contact=Yes · email=No · whatsapp=No · start=No
```

## 9. How the email is sent

`sendDailyAnalyticsReportEmail` builds the subject, HTML, and text, then chooses a recipient and a provider.

### 9.1 Recipient

The first non-empty value wins:

1. `REPORT_EMAIL_TO`
2. `CONTACT_RECEIVER_EMAIL`
3. `NEXT_PUBLIC_EMAIL`
4. The site default contact email

### 9.2 Sender

The display name is always `Portfolio Analytics`.

The from-address is chosen from:

1. `REPORT_EMAIL_FROM`
2. `GMAIL_USER`
3. `RESEND_FROM_EMAIL`
4. `NEXT_PUBLIC_EMAIL`
5. The site default contact email

### 9.3 Gmail first

If `GMAIL_APP_PASSWORD` is set, Gmail is used even when a Resend key also exists.

Nodemailer connects with `service: "gmail"`. The SMTP user is:

1. `GMAIL_USER`
2. otherwise `REPORT_EMAIL_FROM`
3. otherwise the site default contact email

Spaces are stripped from the app password before login. The message includes both text and HTML.

Gmail sends as the authenticated mailbox. The visible from header is `"Portfolio Analytics" <that mailbox>`.

### 9.4 Resend fallback

If Gmail is not configured and `RESEND_API_KEY` is set, the report is sent through Resend.

The from address is taken from the configured sender. If that value contains `<email>`, the address inside the brackets is used. If no usable address exists, Resend's `onboarding@resend.dev` is used. A custom from address requires a verified Resend domain.

If Resend returns an error, the job fails with `EMAIL_SEND_FAILED`.

### 9.5 What the API returns after a successful send

```json
{
  "ok": true,
  "reportDate": "2026-12-11",
  "emailed": true,
  "provider": "gmail",
  "to": "<REPORT_EMAIL_TO>",
  "summary": {},
  "visitorCount": 3
}
```

The JSON response includes summary counts. It does not include the visitor table.

## 10. Duplicate-send protection

After a successful send, the server tries to write the report date into BigQuery table `portfolio_daily_report_log`, or the table named by `BIGQUERY_REPORT_LOG_TABLE`. The dataset is `BIGQUERY_REPORT_LOG_DATASET` when set, otherwise the Analytics dataset.

The table shape is:

| Column | Type |
| --- | --- |
| `report_date` | STRING |
| `sent_at` | TIMESTAMP |

The next unforced run for the same date skips sending when that row exists.

This protection is best-effort:

- If the table does not exist, the check treats the report as not yet sent.
- If the service account cannot create tables, the insert fails and is logged. The email has already been sent, and a later unforced run can send the same date again.
- `force=1` always sends, even when a log row exists.

## 11. Failure responses

| Code | HTTP status | Meaning |
| --- | --- | --- |
| `UNAUTHORIZED` | 401 | Missing or wrong `CRON_SECRET` |
| `ALREADY_SENT` | 200 | This date was already emailed and `force=1` was not used |
| `BIGQUERY_NOT_CONFIGURED` | 503 | Project, dataset, or credentials are missing |
| `EMAIL_NOT_CONFIGURED` | 503 | Report was requested, but no Gmail app password or Resend key is available |
| `BIGQUERY_QUERY_FAILED` | 500 | Query failed because of dataset, permission, location, or missing export tables |
| `UNKNOWN` | 500 | Any other failure, including email send errors |

Server logs use the prefix `[analytics-report]`.

## 12. Environment variables

Public Firebase values are visible in the browser. Report credentials must stay server-only and must never use a `NEXT_PUBLIC_` prefix.

| Variable | Role |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project, also a project-id fallback |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | GA4 measurement id |
| `CRON_SECRET` | Protects the report route |
| `REPORT_EMAIL_TO` | Inbox that receives the daily report |
| `REPORT_EMAIL_FROM` | Preferred from address |
| `GOOGLE_CLOUD_PROJECT_ID` | BigQuery project |
| `BIGQUERY_DATASET` | Analytics export dataset |
| `BIGQUERY_TABLE` | Table prefix, default `events` |
| `BIGQUERY_LOCATION` | Dataset location, `asia-south1` for this project |
| `BIGQUERY_REPORT_LOG_DATASET` | Optional dataset for the sent log |
| `BIGQUERY_REPORT_LOG_TABLE` | Sent-log table name |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Service-account credentials as one JSON line |
| `GOOGLE_APPLICATION_CREDENTIALS` | Optional local key-file path |
| `GMAIL_USER` | Gmail SMTP account |
| `GMAIL_APP_PASSWORD` | Gmail app password |
| `RESEND_API_KEY` | Used only when Gmail is not configured |
| `RESEND_FROM_EMAIL` | Resend sender |
| `CONTACT_RECEIVER_EMAIL` | Recipient fallback |
| `NEXT_PUBLIC_EMAIL` | Recipient and sender fallback |

These same variables must exist on the Vercel project for the scheduled production email. Changing them requires a new deployment for the running server to see them. `.env.local` is only for local runs and must not be committed.

## 13. Timing and data limits

- The scheduled job reports **today's IST date** at 10:00 PM IST. Visits after the job runs belong to that same calendar day but are not in that night's email unless the report is sent again later.
- A visit appears in the email only after Analytics has exported it to BigQuery.
- IP, custom device name, custom device model, and visitor name appear only for events recorded after those trackers were deployed, and only after that export.
- Device name and model can still be filled from the GA4 device record for older visits.
- A visitor name cannot be recovered for someone who never typed a name on the contact form.
- Clearing site storage creates a new anonymous id and drops the saved name for that browser.
- Ad blockers or browsers without Analytics support produce no events, so those visits are absent from the email.
- The report does not include city, country, or a real identity beyond a name the visitor typed.

## 14. Files involved

| File | Responsibility |
| --- | --- |
| `src/app/layout.tsx` | Mounts analytics on every page |
| `src/components/analytics/AnalyticsProvider.tsx` | Client wrapper |
| `src/components/analytics/FirebaseAnalytics.tsx` | Page, project, click, and context tracking |
| `src/lib/firebase.ts` | Firebase app and Analytics initialization |
| `src/lib/analytics.ts` | Event helpers, device detection, name and context events |
| `src/lib/analyticsCta.ts` | CTA classification |
| `src/components/works/WorksGallery.tsx` | Project view when a works detail opens |
| `src/components/contact/ContactInquiry.tsx` | Name capture and enquiry events |
| `src/app/api/analytics/context/route.ts` | Returns the visitor IP |
| `vercel.json` | Daily 10:00 PM IST schedule |
| `src/app/api/cron/daily-analytics-report/route.ts` | Auth, date, force flag, JSON result |
| `src/lib/analyticsReport/runDailyReport.ts` | Orchestrates build, send, and sent-log |
| `src/lib/analyticsReport/dates.ts` | IST dates, labels, and table suffixes |
| `src/lib/analyticsReport/bigquery.ts` | Query, aggregation, duplicate check |
| `src/lib/analyticsReport/types.ts` | Report data shapes |
| `src/lib/analyticsReport/emailHtml.ts` | HTML and text bodies |
| `src/lib/analyticsReport/sendReportEmail.ts` | Gmail or Resend delivery |
| `src/lib/analyticsReport/index.ts` | Public report exports |

## 15. Separate mail: contact enquiry

A submitted enquiry is not an analytics report. It is delivered immediately by `POST /api/contact`.

That path:

- Rejects requests from another origin
- Limits one network to 5 submissions per hour
- Validates the form on the server
- Emails the enquiry through Gmail when `GMAIL_APP_PASSWORD` is set, otherwise through Resend
- Uses the visitor's form name as the email from-name
- Can also send the same enquiry text to WhatsApp through TextMeBot, and optionally to Telegram

Analytics only records that an enquiry succeeded or failed, and stores the typed name for later daily reports. The enquiry email itself goes to the contact inbox as soon as the form is sent.

## 16. Manual check

1. Confirm the Analytics export tables exist in BigQuery.
2. Start the site and open a few pages so events are recorded.
3. Wait until those events are exported. Same-day rows require streaming export or a later daily export.
4. Call the cron route with the secret, a `date`, and `force=1` if that date was already sent.
5. Confirm the inbox received `Daily Portfolio Analytics Report – <date>`.
6. Check that device columns are filled, that IP is present only for visits that logged `visitor_context`, and that Visitor Name is `Anonymous` unless a contact-form name was recorded.
