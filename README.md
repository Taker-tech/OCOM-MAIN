# One Crew, One Mission website

This is a fast, static website with a secure serverless help-request form. The site content is based on the supplied presentation: end-to-end support from education through internships and employment.

## Where help requests go

Every completed form is emailed to the address in `HELP_REQUEST_TO`. The reply button in that email opens a response to the person who submitted the request. Requests are not stored by this website; your email inbox is the review location.

## Set up email delivery (Netlify + Resend)

1. Create a free account at [Resend](https://resend.com), add and verify a sending domain, and create an API key.
2. Copy `.env.example` to `.env` and fill in the values. Do not publish the `.env` file or API key.
3. Deploy this folder to Netlify. In Netlify, go to **Site configuration → Environment variables** and add the same three values from `.env`.
4. In Netlify, go to **Site overview → Deploys** to publish the site. Submit a test request and confirm it appears in `HELP_REQUEST_TO`.

For a quick local preview, install dependencies with `npm install` and start it with `npm run dev`.

## Before publishing

Replace the general founder signature with the founder’s name if desired, review the form’s wording and privacy message for your local requirements, and add a direct contact email or phone number in the footer.
