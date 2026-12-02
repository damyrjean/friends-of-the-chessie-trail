# Friends of the Chessie Trail – Website

Static site for GitHub Pages. No build step: edit the files and commit.

## Files
- `index.html` – Home
- `explore.html` – Trail stops (edit the `STOPS` list)
- `partners.html` – Partner and similar organizations (edit the `ORGS` list)
- `membership.html` – Join/renew with PayPal checkout
- `minutes.html` – Meeting minutes, annual reports, newsletters (edit the lists at the bottom)
- `contact.html` – Contact info + message form
- `site.js` – Menu and footer for every page (edit `NAV` to change the menu)
- `config.js` – PayPal, Google Sheet and contact form settings, plus membership prices
- `apps-script.gs` – Code that saves new members to a Google Sheet
- `docs/` – Put PDFs here (minutes, reports, newsletters)
- `images/` – Put photos here

## 1. Put the site on GitHub Pages
1. Create a repo and upload all files.
2. Settings > Pages > Source: **Deploy from a branch** > `main` / root > Save.
3. The site appears at `https://USERNAME.github.io/REPO/` in about a minute.

## 2. Keep the same domain (friendsofthechessietrail.org)
1. Settings > Pages > Custom domain: enter `www.friendsofthechessietrail.org` > Save. (This creates a `CNAME` file.)
2. At the domain registrar (check Weebly first, since the domain may be registered there), set the DNS records:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www`: `USERNAME.github.io`
3. Wait for DNS (up to 24–48 hours), then check **Enforce HTTPS**.
4. Only cancel the Weebly plan **after** the domain works on GitHub and the PDFs have been moved (step 6). If the domain is registered through Weebly, transfer it to another registrar first, or it may expire with the plan.

## 3. Member list (Google Sheet)
1. Create a Google Sheet in the club's Google account (chessietrail@gmail.com).
2. Extensions > Apps Script > paste `apps-script.gs` > Save.
3. Deploy > New deployment > Web app > Execute as **Me**, Access **Anyone** > Deploy > approve permissions.
4. Copy the web app URL into `MEMBER_SHEET_URL` in `config.js`.
Each new member is added as a row in the "Members" tab, and an email alert goes to the club.

## 4. PayPal (PayPal, Venmo, credit/debit cards)
1. Log in to developer.paypal.com with the club's PayPal Business account.
2. Apps & Credentials > **Live** > Create App > copy the **Client ID**.
3. Paste it into `PAYPAL_CLIENT_ID` in `config.js`.
4. Test with a $5 Student membership, then refund it in PayPal.
- Apple Pay: turn it on in the PayPal Business account (Apple Pay settings) and verify the domain. This needs the custom domain to be live first. Until then, Apple Pay users can pay with a card.
- Nonprofit rates: apply for PayPal's discounted 501(c)(3) rate in the account.

## 5. Contact form (already set up)
Messages go to chessietrail@gmail.com through FormSubmit (free, no account).
1. Send one test message from the live Contact page.
2. Open the "Activate Form" email FormSubmit sends to chessietrail@gmail.com and click the link.
3. After that, every message lands in that inbox.

## 6. PDFs (already moved)
All newsletters, annual reports and the trail map & guide are in `docs/`. Add new ones there and list them in `minutes.html`.

## Simple edits (no coding)
1. Log in to GitHub and open the file.
2. Click the pencil icon.
3. Change the text between the quotes or tags.
4. Click **Commit changes**. The site updates in about a minute.
