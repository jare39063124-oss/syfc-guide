const app = getApp();
const util = require('../../utils/util.js');
Page({
  data: {
    identity: '', purpose: '', questions: [], current: 0, sel: null, answers: {}
  },
  onLoad(options) {
    wx.removeStorageSync('guide_answers');
    const sc = app.globalData.scenarios;
    const identity = options.identity || '';
    const purpose = options.purpose || '';
    const questions = (sc.questions[purpose] || []).map(q => ({ ...q }));
    this.setData({ identity, purpose, questions, current: 0 });
    this.renderQ();
  },
  renderQ() {
    const qs = this.data.questions;
    const q = qs[this.data.current];
    this.setData({ currentQuestion: q, sel: (this.data.answers[q.id] || null) });
  },
  pick(e) {
    this.setData({ sel: e.currentTarget.dataset.value });
  },
  prev() {
    if (this.data.current > 0) {
      this.setData({ current: this.data.current - 1 });
      this.renderQ();
    }
  },
  next() {
    const q = this.data.questions[this.data.current];
    if (!q) return;
    if (this.data.sel === null || this.data.sel === undefined) {
      util.showToast('请选择一个选项');
      return;
    }
    const ans = this.data.answers;
    ans[q.id] = this.data.sel;
    this.setData({ answers: ans });
    if (this.data.current < this.data.questions.length - 1) {
      this.setData({ current: this.data.current + 1, sel: null });
      this.renderQ();
    } else {
      wx.setStorageSync('guide_answers', ans);
      wx.navigateTo({
        url: '/pages/guide/guide?identity=' + this.data.identity + '&purpose=' + this.data.purpose
      });
    }
  }
});
