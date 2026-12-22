const notices = require('../../data/notices.js');
const lpr = require('../../data/lpr.js');
const taxCommercial = require('../../data/taxCommercial.js');

const PRESETS = {
  commercial: { name: '商业贷款', rate: 3.50, note: '按 2026-12-21 5年期以上LPR 3.50% 预设，实际按银行加点执行' },
  fund: { name: '公积金贷款', rate: 2.60, note: '5年以上公积金贷款利率 2.60%（2025-05 起），不跟随 LPR' }
};

function fmt(n) {
  n = Number(n);
  const neg = n < 0;
  n = Math.abs(n);
  const parts = n.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + parts.join('.');
}

function toast(title) {
  wx.showToast({ title: title, icon: 'none' });
}

Page({
  data: {
    tab: 'calc',
    type: 'commercial',
    mode: 'equal',
    typeName: PRESETS.commercial.name,
    typeNote: PRESETS.commercial.note,
    total: '100',
    down: '30',
    years: '30',
    rate: '3.50',
    result: null,
    lpr: { latest: {}, history: [], impact: [], next: '', updatedAt: '', source: '' },
    notices: notices,
    tax: taxCommercial
  },

  onLoad() {
    const lprView = {
      latest: Object.assign({}, lpr.latest, {
        oneYearText: lpr.latest.oneYear.toFixed(2),
        fiveYearText: lpr.latest.fiveYear.toFixed(2)
      }),
      history: lpr.history.map(function (x) {
        return Object.assign({}, x, {
          oneYearText: x.oneYear.toFixed(2),
          fiveYearText: x.fiveYear.toFixed(2)
        });
      }),
      impact: lpr.impact,
      next: lpr.next,
      updatedAt: lpr.updatedAt,
      source: lpr.source
    };
    this.setData({ lpr: lprView });
  },

  switchTab(e) {
    this.setData({ tab: e.currentTarget.dataset.tab });
  },

  setType(e) {
    const k = e.currentTarget.dataset.k;
    this.setData({
      type: k,
      rate: PRESETS[k].rate.toFixed(2),
      typeName: PRESETS[k].name,
      typeNote: PRESETS[k].note
    });
  },

  setMode(e) {
    this.setData({ mode: e.currentTarget.dataset.m });
  },

  onInput(e) {
    const f = e.currentTarget.dataset.f;
    const patch = {};
    patch[f] = e.detail.value;
    this.setData(patch);
  },

  calc() {
    const d = this.data;
    const total = parseFloat(d.total) * 10000;
    const downPct = parseFloat(d.down);
    const years = parseInt(d.years, 10);
    const rate = parseFloat(d.rate);
    if (!isFinite(total) || total <= 0) { toast('请输入房屋总价'); return; }
    if (!isFinite(downPct) || downPct < 0 || downPct >= 100) { toast('首付比例应在 0—99% 之间'); return; }
    if (!isFinite(years) || years <= 0 || years > 40) { toast('请输入 1—40 的贷款年限'); return; }
    if (!isFinite(rate) || rate < 0) { toast('请输入有效年利率'); return; }

    const down = total * downPct / 100;
    const loan = total - down;
    const n = years * 12;
    const r = rate / 100 / 12;
    let result;

    if (d.mode === 'equal') {
      const m = r === 0 ? loan / n : loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      const totalPay = m * n;
      const interest = totalPay - loan;
      result = {
        modeLabel: '等额本息',
        mainLabel: '每月月供',
        mainValue: '¥ ' + fmt(m),
        loanText: fmt(loan / 10000) + ' 万元',
        downText: fmt(down / 10000) + ' 万元（' + downPct + '%）',
        lastText: '',
        decreaseText: '',
        interestText: fmt(interest / 10000) + ' 万元',
        totalText: fmt(totalPay / 10000) + ' 万元',
        ratioText: (interest / totalPay * 100).toFixed(1) + '%',
        note: '按年利率 ' + rate.toFixed(2) + '%、' + years + ' 年（' + n + ' 期）测算'
      };
    } else {
      const p = loan / n;
      const first = p + loan * r;
      const last = p + p * r;
      const interest = loan * r * (n + 1) / 2;
      const totalPay = loan + interest;
      result = {
        modeLabel: '等额本金',
        mainLabel: '首月月供',
        mainValue: '¥ ' + fmt(first),
        loanText: fmt(loan / 10000) + ' 万元',
        downText: fmt(down / 10000) + ' 万元（' + downPct + '%）',
        lastText: '¥ ' + fmt(last),
        decreaseText: '约 ¥ ' + fmt(loan * r / n),
        interestText: fmt(interest / 10000) + ' 万元',
        totalText: fmt(totalPay / 10000) + ' 万元',
        ratioText: (interest / totalPay * 100).toFixed(1) + '%',
        note: '按年利率 ' + rate.toFixed(2) + '%、' + years + ' 年（' + n + ' 期）测算'
      };
    }
    this.setData({ result: result });
  }
});
