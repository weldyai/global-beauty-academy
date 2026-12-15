const SHEET_ID = "1YxD-Zs3NXzX07m07MYOjk9wHubsgkjfXEsFa3aHsn_s";
const FIELDS = [
  "received_at", "status", "source", "lang", "first_name", "phone", "email", "city", "slot", "goal", "event_id",
  "groupe", "pipeline", "acompte_dh", "date_acompte", "date_seance_1", "notes", "meta_acompte",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const expected_key = PropertiesService.getScriptProperties().getProperty("KEY");
    if (expected_key && (e.parameter.key || "") !== expected_key) return json_({ ok: false, error: "forbidden" });

    const lead = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    const headers = ensure_headers_(sheet);

    const event_col = headers.indexOf("event_id") + 1;
    const last_row = sheet.getLastRow();
    if (last_row > 1 && lead.event_id) {
      const ids = sheet.getRange(2, event_col, last_row - 1, 1).getValues().flat();
      if (ids.includes(lead.event_id)) return json_({ ok: true, duplicate: true });
    }

    const values = Object.assign({}, lead, {
      phone: "'" + String(lead.phone || ""),
      pipeline: lead.status === "qualifiee" ? "nouvelle" : "hors_zone",
    });
    sheet.appendRow(headers.map((name) => (values[name] === undefined ? "" : values[name])));
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function ensure_headers_(sheet) {
  const width = Math.max(sheet.getLastColumn(), 1);
  const current = sheet.getLastRow() === 0 ? [] : sheet.getRange(1, 1, 1, width).getValues()[0].filter(String);
  const missing = FIELDS.filter((name) => !current.includes(name));
  const headers = current.concat(missing);
  if (missing.length > 0 || sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  return headers;
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

const DEPOSIT_URL = "https://www.globalbeautyacademy.ma/api/lead/deposit";

function on_edit_deposit(e) {
  const sheet = e.range.getSheet();
  if (sheet.getIndex() !== 1) return;
  const headers = ensure_headers_(sheet);
  const amount_col = headers.indexOf("acompte_dh") + 1;
  if (e.range.getColumn() > amount_col || e.range.getLastColumn() < amount_col) return;

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const first_row = Math.max(e.range.getRow(), 2);
    for (let row = first_row; row <= e.range.getLastRow(); row++) send_deposit_(sheet, headers, row);
  } finally {
    lock.releaseLock();
  }
}

function send_deposit_(sheet, headers, row) {
  const read = (name) => sheet.getRange(row, headers.indexOf(name) + 1).getValue();
  const amount = Number(read("acompte_dh"));
  const sent_cell = sheet.getRange(row, headers.indexOf("meta_acompte") + 1);
  if (!(amount > 0) || String(sent_cell.getValue()).indexOf("envoye") === 0) return;

  const secret = PropertiesService.getScriptProperties().getProperty("DEPOSIT_SECRET");
  if (!secret) return sent_cell.setValue("erreur: DEPOSIT_SECRET absent");

  const response = UrlFetchApp.fetch(DEPOSIT_URL, {
    method: "post",
    contentType: "application/json",
    headers: { "x-deposit-secret": secret },
    muteHttpExceptions: true,
    payload: JSON.stringify({
      event_id: String(read("event_id")),
      phone: String(read("phone")).replace(/\D/g, ""),
      first_name: String(read("first_name")),
      email: String(read("email")),
      amount_dh: amount,
    }),
  });
  const code = response.getResponseCode();
  sent_cell.setValue(code === 200 ? "envoye " + new Date().toISOString() : "erreur " + code);
}

function install_deposit_trigger() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === "on_edit_deposit")
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("on_edit_deposit").forSpreadsheet(SHEET_ID).onEdit().create();
}
