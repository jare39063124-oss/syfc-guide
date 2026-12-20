// app.js
App({
  globalData: {
    logged: false,
    openid: '',
    userInfo: null,
    offices: [],
    scenarios: null,
    todo: null
  },
  onLaunch() {
    const sys = wx.getSystemInfoSync();
    this.globalData.systemInfo = sys;
    // 加载本地数据（二期可改为网络/云开发热更）
    try {
      this.globalData.offices = require('./data/offices.js').list || [];
    } catch (e) { console.error('offices load fail', e); }
    try {
      this.globalData.scenarios = require('./data/scenarios.js');
    } catch (e) { console.error('scenarios load fail', e); }
    try {
      const t = wx.getStorageSync('guide_todo');
      if (t) this.globalData.todo = t;
    } catch (e) { }
  },
  login() {
    return new Promise((resolve) => {
      wx.login({
        success: (res) => {
          if (res.code) {
            // 演示期：本地模拟 openid；二期接入云开发/服务端换取
            this.globalData.openid = 'demo_' + (res.code.slice(0, 8) || '00000000');
            this.globalData.logged = true;
            wx.setStorageSync('guide_logged', true);
            resolve({ ok: true });
          } else { resolve({ ok: false }); }
        },
        fail: () => resolve({ ok: false })
      });
    });
  }
});
