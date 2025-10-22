export const EMAIL_VERIFY_TEMPLATE = `
<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <title>{{appName}} Verification Code</title>
  <!--[if mso]>
  <xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    /* Reset */
    html, body { margin:0 !important; padding:0 !important; height:100% !important; width:100% !important; }
    * { -ms-text-size-adjust:100%; -webkit-text-size-adjust:100%; }
    table, td { mso-table-lspace:0 !important; mso-table-rspace:0 !important; }
    table { border-collapse:collapse !important; }
    img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
    a { text-decoration:none; }
    /* Dark mode support */
    @media (prefers-color-scheme: dark) {
      .bg { background:#0f1115 !important; }
      .card { background:#151823 !important; }
      .text { color:#e6e8ee !important; }
      .muted { color:#a3acc3 !important; }
      .code { background:#0b0d12 !important; color:#ffffff !important; border-color:#2a3348 !important; }
      .btn { background:#4f7cff !important; color:#ffffff !important; }
    }
    /* Mobile */
    @media screen and (max-width: 600px) {
      .container { width:100% !important; }
      .px { padding-left:20px !important; padding-right:20px !important; }
      .code { font-size:28px !important; letter-spacing:6px !important; }
    }
  </style>
</head>
<body class="bg" style="background:#f5f7fb; margin:0; padding:0;">
  <!-- Preheader (hidden in most clients) -->
  <div style="display:none; opacity:0; visibility:hidden; overflow:hidden; max-height:0; line-height:0; mso-hide:all;">
    Your {{appName}} verification code is {{otpCode}} (expires in {{EXPIRY_MIN}} minutes).
  </div>

  <center role="article" aria-roledescription="email" lang="en" style="width:100%; background:#f5f7fb;">
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" class="container" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:100%;">
            <!-- Header -->
            <tr>
              <td align="center" style="padding:12px;">
                <!-- Optional logo -->
                <!-- <img src="https://your-cdn/logo.png" width="120" alt="{{appName}} logo"> -->
                <div class="text" style="font:700 20px/1.2 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#1a1f36;">
                  {{appName}}
                </div>
              </td>
            </tr>

            <!-- Card -->
            <tr>
              <td class="card px" style="background:#ffffff; border-radius:12px; padding:32px; box-shadow:0 6px 24px rgba(16,24,40,.06);">
                <table role="presentation" width="100%">
                  <tr>
                    <td class="text" style="font:600 22px/1.3 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#1a1f36;">
                      Verify your email
                    </td>
                  </tr>
                  <tr>
                    <td class="muted" style="padding-top:8px; font:400 15px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#4d5b7c;">
                      Use the code below to finish signing in to <strong>{{appName}}</strong> for this email {{email}}.
                    </td>
                  </tr>

                  <!-- Code block -->
                  <tr>
                    <td align="center" style="padding:24px 0 8px;">
                      <div class="code" style="
                        display:inline-block; padding:16px 24px;
                        border:1px solid #e5e9f5; border-radius:8px;
                        font:700 32px/1.1 'SFMono-Regular',Consolas,Menlo,Monaco,monospace;
                        letter-spacing:10px; color:#111827; background:#90EE90;">
                        {{otpCode}}
                      </div>
                    </td>
                  </tr>

                  <!-- Help text -->
                  <tr>
                    <td class="muted" style="font:400 13px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#6b7a99;">
                      Didn’t request this? You can safely ignore this email. If you have questions, visit
                      <a href="{{SUPPORT_URL}}" style="color:#3b82f6;">Support</a>.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
        </td>
      </tr>
    </table>
  </center>
</body>
</html>
`

export const PASSWORD_RESET_TEMPLATE = `
<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <title>{{appName}} Verification Code</title>
  <!--[if mso]>
  <xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml>
  <![endif]-->
  <style>
    /* Reset */
    html, body { margin:0 !important; padding:0 !important; height:100% !important; width:100% !important; }
    * { -ms-text-size-adjust:100%; -webkit-text-size-adjust:100%; }
    table, td { mso-table-lspace:0 !important; mso-table-rspace:0 !important; }
    table { border-collapse:collapse !important; }
    img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
    a { text-decoration:none; }
    /* Dark mode support */
    @media (prefers-color-scheme: dark) {
      .bg { background:#0f1115 !important; }
      .card { background:#151823 !important; }
      .text { color:#e6e8ee !important; }
      .muted { color:#a3acc3 !important; }
      .code { background:#0b0d12 !important; color:#ffffff !important; border-color:#2a3348 !important; }
      .btn { background:#4f7cff !important; color:#ffffff !important; }
    }
    /* Mobile */
    @media screen and (max-width: 600px) {
      .container { width:100% !important; }
      .px { padding-left:20px !important; padding-right:20px !important; }
      .code { font-size:28px !important; letter-spacing:6px !important; }
    }
  </style>
</head>
<body class="bg" style="background:#f5f7fb; margin:0; padding:0;">
  <!-- Preheader (hidden in most clients) -->
  <div style="display:none; opacity:0; visibility:hidden; overflow:hidden; max-height:0; line-height:0; mso-hide:all;">
    Your {{appName}} verification code is {{otpCode}} (expires in {{EXPIRY_MIN}} minutes).
  </div>

  <center role="article" aria-roledescription="email" lang="en" style="width:100%; background:#f5f7fb;">
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" class="container" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:100%;">
            <!-- Header -->
            <tr>
              <td align="center" style="padding:12px;">
                <!-- Optional logo -->
                <!-- <img src="https://your-cdn/logo.png" width="120" alt="{{appName}} logo"> -->
                <div class="text" style="font:700 20px/1.2 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#1a1f36;">
                  {{appName}}
                </div>
              </td>
            </tr>

            <!-- Card -->
            <tr>
              <td class="card px" style="background:#ffffff; border-radius:12px; padding:32px; box-shadow:0 6px 24px rgba(16,24,40,.06);">
                <table role="presentation" width="100%">
                  <tr>
                    <td class="text" style="font:600 22px/1.3 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#1a1f36;">
                      Verify your email
                    </td>
                  </tr>
                  <tr>
                    <td class="muted" style="padding-top:8px; font:400 15px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#4d5b7c;">
                      Use the code below to finish signing in to <strong>{{appName}}</strong> for this email {{email}}.
                    </td>
                  </tr>

                  <!-- Code block -->
                  <tr>
                    <td align="center" style="padding:24px 0 8px;">
                      <div class="code" style="
                        display:inline-block; padding:16px 24px;
                        border:1px solid #e5e9f5; border-radius:8px;
                        font:700 32px/1.1 'SFMono-Regular',Consolas,Menlo,Monaco,monospace;
                        letter-spacing:10px; color:#111827; background:#90EE90;">
                        {{otpCode}}
                      </div>
                    </td>
                  </tr>

                  <!-- Help text -->
                  <tr>
                    <td class="muted" style="font:400 13px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#6b7a99;">
                      Didn’t request this? You can safely ignore this email. If you have questions, visit
                      <a href="{{SUPPORT_URL}}" style="color:#3b82f6;">Support</a>.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td align="center" class="muted" style="padding:18px 8px 0; font:400 12px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif; color:#7b879a;">
                © {{YEAR}} {{appName}} — You’re receiving this because a verification was requested for {{RECIPIENT_EMAIL}}.
                <br>
                {{COMPANY_ADDRESS}}
              </td>
            </tr>
            <tr><td style="height:24px;"></td></tr>
          </table>
        </td>
      </tr>
    </table>
  </center>
</body>
</html>
`