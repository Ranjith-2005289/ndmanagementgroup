# Deploying the ND MANAGEMENT website

This guide covers Vercel hosting, the custom domain, sending enquiry email through Resend, and the checks to run before go-live.

Throughout, `your-domain.com` stands for the purchased domain.

**Decisions made in this guide**

| Decision | Choice | Reason |
| --- | --- | --- |
| Canonical domain | `https://www.your-domain.com` | Vercel recommends `www`. The root domain redirects to it permanently. |
| Sending domain in Resend | the subdomain `mail.your-domain.com` | Resend recommends sending from a subdomain. Its SPF and bounce records then sit under `mail.`, so they cannot clash with any email setup on the root domain. |
| Sender address | `enquiries@mail.your-domain.com` | No mailbox is needed. Replies go to the client through Reply-To. |
| Recipient | `info@ndmanagementgroup.com` | |

To make the bare domain canonical instead, swap the roles in step 3 and set `NEXT_PUBLIC_SITE_URL` to match.

---

## 1. Before you start

- [ ] The code is in a **private** GitHub repository.
  - `.gitignore` already excludes `.env*` except `.env.example`, and it also excludes `.vercel`, `.next` and `node_modules`.
  - Run `git status` before the first push and confirm that no `.env.local` file appears.
- [ ] You can log in to the domain registrar's DNS settings.
- [ ] You have a Resend account at <https://resend.com>.

## 2. Create the Vercel project

1. Go to **vercel.com → Add New → Project** and import the GitHub repository. Vercel detects Next.js; keep the default build settings (`next build`, Node 20 or later).
2. Before the first deploy, open **Environment Variables** and add the following, scoped to **Production** (and to Preview too if you want previews to send email):

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://www.your-domain.com` |
   | `RESEND_API_KEY` | the key from Resend, step 5 |
   | `EMAIL_FROM` | `ND MANAGEMENT Website <enquiries@mail.your-domain.com>` |
   | `CONTACT_EMAIL` | `info@ndmanagementgroup.com` |

   Mark `RESEND_API_KEY` as **Sensitive**. Never give it a `NEXT_PUBLIC_` prefix.
3. Click **Deploy**. The site is now live on a `*.vercel.app` address.

`NEXT_PUBLIC_SITE_URL` is read **at build time**. After you add or change it, open **Deployments → ⋯ → Redeploy**. The other three variables are read when each request is handled, but Vercel still applies new values only to new deployments, so redeploy after changing those too.

## 3. Connect the domain (Vercel)

1. Go to **Project → Settings → Domains → Add** and enter `www.your-domain.com`. Set it as the main domain, with no redirect.
2. Add `your-domain.com` and choose **Redirect to `www.your-domain.com`** with **308 Permanent Redirect**.
3. For each domain, Vercel now shows the DNS record it needs. **The values are generated for your project.** Vercel's documentation says not to copy them from another project, so take them from this screen:

   | Type | Name / Host | Value | TTL |
   | --- | --- | --- | --- |
   | `A` | `@` (root) | the IP address Vercel shows for `your-domain.com` | Auto or 3600 |
   | `CNAME` | `www` | the target Vercel shows for `www`, for example `xxxxxxxx.vercel-dns-0xx.com` | Auto or 3600 |

4. Add these records at your registrar.
   - **Change only these two records.** Do not change MX or TXT records, or any other records.
   - If an `A` or `AAAA` record already exists for `@`, it points at the registrar's parking page. Replace it, or delete it if it is an `AAAA`.
   - If a `CNAME` already exists for `www`, replace it with Vercel's.
   - If the DNS is on Cloudflare, set both records to **DNS only** (grey cloud). The proxy stops Vercel from verifying the domain and issuing the certificate.
   - If the domain has `CAA` records, add `0 issue "letsencrypt.org"`. Otherwise Vercel cannot issue the HTTPS certificate.
5. Wait until both domains show **Valid Configuration**. This usually takes minutes but can take up to 48 hours.
   - Vercel issues the HTTPS certificate automatically. You don't need to do anything.
   - HTTP requests redirect to HTTPS automatically.

## 4. Email: how it works

1. When a visitor submits the form, the browser sends the form fields to `/api/contact` on your own site.
2. The server validates the fields, checks for spam and emails the enquiry to `CONTACT_EMAIL` through Resend.
3. The form shows "submitted successfully" **only** after Resend accepts the email and returns a message id. If Resend fails, the form shows an error with the phone number and email address instead.

Your existing email setup is not affected.
- Enquiries go to `info@ndmanagementgroup.com`, so that mailbox must exist. Set up email hosting for the domain (Google Workspace, Zoho Mail or the registrar's mail) before launch. Its MX records are separate from Resend's and are not affected by them.
- If the domain already has email set up (Google Workspace, Zoho, the registrar's mail), it keeps working, because Resend's records sit under the `mail.` subdomain.

## 5. Verify the sending domain (Resend)

1. **Check the existing records first.**
   - Run the commands below, or use your registrar's DNS page, and note what is there. Do not delete or edit any of these records.
   - If a `v=spf1 …` TXT record already exists on the root domain, it stays as it is.
   - If a `_dmarc` record already exists, keep it and skip step 5.

   ```sh
   dig +short TXT your-domain.com          # existing SPF / site verification
   dig +short MX your-domain.com           # existing mail provider
   dig +short TXT _dmarc.your-domain.com   # existing DMARC policy
   dig +short TXT mail.your-domain.com
   ```

2. In Resend, go to **Domains → Add Domain**, enter `mail.your-domain.com` and pick the region nearest India (for example Tokyo, `ap-northeast-1`).
3. Resend lists the records to add.
   - Copy each name and value **exactly** as shown. Resend's documentation says they must match what it generated.
   - They are typically these three:

   | Purpose | Type | Name / Host (as shown by Resend) | Value |
   | --- | --- | --- | --- |
   | **DKIM** (signs the email) | `TXT` | `resend._domainkey.mail` | long `p=MIG…` public key |
   | **SPF** (allows Resend to send) | `TXT` | `send.mail` | `v=spf1 include:amazonses.com ~all` |
   | **SPF / bounces** (return path) | `MX` | `send.mail` | `feedback-smtp.<region>.amazonses.com`, priority `10` |

   Most registrars add the domain to the name automatically, so enter only the part before `your-domain.com`.
   - These SPF records are on `send.mail.your-domain.com`, so they **do not touch** the root domain's SPF.
   - Do not merge them into an existing SPF record, and do not create a second SPF record on the root.

4. Click **Verify DNS Records** and wait for **Verified**. Resend says this is often within 15 minutes, and can take up to 72 hours.
5. **DMARC**: add this only if the step 1 check found no `_dmarc` record.

   | Type | Name / Host | Value |
   | --- | --- | --- |
   | `TXT` | `_dmarc` | `v=DMARC1; p=none; rua=mailto:info@ndmanagementgroup.com` |

   - `p=none` only reports and blocks nothing. That is the safe starting point Resend recommends.
   - After a few weeks of passing reports you can tighten it to `p=quarantine`.
   - You can leave out `rua=` if you don't want the daily XML reports in the inbox.

6. Go to **API Keys → Create API Key** and choose **Sending access**, restricted to `mail.your-domain.com`.
   - Paste the key into Vercel as `RESEND_API_KEY`, then **redeploy**.
   - The key is shown only once. Do not send it by email or chat, and do not commit it.

## 6. Go-live checks

Run these on `https://www.your-domain.com` once both dashboards show verified.

| # | Check | Expected |
| --- | --- | --- |
| 1 | Open `http://your-domain.com` | Lands on `https://www.your-domain.com`, padlock shown |
| 2 | Open `https://your-domain.com/contact` | 308 redirect to `https://www.your-domain.com/contact` |
| 3 | View source on the home page | `<link rel="canonical" href="https://www.your-domain.com">` and no `localhost` |
| 4 | `/sitemap.xml` and `/robots.txt` | URLs use `https://www.your-domain.com` |
| 5 | Submit the empty form | Inline errors; focus moves to Full name; nothing is sent |
| 6 | Enter an invalid email (`abc@`) | "Please enter a valid email address" |
| 7 | Submit a real enquiry with your own email address as the client | Spinner, then the success message; the form resets |
| 8 | Check the `info@ndmanagementgroup.com` inbox | Email titled "New Website Enquiry — ND MANAGEMENT" with all fields and the IST submission time. Also check the Spam folder for the first message. |
| 9 | Click **Reply** on that email | The "To" field is the client's email address, not the sender address |
| 10 | Resend dashboard → **Emails** | The message shows as *Delivered* |
| 11 | Submit 6 times within 10 minutes | The 6th is refused with "Too many enquiries…" |
| 12 | Open the site on a phone | Layout, menu and form work |

If test 8 fails: open **Vercel → Project → Logs** and filter for `[contact]`. The logged Resend error says whether the cause is the key, the domain verification or the sender address.

## 7. After launch

- In Google Search Console, add the domain property and submit `https://www.your-domain.com/sitemap.xml`.
- If spam gets through, consider these upgrades:
  - The rate limit is held in memory, per serverless instance. Back it with a shared store such as Upstash Redis.
  - Add a CAPTCHA such as Cloudflare Turnstile.
- Rotate `RESEND_API_KEY` if it is ever exposed. Create a new key, update it in Vercel, redeploy, then delete the old key.
