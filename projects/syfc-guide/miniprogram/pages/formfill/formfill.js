const forms = require('../../data/forms.js');

function todayStr() {
  const d = new Date();
  const m = ('0' + (d.getMonth() + 1)).slice(-2);
  const day = ('0' + d.getDate()).slice(-2);
  return d.getFullYear() + '-' + m + '-' + day;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

Page({
  data: {
    id: '',
    form: null,
    mode: 'fill',          // fill | preview
    view: [],              // 填写视图
    preview: [],           // 预览视图
    filled: 0,
    previewText: '',
    exportHtml: ''
  },

  onLoad(options) {
    const id = options.id || '';
    const form = forms.list.find(function (x) { return x.id === id; });
    if (!form) { wx.showToast({ title: '表单不存在', icon: 'none' }); return; }
    let data = {};
    try { data = wx.getStorageSync('syfc_form_' + id) || {}; } catch (e) { }
    this._values = data;
    this.setData({ id: id, form: form });
    this.refresh();
  },

  onShareAppMessage() {
    const f = this.data.form;
    return {
      title: f ? (f.name + '（在线填写预览）') : '沈阳房产办事向导',
      path: '/pages/formfill/formfill?id=' + this.data.id
    };
  },

  fieldValue(fd) {
    if (fd.type === 'static') return fd.text || '';
    const v = this._values[fd.key];
    if (Array.isArray(v)) return v.join('、');
    return v == null ? '' : String(v).trim();
  },

  countFilled() {
    const f = this.data.form;
    const values = this._values;
    let c = 0;
    f.sections.forEach(function (sec) {
      sec.fields.forEach(function (fd) {
        if (fd.type === 'static') return;
        const v = values[fd.key];
        if (Array.isArray(v) ? v.length : (v != null && String(v).trim() !== '')) c++;
      });
    });
    return c;
  },

  buildView() {
    const self = this;
    const today = todayStr();
    return this.data.form.sections.map(function (sec) {
      return {
        title: sec.title,
        fields: sec.fields.map(function (fd) {
          let value = self._values[fd.key];
          if (fd.type === 'date') {
            if (!value && fd.today) { value = today; self._values[fd.key] = value; }
          }
          const item = {
            key: fd.key, label: fd.label, required: !!fd.required, type: fd.type,
            text: fd.text || '', placeholder: fd.placeholder || '', value: value || ''
          };
          if (fd.type === 'select') {
            item.options = fd.options || [];
            item.index = item.options.indexOf(value || '');
            if (item.index < 0) item.index = 0;
          }
          if (fd.type === 'checks') {
            const arr = Array.isArray(value) ? value : [];
            item.options = (fd.options || []).map(function (o) { return { label: o, active: arr.indexOf(o) !== -1 }; });
          }
          return item;
        })
      };
    });
  },

  buildPreview() {
    const self = this;
    return this.data.form.sections.map(function (sec) {
      return {
        title: sec.title,
        rows: sec.fields.map(function (fd) {
          return { label: fd.label, value: self.fieldValue(fd), full: fd.type === 'static' };
        })
      };
    });
  },

  buildText() {
    const f = this.data.form;
    const self = this;
    const lines = [f.docTitle + (f.docSub || ''), ''];
    f.sections.forEach(function (sec) {
      lines.push('【' + sec.title + '】');
      sec.fields.forEach(function (fd) {
        const v = self.fieldValue(fd);
        if (fd.type === 'static') lines.push(v);
        else lines.push(fd.label + '：' + (v === '' ? '____________' : v));
      });
      lines.push('');
    });
    lines.push('（本表由“沈阳房产办事向导”生成，正式办理请以登记大厅最新表格及窗口要求为准）');
    return lines.join('\n');
  },

  buildHtml() {
    const f = this.data.form;
    const self = this;
    let h = '<div class="doc">';
    h += '<div class="doc-title">' + f.docTitle + '</div>';
    if (f.docSub) h += '<div class="doc-sub">' + f.docSub + '</div>';
    if (f.unit) h += '<div class="doc-unit">' + f.unit + '</div>';
    f.sections.forEach(function (sec) {
      h += '<div class="doc-sec">' + sec.title + '</div><table class="doc-table">';
      sec.fields.forEach(function (fd) {
        const v = self.fieldValue(fd);
        if (fd.type === 'static') h += '<tr><td class="full" colspan="2">' + esc(v) + '</td></tr>';
        else if (v === '') h += '<tr><td class="dk">' + esc(fd.label) + '</td><td><span class="doc-blank"></span></td></tr>';
        else h += '<tr><td class="dk">' + esc(fd.label) + '</td><td>' + esc(v) + '</td></tr>';
      });
      h += '</table>';
    });
    h += '</div>';
    const css = 'body{font-family:sans-serif;color:#222;margin:0;background:#f2f2f2}.doc{background:#fff;max-width:760px;margin:16px auto;padding:28px 30px}' +
      '.doc-title{text-align:center;font-size:22px;font-weight:bold}.doc-sub{text-align:center;font-size:15px;margin-top:4px}' +
      '.doc-unit{text-align:right;font-size:12px;color:#666;margin-top:8px}' +
      '.doc-sec{font-size:14px;font-weight:bold;margin:16px 0 6px;padding:5px 8px;background:#f3f7f4;border-left:3px solid #1a7f37}' +
      '.doc-table{width:100%;border-collapse:collapse;table-layout:fixed}.doc-table td{border:1px solid #999;padding:7px 8px;vertical-align:top;line-height:1.55;word-break:break-all;font-size:13px}' +
      '.doc-table td.dk{width:36%;background:#fafafa;color:#555}.doc-table td.full{background:#fafafa}' +
      '.doc-blank{display:inline-block;min-width:70px;border-bottom:1px solid #999;height:14px}' +
      '@media print{body{background:#fff}.doc{margin:0;padding:0}}';
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>' + esc(f.name) + '</title><style>' + css + '</style></head><body>' + h +
      '<div style="max-width:760px;margin:8px auto;font-size:11px;color:#888">由“沈阳房产办事向导”生成于 ' + todayStr() + '，正式办理以登记大厅最新表格为准。</div></body></html>';
  },

  refresh() {
    this.saveDraft();
    this.setData({
      view: this.buildView(),
      filled: this.countFilled()
    });
  },

  saveDraft() {
    try { wx.setStorageSync('syfc_form_' + this.data.id, this._values); } catch (e) { }
  },

  onInput(e) {
    this._values[e.currentTarget.dataset.key] = e.detail.value;
    this.setData({ filled: this.countFilled() });
    this.saveDraft();
  },

  onSelect(e) {
    const key = e.currentTarget.dataset.key;
    const fld = this.findField(key);
    if (!fld) return;
    this._values[key] = fld.options[e.detail.value] || '';
    this.refresh();
  },

  onDate(e) {
    this._values[e.currentTarget.dataset.key] = e.detail.value;
    this.refresh();
  },

  onCheck(e) {
    const key = e.currentTarget.dataset.key;
    const opt = e.currentTarget.dataset.opt;
    let arr = Array.isArray(this._values[key]) ? this._values[key].slice() : [];
    const i = arr.indexOf(opt);
    if (i === -1) arr.push(opt); else arr.splice(i, 1);
    this._values[key] = arr;
    this.refresh();
  },

  findField(key) {
    const secs = this.data.form.sections;
    for (let i = 0; i < secs.length; i++) {
      for (let j = 0; j < secs[i].fields.length; j++) {
        if (secs[i].fields[j].key === key) return secs[i].fields[j];
      }
    }
    return null;
  },

  clearForm() {
    const self = this;
    wx.showModal({
      title: '清空表单',
      content: '确定清空当前表单的已填内容和草稿吗？',
      success(res) {
        if (!res.confirm) return;
        self._values = {};
        try { wx.removeStorageSync('syfc_form_' + self.data.id); } catch (e) { }
        self.setData({ view: self.buildView(), filled: self.countFilled() });
        wx.showToast({ title: '已清空', icon: 'none' });
      }
    });
  },

  preview() {
    const f = this.data.form;
    const miss = [];
    f.sections.forEach(function (sec) {
      sec.fields.forEach(function (fd) {
        if (!fd.required || fd.type === 'static') return;
        const v = this._values[fd.key];
        const empty = Array.isArray(v) ? !v.length : (v == null || String(v).trim() === '');
        if (empty) miss.push(fd.label);
      }, this);
    }, this);
    if (miss.length) {
      wx.showModal({ title: '还有必填项未填写', content: miss.join('、'), showCancel: false });
      return;
    }
    this.saveDraft();
    this.setData({
      mode: 'preview',
      preview: this.buildPreview(),
      previewText: this.buildText(),
      exportHtml: this.buildHtml()
    });
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  backEdit() {
    this.setData({ mode: 'fill' });
    this.refresh();
  },

  copyText() {
    wx.setClipboardData({ data: this.data.previewText, success: function () { wx.showToast({ title: '已复制表单全文', icon: 'none' }); } });
  },

  copyHtml() {
    wx.setClipboardData({ data: this.data.exportHtml, success: function () { wx.showToast({ title: '已复制 HTML 源码，可粘贴保存为 .html 打开打印', icon: 'none' }); } });
  }
});
