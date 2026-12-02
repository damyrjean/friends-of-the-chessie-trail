/**
 * Friends of the Chessie Trail – Member sign-up saver
 * Paste this into Extensions > Apps Script in the member Google Sheet.
 * Then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Copy the web app URL into MEMBER_SHEET_URL in config.js.
 */
const COLUMNS = [
  'submitted', 'firstName', 'lastName', 'email', 'phone',
  'street', 'city', 'state', 'zip', 'household',
  'level', 'dues', 'donation', 'total', 'memberType',
  'why', 'volunteer', 'newsletter', 'paypalOrderId', 'paypalPayer'
];
const NOTIFY_EMAIL = 'chessietrail@gmail.com';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Members')
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet('Members');
  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
  sheet.appendRow(COLUMNS.map(c => data[c] !== undefined ? data[c] : ''));

  MailApp.sendEmail(NOTIFY_EMAIL,
    'New FOCT member: ' + data.firstName + ' ' + data.lastName,
    data.firstName + ' ' + data.lastName + ' joined at the ' + data.level +
    ' level ($' + data.total + ').\nEmail: ' + data.email +
    '\nWhy they joined: ' + (data.why || '(not given)'));

  return ContentService.createTextOutput('ok');
}
