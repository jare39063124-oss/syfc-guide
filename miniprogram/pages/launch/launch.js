const app = getApp();
Page({
  onLogin() {
    wx.showLoading({ title: '登录中' });
    app.login().then((r) => {
      wx.hideLoading();
      if (r.ok) {
        wx.switchTab({ url: '/pages/index/index' });
      } else {
        wx.showToast({ title: '登录失败，可先逛逛', icon: 'none' });
      }
    });
  },
  goHome() {
    wx.switchTab({ url: '/pages/index/index' });
  }
});
