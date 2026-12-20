const app = getApp();
Page({
  data: { logged: false, openid: '', nick: '', avatar: '' },
  onShow() {
    const g = app.globalData;
    this.setData({
      logged: g.logged || !!wx.getStorageSync('guide_logged'),
      openid: g.openid || '',
      nick: wx.getStorageSync('guide_nick') || '',
      avatar: wx.getStorageSync('guide_avatar') || ''
    });
  },
  doLogin() {
    wx.showLoading({ title: '登录中' });
    app.login().then(r => {
      wx.hideLoading();
      if (r.ok) {
        this.setData({ logged: true, openid: app.globalData.openid });
      } else { wx.showToast({ title: '登录失败', icon: 'none' }); }
    });
  },
  onChooseAvatar(e) {
    const url = (e.detail && e.detail.avatarUrl) || '';
    if (url) { wx.setStorageSync('guide_avatar', url); this.setData({ avatar: url }); }
  },
  onNick(e) {
    const v = e.detail.value;
    wx.setStorageSync('guide_nick', v);
    this.setData({ nick: v });
  },
  goTodo() {
    const p = wx.getStorageSync('guide_last_purpose') || '';
    if (!p) { wx.showToast({ title: '还没有进行中的向导', icon: 'none' }); return; }
    wx.navigateTo({ url: '/pages/checklist/checklist?purpose=' + p });
  },
  goFaq() { wx.navigateTo({ url: '/pages/faq/faq' }); },
  clearCache() {
    wx.clearStorage();
    wx.showToast({ title: '已清除' });
    this.setData({ logged: false, nick: '', avatar: '' });
  }
});
