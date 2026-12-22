const app = getApp();
Page({
  data: {
    identities: []
  },
  onLoad() {
    const sc = app.globalData.scenarios;
    this.setData({ identities: (sc && sc.identities) || [] });
    const t = wx.getStorageSync('guide_todo');
    if (t) {
      wx.showTabBarRedDot ? null : null;
    }
  },
  chooseIdentity(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/purpose/purpose?identity=' + id });
  },
  goOffices() {
    wx.switchTab({ url: '/pages/offices/offices' });
  },
  goMortgage() {
    wx.navigateTo({ url: '/pages/purpose/purpose?identity=mortgage' });
  },
  goTools() {
    wx.switchTab({ url: '/pages/tools/tools' });
  },
  goForms() {
    wx.navigateTo({ url: '/pages/forms/forms' });
  },
  goTaxCom() {
    wx.setStorageSync('tax_mode', 'com');
    wx.switchTab({ url: '/pages/tax/tax' });
  }
});
