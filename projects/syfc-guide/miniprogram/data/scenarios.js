module.exports = {
  "updatedAt": "2026-12-19",
  "identities": [
    { "id": "buy", "name": "我要买房", "icon": "buy", "desc": "买新房办证、买二手房过户" },
    { "id": "sell", "name": "我要卖房", "icon": "sell", "desc": "卖二手房、赠与后出售等" },
    { "id": "family", "name": "过户给家人", "icon": "family", "desc": "夫妻更名、离婚析产、赠与、继承" },
    { "id": "inherit", "name": "我是继承人", "icon": "inherit", "desc": "继承房产过户" }
  ],
  "purposes": {
    "buy": [
      { "id": "buy_new", "name": "买新房（商品房）办证", "brief": "开发商已办首次登记后为您转移登记" },
      { "id": "buy_second_full", "name": "买二手房（全款）过户", "brief": "存量房转移登记，一窗受理约1小时登簿" },
      { "id": "buy_second_loan", "name": "买二手房（贷款）过户", "brief": "转移登记+抵押登记，与银行面签同步" },
      { "id": "buy_second_daiya", "name": "买带抵押二手房（带押过户）", "brief": "原房主未结清贷款也可过户" }
    ],
    "sell": [
      { "id": "sell_second", "name": "卖二手房", "brief": "卖方侧材料与税费" },
      { "id": "sell_gift_after", "name": "赠与方式过户后出售", "brief": "赠与取得后再转让的税费" }
    ],
    "family": [
      { "id": "couple_add", "name": "夫妻更名/加名", "brief": "婚姻关系存续期间夫妻变更登记" },
      { "id": "divorce_split", "name": "离婚析产", "brief": "离婚后房产分给一方" },
      { "id": "gift", "name": "赠与（给家人/他人）", "brief": "赠与转移登记" }
    ],
    "inherit": [
      { "id": "inherit_notary", "name": "继承房产（公证继承）", "brief": "先去公证处办继承公证" },
      { "id": "inherit_nopublic", "name": "继承房产（非公证继承）", "brief": "登记中心直接申请继承登记" }
    ]
  },
  "questions": {
    "buy_second_full": [
      { "id": "q_marriage_buyer", "title": "您的婚姻状况？", "type": "radio", "options": [{ "value": "unmarried", "label": "未婚" }, { "value": "married", "label": "已婚" }, { "value": "divorced", "label": "离婚" }, { "value": "widowed", "label": "丧偶" }] },
      { "id": "q_only_home", "title": "这套房是您家庭唯一住房吗？（税费核定时参考）", "type": "radio", "options": [{ "value": "yes", "label": "唯一" }, { "value": "no", "label": "不是唯一" }, { "value": "unsure", "label": "不确定，以税务核定为准" }] },
      { "id": "q_daiya", "title": "要买的二手房是否带抵押贷款？", "type": "radio", "options": [{ "value": "yes", "label": "带抵押" }, { "value": "no", "label": "无抵押" }] },
      { "id": "q_seller_marriage", "title": "卖方婚姻状况？", "type": "radio", "options": [{ "value": "married", "label": "已婚（夫妻共有）" }, { "value": "single", "label": "单身/未婚" }, { "value": "divorced", "label": "离婚未析产" }, { "value": "widowed", "label": "丧偶（产权人已故）" }] }
    ],
    "inherit_notary": [
      { "id": "q_decedent_marriage", "title": "被继承人（去世产权人）婚姻状况？", "type": "radio", "options": [{ "value": "married", "label": "已婚" }, { "value": "divorced", "label": "离婚" }, { "value": "widowed", "label": "丧偶后再婚" }, { "value": "single", "label": "未婚" }] },
      { "id": "q_will", "title": "有无遗嘱？", "type": "radio", "options": [{ "value": "yes", "label": "有遗嘱" }, { "value": "no", "label": "无遗嘱（法定继承）" }] },
      { "id": "q_heirs", "title": "继承人范围？", "type": "radio", "options": [{ "value": "spouse_kids_parents", "label": "配偶+子女+父母" }, { "value": "other", "label": "其他" }] }
    ]
  },
  "scenarios": {
    "buy_second_full": {
      "identity": "buy",
      "purpose": "buy_second_full",
      "title": "买二手房（全款）过户向导",
      "steps": [
        {
          "no": 1, "title": "第一步：准备买方材料",
          "items": [
            { "type": "material", "content": "买方身份证（原件1份，复印件2份）", "note": "夫妻共同购房：夫妻双方身份证都要；复印件提前印好" },
            { "type": "material", "content": "买方户口本（原件1份，复印件1份：首页、户主页、本人页）", "note": "核家庭情况用" },
            { "type": "material", "content": "结婚证（原件1份，复印件2份）", "showWhen": { "q_marriage_buyer": ["married"] }, "special": true, "note": "夫妻共有的需双方到场" },
            { "type": "material", "content": "离婚证（原件1份，复印件2份）+离婚协议（民政部门存档复印件）或法院判决书/调解书（原件1份，复印件2份）", "showWhen": { "q_marriage_buyer": ["divorced"] }, "special": true },
            { "type": "material", "content": "配偶死亡证明（原件1份，复印件2份）+原结婚证（原件1份，复印件2份）", "showWhen": { "q_marriage_buyer": ["widowed"] }, "special": true, "note": "丧偶再处置共有房产前，通常先办理继承/析产确权" },
            { "type": "material", "content": "银行卡（缴税、缴费用，支持微信支付）" }
          ]
        },
        {
          "no": 2, "title": "第二步：核验房源与网签（卖方材料同步准备）",
          "items": [
            { "type": "material", "content": "房地产买卖合同（原件）" },
            { "type": "material", "content": "卖方身份证（原件1份，复印件2份）" },
            { "type": "material", "content": "不动产权证书/房产证（原件1份，复印件1份：全部页）" },
            { "type": "material", "content": "卖方结婚证（原件1份，复印件2份）+配偶同意出售声明（需配偶到场签字）", "showWhen": { "q_seller_marriage": ["married"] }, "special": true },
            { "type": "material", "content": "离婚证+离婚协议（民政存档复印件）或法院判决书/调解书；产权归卖方一方的先办析产", "showWhen": { "q_seller_marriage": ["divorced"] }, "special": true },
            { "type": "material", "content": "产权人已故的：死亡证明+继承确权材料（全体继承人到场或公证书）", "showWhen": { "q_seller_marriage": ["widowed"] }, "special": true },
            { "type": "process", "content": "到房产/登记部门网签备案（或通过中介网签），涉及资金监管的签监管协议" },
            { "type": "note", "content": "卖方离婚未析产：需先办离婚析产或取得全部产权人同意出售材料", "showWhen": { "q_seller_marriage": ["divorced"] }, "special": true },
            { "type": "note", "content": "卖方产权人已故（丧偶未继承）：需先办继承确权，继承人一致同意出售", "showWhen": { "q_seller_marriage": ["widowed"] }, "special": true }
          ]
        },
        {
          "no": 3, "title": "第三步：到登记分中心一窗受理",
          "offices": ["center_main", "center_shenhe", "center_heping", "center_huanggu", "center_dadong", "center_tiexi", "center_yuhong", "center_hunnan", "center_shenbei", "center_sujiatun", "center_jingkai"],
          "items": [
            { "type": "process", "content": "二手房转移登记属全城通办业务，任一分中心均可办；也可按房屋所在区选择分中心" },
            { "type": "process", "content": "只交一套材料：登记窗口一次性收取登记+缴税材料，内部共享传递" },
            { "type": "process", "content": "受理后约1小时完成电子登簿（受理10分钟→税务核税缴税40分钟→审核登簿10分钟）" }
          ]
        },
        {
          "no": 4, "title": "第四步：缴税（一窗通缴）",
          "tax": true,
          "items": [
            { "type": "tax", "content": "契税：家庭唯一住房140㎡及以下1%、140㎡以上1.5%；第二套140㎡及以下1%、140㎡以上2%（以税务核定为准）" },
            { "type": "tax", "content": "家庭住房套数由登记机构共享给税务，无需另交纸质材料" },
            { "type": "process", "content": "缴税方式：窗口进件后微信支付/自助缴税机线上缴纳，无需二次排队；退税等特殊业务除外" },
            { "type": "note", "content": "卖方税（增值税及附加、个税等）以卖方情况核定，享受满2年/满五唯一优惠以承诺备查为准" }
          ]
        },
        {
          "no": 5, "title": "第五步：领证",
          "items": [
            { "type": "process", "content": "需要纸质证书及纸质税务发票的，登记窗口提供免费邮寄" },
            { "type": "process", "content": "也可按回执到窗口自助打证机领证" },
            { "type": "note", "content": "领证后建议同步办理水电气暖过户（可在相关App/线上渠道办理）" }
          ]
        }
      ]
    },
    "inherit_notary": {
      "identity": "inherit",
      "purpose": "inherit_notary",
      "title": "继承房产（公证继承）向导",
      "steps": [
        {
          "no": 1, "title": "第一步：先办继承公证",
          "offices": ["notary_sy"],
          "items": [
            { "type": "material", "content": "被继承人死亡证明（原件1份，复印件2份）", "note": "医院/派出所/民政部门出具" },
            { "type": "material", "content": "被继承人亲属关系证明（原件1份）", "note": "户籍地派出所/社区/单位出具，写明父母、配偶、子女" },
            { "type": "material", "content": "不动产权证书/房产证（原件1份，复印件1份：全部页）" },
            { "type": "material", "content": "继承人身份证（原件1份，复印件2份）每人一份" },
            { "type": "material", "content": "继承人户口本（原件1份，复印件1份：首页、户主页、本人页）" },
            { "type": "material", "content": "被继承人结婚证（原件1份，复印件2份）", "showWhen": { "q_decedent_marriage": ["married"] }, "special": true },
            { "type": "material", "content": "被继承人离婚证+离婚协议（民政存档复印件）或法院判决书/调解书", "showWhen": { "q_decedent_marriage": ["divorced"] }, "special": true },
            { "type": "material", "content": "遗嘱原件（有遗嘱时）", "showWhen": { "q_will": ["yes"] }, "special": true },
            { "type": "note", "content": "丧偶后再婚：需梳理先后婚姻与子女关系，公证处个案指导", "showWhen": { "q_decedent_marriage": ["widowed"] }, "special": true },
            { "type": "note", "content": "法定继承免征契税（承受房屋权属）；继承公证费按辽宁省收费标准" }
          ]
        },
        {
          "no": 2, "title": "第二步：全体继承人到登记分中心申请转移登记",
          "offices": ["center_shenhe", "center_heping", "center_huanggu", "center_dadong", "center_tiexi", "center_yuhong", "center_hunnan", "center_shenbei", "center_sujiatun", "center_jingkai", "center_liaozhong"],
          "items": [
            { "type": "material", "content": "继承公证书（原件）" },
            { "type": "material", "content": "不动产登记申请书、询问笔录（窗口填写）" },
            { "type": "material", "content": "全体继承人身份证明（原件拍照，复印件2份）" },
            { "type": "material", "content": "不动产权证书（原件1份，复印件1份）" },
            { "type": "process", "content": "有放弃继承的，当场签署放弃继承声明（可远程公证）" },
            { "type": "process", "content": "分中心所辖区域业务含非公证继承、房改房等；继承转移可全城通办（以窗口口径为准）" }
          ]
        }
      ]
    }
  }
};
