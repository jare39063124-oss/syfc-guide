Page({
  data: { list: [], openIndex: -1 },
  onLoad() {
    const d = require('../../data/faq.js');
    this.setData({ list: d.list });
  },
  toggle(e) {
    const i = e.currentTarget.dataset.i;
    this.setData({ openIndex: this.data.openIndex === i ? -1 : i });
  }
});
