// Script Properties cần có: SHEET_ID, SECRET
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const props = PropertiesService.getScriptProperties();
    const data = JSON.parse(e.postData.contents), o = data.order;
    if (!props.getProperty('SECRET') || data.secret !== props.getProperty('SECRET')) return json({ ok: false, error: 'unauthorized' });
    if (!o || !o.orderId || !o.name || !o.phone || !o.address || !(o.quantity > 0) || o.total !== o.subtotal + o.shippingFee)
      return json({ ok: false, error: 'invalid' });
    lock.waitLock(10000);
    const ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
    const sh = ss.getSheetByName('Orders') || ss.insertSheet('Orders');
    if (!sh.getLastRow()) sh.appendRow(['OrderID','CreatedAt','CustomerName','Phone','Address','ProductDetails','Quantity','Subtotal','ShippingFee','TotalAmount','Note','OrderStatus','SourceURL']);
    if (sh.getRange('A:A').createTextFinder(o.orderId).matchEntireCell(true).findNext()) return json({ ok: true, duplicate: true });
    const t = v => "'" + String(v || ''); // giữ số 0 đầu, chặn công thức
    sh.appendRow([o.orderId, new Date(), t(o.name), t(o.phone), t(o.address), t(o.details), o.quantity, o.subtotal, o.shippingFee, o.total, t(o.note), 'Mới', t(o.sourceUrl)]);
    SpreadsheetApp.flush();
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally { lock.releaseLock(); }
}
const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
