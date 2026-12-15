# Google Play Data safety checklist — Pixel Dash

This is a completion guide, not a substitute for checking the deployed app and privacy policy. Do not submit this form until the production API is HTTPS.

## First questions

- **Does your app collect or share required user data types?** Yes.
- **Is all user data encrypted in transit?** Only answer **Yes** after the production API used by the app is HTTPS. The current fallback client URL is HTTP and must be replaced before publication.
- **Can users request deletion of their data?** Yes, after the deployed app and public deletion instructions are live. The app provides a Delete Account action that deletes the signed-in server profile and its cloud progress.

## Data types

| Data type | Collected | Shared | Required | Purpose |
| --- | --- | --- | --- | --- |
| Name | Yes, when optional Google Sign-In is used | No | Optional | App functionality; Account management |
| Email address | Yes, when optional Google Sign-In is used | No | Optional | App functionality; Account management |
| User IDs | Yes, Google account subject ID is stored for optional sign-in | No | Optional | App functionality; Account management |
| Approximate location | AdMob may derive it from IP address | Yes, with Google AdMob | Optional | Advertising or marketing; Analytics; Fraud prevention, security, and compliance |
| User product interactions | Google AdMob SDK | Yes, with Google AdMob | Optional | Advertising or marketing; Analytics; Fraud prevention, security, and compliance |
| Crash logs / Diagnostics | Google AdMob SDK | Yes, with Google AdMob | Optional | Analytics; Fraud prevention, security, and compliance |
| Device or other IDs | Google Advertising ID and App Set ID through Google AdMob SDK | Yes, with Google AdMob | Optional | Advertising or marketing; Analytics; Fraud prevention, security, and compliance |

## User IDs purpose page

For the **User IDs** row, select only:

- App functionality
- Account management

Do not select advertising, analytics, personalization, developer communications, or fraud prevention for the app's Google user ID unless the deployed app uses that user ID for those purposes.

## AdMob privacy messaging

Before testing, configure a privacy message in AdMob **Privacy & messaging** for EEA, UK, and Switzerland. The app's UMP integration requests consent at launch and provides a separate **Privacy Choices** entry point whenever one is required.
