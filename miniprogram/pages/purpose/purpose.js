const app = getApp();
Page({
  data: { identity: '', identityName: '', purposes: [] },
  onLoad(options) {
    const sc = app.globalData.scenarios;
    const id = options.identity || '';
    const idn = (sc.identities.find(x => x.id === id) || {}).name || '';
    this.setData({ identity: id, identityName: idn, purposes: (sc.purposes[id] || []) });
  },
  choose(e) {
    const pid = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/question/question?identity=' + this.data.identity + '&purpose=' + pid });
  }
});
