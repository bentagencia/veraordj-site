/**
 * RdJ · Recebe os formulários do veraordj.com e grava na planilha
 * "Formulário Site RDJ Oficial 2027".
 * Cole este arquivo em Extensões > Apps Script dentro da própria planilha.
 */
const COLUNAS = [
  'Data', 'Origem', 'Assunto', 'Nome', 'E-mail', 'WhatsApp', 'Instagram',
  'Empresa', 'Segmento / Data e público', 'Evento RdJ', 'Tamanho do grupo', 'Mensagem', 'Página'
];
const CAMPOS = [
  null, 'origem', 'assunto', 'nome', 'email', 'whatsapp', 'instagram',
  'empresa', 'detalhe', 'evento_rdj', 'grupo', 'mensagem', 'pagina'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUNAS);
      sheet.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    const p = e.parameter || {};
    const linha = CAMPOS.map(function (c) {
      if (c === null) return new Date();
      return String(p[c] || '').slice(0, 2000);
    });
    sheet.appendRow(linha);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
