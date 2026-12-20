function showToast(title, icon) {
  wx.showToast({ title: title || '', icon: icon || 'none', duration: 1800 });
}
function phoneCall(tel) {
  if (!tel) { showToast('暂无电话'); return; }
  wx.makePhoneCall({ phoneNumber: tel });
}
// 分支条件判定：answers => {qid: value} ；showWhen {qid:[values]}
function matchWhen(when, answers) {
  if (!when) return true;
  const keys = Object.keys(when);
  for (const k of keys) {
    const vals = when[k];
    const cur = answers[k];
    const ok = Array.isArray(vals) ? vals.indexOf(cur) !== -1 : String(cur) === String(vals);
    if (!ok) return false;
  }
  return true;
}
function filterItems(items, answers) {
  return (items || []).filter(it => matchWhen(it.showWhen, answers));
}
module.exports = { showToast, phoneCall, matchWhen, filterItems };
