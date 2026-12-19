Page({
  data: { items: [], payWays: [], disclaimer: '', updatedAt: '' },
  onLoad() {
    const d = require('../../data/tax.js');
    this.setData({ items: d.items, payWays: d.payWays, disclaimer: d.disclaimer, updatedAt: d.updatedAt });
  }
});
