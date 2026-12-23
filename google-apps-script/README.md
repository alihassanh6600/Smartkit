# SmartKit Free Gmail Delivery Setup (Google Apps Script)

SmartKit delivers Contact Us messages without a custom domain or paid email provider using this flow:

```text
SmartKit Contact Form -> Netlify Function (/.netlify/functions/contact) -> Google Apps Script Web App -> Gmail
```

No Gmail password, OAuth client secret, or Google account credentials are ever stored in SmartKit or Netlify. The Netlify Function authenticates with your Apps Script Web App using a private shared secret.

---

## 1. Open Google Apps Script

1. Sign in to the Google account you want to send emails from (for example, `ahgaming0011@gmail.com`).
2. Go to [https://script.google.com](https://script.google.com).

## 2. Create a New Project

1. Click **New project**.
2. Click **Untitled project** at the top and rename it to `SmartKit Contact Mailer`.

## 3. Paste `Code.gs`

1. In the left sidebar, click `Code.gs`.
2. Delete any default starter code inside the editor.
3. Copy the entire contents of `google-apps-script/Code.gs` from this repository and paste it into the editor.
4. Click the **Save** icon (or press `Ctrl+S` / `Cmd+S`).

## 4. Configure the Shared Secret in Script Properties

Generate a strong random secret (at least 16 characters; 32+ recommended). For example, in a terminal:

```bash
openssl rand -hex 32
```

(Or use a password manager to generate a random 32+ character string containing letters and numbers.)

Then save it inside Google Apps Script:

1. In the left sidebar of the Apps Script editor, click **Project Settings** (the gear icon).
2. Scroll down to **Script Properties**.
3. Click **Add script property**:
   - **Property:** `SHARED_SECRET`
   - **Value:** *(paste your generated random secret)*
4. *(Optional)* To send messages to a different email address than `ahgaming0011@gmail.com`, add another script property:
   - **Property:** `RECIPIENT_EMAIL`
   - **Value:** *(your destination email address)*
5. Click **Save script properties**.

> Keep this secret private. Never paste it into frontend code, GitHub commits, or any `VITE_` environment variable.

## 5. Authorize Gmail Sending

1. Return to the **Editor** tab (`< >` icon in the left sidebar).
2. In the top toolbar dropdown next to **Run**, select `authorizeMailSending`.
3. Click **Run**.
4. Google will display an **Authorization required** dialog:
   - Click **Review permissions**.
   - Choose your Google account.
   - If you see *"Google hasn't verified this app"* (expected for personal scripts you own), click **Advanced** → **Go to SmartKit Contact Mailer (unsafe)**.
   - Review the permission (*Send email as you*) and click **Allow**.
5. Check the **Execution log** at the bottom. You should see:
   - `SHARED_SECRET configured: YES`
   - `Recipient email valid: ahgaming0011@gmail.com` (or your override)
   - `Remaining daily MailApp quota: ...`

## 6. Deploy as a Web App

1. In the top right corner, click **Deploy** → **New deployment**.
2. Next to **Select type**, click the gear icon and select **Web app**.
3. Fill in the deployment settings:
   - **Description:** `SmartKit Contact Form v1`
   - **Execute as:** `Me (your-email@gmail.com)`
   - **Who has access:** `Anyone`
     > **Note:** Netlify's server calls this URL without a Google browser login, so **Anyone** is required. Personal `@gmail.com` accounts support **Anyone**. Some managed Google Workspace, school, or organization accounts restrict this option to your organization—if **Anyone** is unavailable, deploy the script from a personal Gmail account instead. Even with **Anyone** selected, unauthorized callers are rejected because `SHARED_SECRET` is required on every `POST`.
4. Click **Deploy**.

## 7. Copy the Deployed Web App URL

1. After deployment completes, copy the **Web app** URL shown on the confirmation screen.
2. It must look like:
   ```text
   https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec
   ```
   Make sure it ends in `/exec` (not `/dev`).

## 8. Configure Netlify Environment Variables

1. Open your SmartKit site in the [Netlify](https://app.netlify.com) dashboard.
2. Go to **Site configuration** → **Environment variables**.
3. Add these variables (do **not** prefix them with `VITE_`):
   - `GOOGLE_APPS_SCRIPT_URL` = *(the full `https://script.google.com/macros/s/.../exec` URL from Step 7)*
   - `GOOGLE_APPS_SCRIPT_SECRET` = *(the exact same secret you saved as `SHARED_SECRET` in Step 4)*
4. Mark `GOOGLE_APPS_SCRIPT_SECRET` as secret/sensitive if Netlify offers that option.
5. **Trigger a new deploy** (push your changes to GitHub or click **Deploys** → **Trigger deploy** in Netlify) so the serverless function picks up the new variables.

*(To change the recipient email address later, update the optional `RECIPIENT_EMAIL` property in Google Apps Script Properties instead of Netlify—this ensures requests can never redirect emails to an arbitrary address.)*

## 9. Test End-to-End After Deployment

1. Open `https://smartkitw.netlify.app/contact`.
2. Submit a real test message using a separate email address so you can verify `Reply-To`.
3. Confirm:
   - The Contact page shows the **Message sent** confirmation only after delivery completes.
   - The email arrives in `ahgaming0011@gmail.com` (check Spam/Promotions on the first test).
   - Clicking **Reply** in Gmail addresses the sender's submitted email address.

*(Note: The local `vite` dev server does not run Netlify Functions. Use Netlify after deploying, or run `netlify dev` locally if testing before deploy.)*

---

## Removing Old Resend Variables (Optional Cleanup)

If you previously added Resend environment variables in Netlify, you can safely delete `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` from **Site configuration → Environment variables**. They are no longer used.

---

## Updating `Code.gs` Later

If you ever edit `Code.gs` in the Apps Script editor, remember to update the deployment:
1. Click **Deploy** → **Manage deployments**.
2. Click the pencil (Edit) icon on your active Web App deployment.
3. Under **Version**, choose **New version**.
4. Click **Deploy**.

This keeps the same `/exec` URL so you do not need to change `GOOGLE_APPS_SCRIPT_URL` in Netlify.

---

## Limits & Troubleshooting

- **Daily Gmail quota:** Google Apps Script `MailApp` has a daily sending limit (typically 100 recipients/day on free `@gmail.com` accounts). The script checks `MailApp.getRemainingDailyQuota()` before sending.
- **Built-in abuse limits:** The Apps Script enforces `15` messages/minute, `60` messages/hour, and blocks exact duplicate messages for `5` minutes via `CacheService`. The Netlify Function also applies a best-effort per-instance limit of `5` messages per 10 minutes per IP (serverless instances are ephemeral, so Apps Script provides the shared limit).
- **`503` — "temporarily unavailable":** Verify `GOOGLE_APPS_SCRIPT_URL` starts with `https://script.google.com/macros/s/` and ends with `/exec`, and `GOOGLE_APPS_SCRIPT_SECRET` is at least 16 characters long.
- **`502` — non-JSON response in Netlify Function logs:** Usually means **Who has access** in Apps Script was not set to **Anyone**, or the URL ends in `/dev` instead of `/exec`.
- **`502` — unauthorized in logs:** Confirm `GOOGLE_APPS_SCRIPT_SECRET` in Netlify matches `SHARED_SECRET` in Apps Script Properties exactly (no extra spaces).
- **Messages marked as spam:** Mark the first test email as **Not spam** in Gmail to train your inbox filter.
