const forms = require('../../data/forms.js');

function countFilled(draft) {
  let n = 0;
  Object.keys(draft).forEach(function (k) {
    const v = draft[k];
    if (Array.isArray(v) ? v.length : (v != null && String(v).trim() !== '')) n++;
  });
  return n;
}

Page({
  data: { list: [], updatedAt: forms.updatedAt, source: forms.source },
  onShow() {
    const list = forms.list.map(function (f) {
      let draft = {};
      try { draft = wx.getStorageSync('syfc_form_' + f.id) || {}; } catch (e) { }
      return { id: f.id, name: f.name, desc: f.desc, filled: countFilled(draft) };
    });
    this.setData({ list: list });
  },
  open(e) {
    wx.navigateTo({ url: '/pages/formfill/formfill?id=' + e.currentTarget.dataset.id });
  }
});
