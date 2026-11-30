/**
 * job-fetcher-vm07: copy a Jobs row to the Applied tab when you set its
 * Decision (column L) to "Applied" yourself.
 *
 * Install: open the Job Search Tracker sheet -> Extensions -> Apps Script ->
 * paste this file -> Save. No trigger setup needed (onEdit runs automatically
 * when you edit the sheet).
 */
function onEdit(e) {
  var sh = e.range.getSheet();
  if (sh.getName() !== 'Jobs' || e.range.getColumn() !== 12 || e.range.getRow() < 2) return;
  if (String(e.value || '').trim().toLowerCase() !== 'applied') return;

  var row = e.range.getRow();
  var j = sh.getRange(row, 1, 1, 15).getValues()[0]; // Jobs A..O
  var company = j[1], role = j[2], url = j[6];

  var applied = e.source.getSheetByName('Applied');
  var last = applied.getLastRow();
  if (last > 1) {
    var existing = applied.getRange(2, 2, last - 1, 6).getValues(); // B..G
    for (var i = 0; i < existing.length; i++) {
      var sameJob = existing[i][0] === company && existing[i][1] === role;
      var sameUrl = url && existing[i][5] === url;
      if (sameJob || sameUrl) { e.source.toast('Already in Applied tab', 'job-fetcher-vm07'); return; }
    }
  }

  var tz = e.source.getSpreadsheetTimeZone();
  var now = Utilities.formatDate(new Date(), tz, 'MM/dd/yyyy h:mm a');
  // Applied A..W
  applied.appendRow([
    now,            // A Applied at
    company,        // B Company
    role,           // C Role
    j[3],           // D Req / Job ID
    j[4],           // E Posted date
    j[5],           // F Found on
    url,            // G Apply URL
    j[7],           // H Location
    '',             // I Work mode
    j[8],           // J Salary (posted)
    j[9],           // K Sponsorship evidence
    j[10],          // L Fit score
    '',             // M ATS match
    '',             // N ATS keywords added
    j[12],          // O Gaps / reason
    j[13],          // P Resume file
    '',             // Q Resume Drive link
    '',             // R Local resume path
    '',             // S Job description
    j[14],          // T All form answers given (draft from Jobs O)
    'Applied manually', // U Confirmation
    'Applied',      // V Status
    'Applied by you (copied from Jobs row ' + row + ')' // W Notes
  ]);
  e.source.toast(company + ' - ' + role + ' added to Applied', 'job-fetcher-vm07');
}
