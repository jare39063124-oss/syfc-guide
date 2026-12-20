Page({
  data: { src: '' },
  onLoad(options) {
    let src = options.src || '';
    try { src = decodeURIComponent(src); } catch (e) {}
    this.setData({ src });
  }
});
