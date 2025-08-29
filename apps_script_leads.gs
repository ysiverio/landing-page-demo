// === Google Apps Script: Captura de leads para Google Sheets ===
// 1) Crear un Spreadsheet en Drive, copiar su ID aquí:
const SHEET_ID = 'REEMPLAZAR_SHEET_ID';
const TIMEZONE = 'America/Montevideo';

function _sheet(){
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sh = ss.getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(['timestamp','nombre','email','telefono','plan','ip']);
  }
  return sh;
}

function doPost(e){
  try{
    const body = JSON.parse(e.postData.contents || '{}');
    const sh = _sheet();
    const now = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd'T'HH:mm:ssXXX");
    const ip = e?.parameter?.ip || ''; // opcional
    sh.appendRow([now, body.nombre || '', body.email || '', body.telefono || '', body.plan || '', ip]);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  }catch(err){
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}

// CORS opcional (si querés permitir desde dominios específicos)
function doOptions(e){
  return ContentService.createTextOutput('').setMimeType(ContentService.MimeType.TEXT);
}
