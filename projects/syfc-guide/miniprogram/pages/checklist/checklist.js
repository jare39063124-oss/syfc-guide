const app = getApp();
const util = require('../../utils/util.js');
Page({
  data: { groups: [], purpose: '' },
  onLoad(options) {
    const purpose = options.purpose || '';
    const sc = app.globalData.scenarios;
    const answers = wx.getStorageSync('guide_answers') || {};
    const s = sc.scenarios[purpose];
    const groups = [];
    (s.steps || []).forEach((step, si) => {
      const items = util.filterItems(step.items, answers).filter(it => it.type === 'material');
      if (!items.length) return;
      groups.push({ gid: 's' + si, gtitle: step.title, items: items.map((it, idx) => ({ ...it, gid: 's' + si, idx, done: false })) });
    });
    // 恢复本地勾选
    try {
      const saved = wx.getStorageSync('guide_checklist') || {};
      groups.forEach(g => g.items.forEach(it => { if (saved[g.gid + '_' + it.idx]) it.done = true; }));
    } catch (e) {}
    this.setData({ groups, purpose });
  },
  stopTap() {},
  toggle(e) {
    const g = e.currentTarget.dataset.g, i = e.currentTarget.dataset.i;
    const groups = this.data.groups;
    const it = groups.find(x => x.gid === g).items[i];
    it.done = !it.done;
    this.setData({ groups });
    try {
      const saved = wx.getStorageSync('guide_checklist') || {};
      saved[g + '_' + i] = it.done ? true : undefined;
      wx.setStorageSync('guide_checklist', saved);
    } catch (e) {}
  },
  shareList() {
    wx.showShareMenu({ withShareTicket: false });
    // 触发转发面板
    this.onShareAppMessage();
  },
  onShareAppMessage() {
    return { title: '我的房产办理材料清单', path: '/pages/checklist/checklist?purpose=' + this.data.purpose };
  },
  backHome() { wx.switchTab({ url: '/pages/index/index' }); }
});
