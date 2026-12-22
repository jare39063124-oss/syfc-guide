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
  n = Math.round(Math.abs(n) * 100 + 1e-9) / 100;
  const parts = n.toFixed(2).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '-' : '') + parts.join('.');
}

function toast(title) {
  wx.showToast({ title: title, icon: 'none' });
}

function fmtTerm(m) {
  m = Math.round(m);
  const y = Math.floor(m / 12), mm = m % 12;
  if (y && mm) return y + ' 年 ' + mm + ' 个月（' + m + ' 期）';
  if (y) return y + ' 年（' + m + ' 期）';
  return m + ' 期';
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
    last: null,
    ppPaid: '12',
    ppAmount: '10',
    ppMode: 'shorten',
    ppResult: null,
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

  goForms() {
    wx.navigateTo({ url: '/pages/forms/forms' });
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
    let monthly = 0;

    if (d.mode === 'equal') {
      const m = r === 0 ? loan / n : loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      monthly = m;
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
    const last = { loan: loan, n: n, r: r, rate: rate, mode: d.mode, monthly: monthly, principal: loan / n };
    this.setData({
      result: result,
      last: last,
      ppPaid: String(Math.min(12, n - 1)),
      ppAmount: String(Math.min(10, Math.max(1, Math.round(loan / 10000 * 0.2)))),
      ppResult: null
    });
  },

  setPpMode(e) {
    this.setData({ ppMode: e.currentTarget.dataset.m });
  },

  onPpInput(e) {
    const patch = {};
    patch[e.currentTarget.dataset.f] = e.detail.value;
    this.setData(patch);
  },

  calcPrepay() {
    const L = this.data.last;
    if (!L) { toast('请先完成上方月供计算'); return; }
    const k = parseInt(this.data.ppPaid, 10);
    const amtWan = parseFloat(this.data.ppAmount);
    if (!isFinite(k) || k < 0 || k >= L.n) { toast('已还期数应在 0—' + (L.n - 1) + ' 期之间'); return; }
    if (!isFinite(amtWan) || amtWan <= 0) { toast('请输入提前还款金额'); return; }
    const r = L.r, n = L.n, mode = L.mode, monthly = L.monthly, p0 = L.principal;
    const remMonths = n - k;
    let rem, baseInterest;
    if (mode === 'equal') {
      rem = r === 0 ? L.loan * remMonths / n : L.loan * (Math.pow(1 + r, n) - Math.pow(1 + r, k)) / (Math.pow(1 + r, n) - 1);
      baseInterest = monthly * remMonths - rem;
    } else {
      rem = L.loan * remMonths / n;
      baseInterest = rem * r * (remMonths + 1) / 2;
    }
    let amt = amtWan * 10000;
    const full = amt >= rem - 1;
    if (full) amt = rem;
    const newP = full ? 0 : rem - amt;
    const rows = [
      { k: '已还 ' + k + ' 期后剩余本金', v: fmt(rem / 10000) + ' 万元' },
      { k: '本次提前还款', v: fmt(amt / 10000) + ' 万元' },
      { k: '提前还款后剩余本金', v: fmt(newP / 10000) + ' 万元' }
    ];
    let res;
    if (full) {
      res = {
        tag: '提前结清',
        heroLabel: '提前结清（按剩余本金 ' + fmt(rem / 10000) + ' 万元结清）',
        hero: '¥ 0.00 / 月',
        rows: rows.concat([
          { k: '剩余期限', v: '0 期（已结清）' },
          { k: '节省利息', v: fmt(baseInterest / 10000) + ' 万元' }
        ]),
        note: '提前结清后请向银行索取结清证明并办理抵押权注销登记（见首页「抵押解押」向导）。'
      };
    } else if (this.data.ppMode === 'shorten') {
      if (mode === 'equal') {
        let newN, lastPay;
        if (r === 0) { newN = Math.ceil(newP / monthly); lastPay = newP - monthly * (newN - 1); }
        else {
          newN = Math.ceil(Math.log(monthly / (monthly - newP * r)) / Math.log(1 + r));
          lastPay = monthly + (newP * Math.pow(1 + r, newN) - monthly * (Math.pow(1 + r, newN) - 1) / r);
        }
        if (lastPay <= 0.01 || lastPay > monthly + 1) lastPay = monthly;
        const interest = monthly * (newN - 1) + lastPay - newP;
        res = {
          tag: '缩短期限', heroLabel: '新月供（月供不变）', hero: '¥ ' + fmt(monthly),
          rows: rows.concat([
            { k: '新剩余期限', v: fmtTerm(newN) + '，缩短 ' + (remMonths - newN) + ' 期' },
            { k: '末期月供（尾款）', v: '¥ ' + fmt(lastPay) },
            { k: '剩余利息', v: fmt(interest / 10000) + ' 万元' },
            { k: '节省利息', v: fmt((baseInterest - interest) / 10000) + ' 万元' },
            { k: '还款总额（剩余）', v: fmt((newP + interest) / 10000) + ' 万元' }
          ]),
          note: '不提前还款时剩余利息约 ' + fmt(baseInterest / 10000) + ' 万元；按年利率 ' + L.rate.toFixed(2) + '% 测算。'
        };
      } else {
        const newN2 = Math.ceil(newP / p0);
        const lastPrin = newP - p0 * (newN2 - 1);
        const interest2 = r * (newN2 * newP - p0 * newN2 * (newN2 - 1) / 2);
        res = {
          tag: '缩短期限', heroLabel: '首月月供（每月本金不变）', hero: '¥ ' + fmt(p0 + newP * r),
          rows: rows.concat([
            { k: '新剩余期限', v: fmtTerm(newN2) + '，缩短 ' + (remMonths - newN2) + ' 期' },
            { k: '末月月供', v: '¥ ' + fmt(lastPrin + lastPrin * r) },
            { k: '剩余利息', v: fmt(interest2 / 10000) + ' 万元' },
            { k: '节省利息', v: fmt((baseInterest - interest2) / 10000) + ' 万元' },
            { k: '还款总额（剩余）', v: fmt((newP + interest2) / 10000) + ' 万元' }
          ]),
          note: '不提前还款时剩余利息约 ' + fmt(baseInterest / 10000) + ' 万元；按年利率 ' + L.rate.toFixed(2) + '% 测算。'
        };
      }
    } else {
      if (mode === 'equal') {
        const m2 = r === 0 ? newP / remMonths : newP * r * Math.pow(1 + r, remMonths) / (Math.pow(1 + r, remMonths) - 1);
        const interest3 = m2 * remMonths - newP;
        res = {
          tag: '减少月供', heroLabel: '新月供', hero: '¥ ' + fmt(m2),
          rows: rows.concat([
            { k: '剩余期限', v: fmtTerm(remMonths) + '（不变）' },
            { k: '每月少还', v: '¥ ' + fmt(monthly - m2) },
            { k: '剩余利息', v: fmt(interest3 / 10000) + ' 万元' },
            { k: '节省利息', v: fmt((baseInterest - interest3) / 10000) + ' 万元' },
            { k: '还款总额（剩余）', v: fmt((newP + interest3) / 10000) + ' 万元' }
          ]),
          note: '不提前还款时剩余利息约 ' + fmt(baseInterest / 10000) + ' 万元；按年利率 ' + L.rate.toFixed(2) + '% 测算。'
        };
      } else {
        const pNew = newP / remMonths;
        const firstPay3 = pNew + newP * r;
        const lastPay3 = pNew + pNew * r;
        const oldFirst = p0 + rem * r;
        const interest4 = newP * r * (remMonths + 1) / 2;
        res = {
          tag: '减少月供', heroLabel: '新月供首月', hero: '¥ ' + fmt(firstPay3),
          rows: rows.concat([
            { k: '剩余期限', v: fmtTerm(remMonths) + '（不变）' },
            { k: '末月月供', v: '¥ ' + fmt(lastPay3) },
            { k: '首月少还', v: '¥ ' + fmt(oldFirst - firstPay3) },
            { k: '剩余利息', v: fmt(interest4 / 10000) + ' 万元' },
            { k: '节省利息', v: fmt((baseInterest - interest4) / 10000) + ' 万元' },
            { k: '还款总额（剩余）', v: fmt((newP + interest4) / 10000) + ' 万元' }
          ]),
          note: '不提前还款时剩余利息约 ' + fmt(baseInterest / 10000) + ' 万元；按年利率 ' + L.rate.toFixed(2) + '% 测算。'
        };
      }
    }
    this.setData({ ppResult: res });
  }
});
