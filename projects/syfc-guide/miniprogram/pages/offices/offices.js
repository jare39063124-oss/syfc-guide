const app = getApp();
const util = require('../../utils/util.js');
Page({
  data: { list: [], all: [], selected: null, kw: '' },
  onLoad(options) {
    const all = app.globalData.offices || [];
    this.setData({ all, list: all.slice() });
    const focus = options.focus;
    if (focus) {
      const o = all.find(x => x.id === focus);
      if (o) this.setData({ selected: o });
    }
  },
  onSearch(e) { const kw = (e.detail.value || '').trim(); this.setData({ kw }); this.filter(); },
  filter() {
    const kw = this.data.kw;
    let list = this.data.all;
    if (kw) {
      const q = kw.toLowerCase();
      list = list.filter(o => (o.name + o.address + o.district).indexOf(q) !== -1 || (o.name + o.address).indexOf(kw) !== -1);
    }
    this.setData({ list });
  },
  nearby() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const lat = res.latitude, lon = res.longitude;
        let list = this.data.all.slice().sort((a, b) => dist(a, lat, lon) - dist(b, lat, lon));
        this.setData({ list });
        util.showToast('已按距离排序（坐标未采集时为原序）');
      },
      fail: () => { util.showToast('请先授权位置信息', 'none'); }
    });
  },
  openDetail(e) {
    const id = e.currentTarget.dataset.id;
    const o = this.data.all.find(x => x.id === id);
    this.setData({ selected: o });
  },
  closeDetail() { this.setData({ selected: null }); },
  callOffice() {
    const tel = (this.data.selected || {}).tel;
    util.phoneCall(tel);
  },
  navOffice() {
    const o = this.data.selected;
    if (!o) return;
    if (o.coords && o.coords.lat) {
      wx.openLocation({ latitude: o.coords.lat, longitude: o.coords.lng, name: o.name, address: o.address });
    } else {
      const url = 'https://uri.amap.com/search?keyword=' + encodeURIComponent(o.name + ' ' + o.address) + '&city=沈阳&callnative=1';
      wx.navigateTo({ url: '/pages/webview/webview?src=' + encodeURIComponent(url) });
    }
  },
  onShareAppMessage() { return { title: '沈阳房产办事机构大全' }; }
});
function dist(o, lat, lon) {
  if (!o.coords) return 999999;
  const R = 6371;
  const dLat = rad(lat - o.coords.lat), dLon = rad(lon - o.coords.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat)) * Math.cos(rad(o.coords.lat)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}
function rad(d) { return d * Math.PI / 180; }
