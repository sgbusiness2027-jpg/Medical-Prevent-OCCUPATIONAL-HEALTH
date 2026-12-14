/**
 * Медикъл Превент — запис на отзивите от сайта в Google Таблица.
 *
 * Как се ползва: виж ИНСТРУКЦИИ.md в същата папка.
 * Кодът се поставя в Google Таблицата: Разширения → Apps Script.
 */

var SHEET_NAME = 'Отзиви';
var HEADERS = [
  'Дата и час', 'Звезди', 'Оценка', 'Услуга', 'Отзив',
  'Какво да подобрим', 'Име', 'Фирма', 'Имейл', 'Съгласие за публикуване'
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents || '{}');

    // Проста защита срещу празни или подправени заявки
    var stars = Number(data.rating);
    if (!(stars >= 1 && stars <= 5) || !data.liked || String(data.liked).length < 10) {
      return reply({ ok: false, error: 'invalid' });
    }

    var sheet = getSheet();
    sheet.appendRow([
      new Date(),
      stars,
      clean(data.ratingLabel),
      clean(data.service),
      clean(data.liked),
      clean(data.improve),
      clean(data.name),
      clean(data.company),
      clean(data.email),
      clean(data.publish)
    ]);

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Отваряне на адреса в браузъра показва, че скриптът работи
function doGet() {
  return reply({ ok: true, message: 'Скриптът за отзиви работи.' });
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#E1EEF8');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('dd.mm.yyyy hh:mm');
    sheet.setColumnWidth(5, 380);
    sheet.setColumnWidth(6, 280);
  }
  return sheet;
}

// Ограничава дължината и не позволява текстът да се изпълни като формула
function clean(value) {
  var s = String(value == null ? '' : value).slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function reply(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
