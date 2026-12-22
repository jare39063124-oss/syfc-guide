const tax = require('../../data/tax.js');
const taxCommercial = require('../../data/taxCommercial.js');
Page({
  data: { mode: 'res', items: [], payWays: [], disclaimer: '', updatedAt: '' },
  onLoad() {
    this.load('res');
  },
  switchMode(e) {
    this.load(e.currentTarget.dataset.mode);
  },
  load(mode) {
    const d = mode === 'com' ? taxCommercial : tax;
    this.setData({
      mode: mode,
      items: d.items,
      payWays: d.payWays,
      disclaimer: d.disclaimer,
      updatedAt: d.updatedAt
    });
  }
});
