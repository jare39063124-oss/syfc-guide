const app = getApp();
const util = require('../../utils/util.js');
Page({
  data: {
    identity: '', purpose: '', steps: [], cur: 0, step: null, items: [], offices: [], officesAll: []
  },
  onLoad(options) {
    const sc = app.globalData.scenarios;
    const identity = options.identity || '';
    const purpose = options.purpose || '';
    const s = sc.scenarios[purpose];
    const steps = s ? s.steps : [];
    const title = s ? s.title : '向导';
    this.setData({
      identity, purpose, steps,
      officesAll: app.globalData.offices || [],
      title: title
    });
    wx.setNavigationBarTitle({ title: title });
    this.renderStep(0);
  },
  renderStep(i) {
    const answers = wx.getStorageSync('guide_answers') || {};
    const step = this.data.steps[i];
    if (!step) return;
    const typeMap = { material: '📄 准备材料', process: '⚙️ 怎么办', tax: '💰 税费', note: '💡 提示' };
    const items = (util.filterItems(step.items, answers) || []).map(it => ({ ...it, label: typeMap[it.type] || it.type }));
    let offices = [];
    if (step.offices && step.offices.length) {
      offices = this.data.officesAll.filter(o => step.offices.indexOf(o.id) !== -1);
    }
    this.setData({ cur: i, step, items, offices });
  },
  typeName(t) {
    const map = { material: '📄 准备材料', process: '⚙️ 怎么办', tax: '💰 税费', note: '💡 提示' };
    return map[t] || t;
  },
  prevStep() { if (this.data.cur > 0) this.renderStep(this.data.cur - 1); },
  nextStep() {
    if (this.data.cur < this.data.steps.length - 1) { this.renderStep(this.data.cur + 1); return; }
    wx.setStorageSync('guide_last_purpose', this.data.purpose);
    wx.navigateTo({ url: '/pages/checklist/checklist?purpose=' + this.data.purpose });
  },
  openOffice(e) {
    const id = e.currentTarget.dataset.id;
    const o = this.data.officesAll.find(x => x.id === id);
    if (!o) return;
    wx.navigateTo({ url: '/pages/offices/offices?focus=' + id });
  }
});
