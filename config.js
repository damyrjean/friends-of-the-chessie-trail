// Site settings. These are the only values that need to change when the site goes live.
// See README.md for how to get each one.
window.FOCT_CONFIG = {
  // PayPal Business > Developer Dashboard > Apps & Credentials > Live > Client ID
  PAYPAL_CLIENT_ID: 'YOUR_PAYPAL_CLIENT_ID',

  // Google Apps Script web app URL (saves each new member to the Google Sheet)
  MEMBER_SHEET_URL: 'YOUR_GOOGLE_APPS_SCRIPT_URL',

  // Contact page form. Messages are emailed to chessietrail@gmail.com through FormSubmit (free, no account).
  // The first message sends an activation email to chessietrail@gmail.com. Click the link in it once.
  CONTACT_FORM_URL: 'https://formsubmit.co/ajax/chessietrail@gmail.com',

  // Membership levels and dues. Edit prices or descriptions here.
  LEVELS: [
    { id: 'student',    name: 'Student',         price: 5,   note: 'For students of any age' },
    { id: 'individual', name: 'Individual',      price: 10,  note: 'One member' },
    { id: 'family',     name: 'Family',          price: 25,  note: 'Everyone at one address', family: true },
    { id: 'lockkeeper', name: 'Lock Keeper',     price: 50,  note: 'Household, extra support', family: true },
    { id: 'batteau',    name: 'Batteau Captain', price: 100, note: 'Household, major support', family: true },
    { id: 'locomotive', name: 'Locomotive',      price: 300, note: 'Household, top supporter', family: true }
  ]
};
