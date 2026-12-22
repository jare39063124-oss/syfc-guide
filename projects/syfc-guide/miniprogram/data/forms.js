module.exports = {
  updatedAt:'2026-12-22',
  source:'依据自然资源部《不动产登记操作规范（试行）》附录A统一格式、沈阳市自然资源局抵押权登记办事指南及各地公开样表整理；正式办理请以沈阳各登记大厅或“沈阳市不动产登记中心”微信公众号“服务指南-登记申请书下载”的最新表格为准。',
  note:'填写后自动保存草稿；可预览、复制全文、导出 HTML、打印/存 PDF、分享。',
  list:[
    {
      id:'mortgage_first', name:'不动产登记申请书（抵押权首次登记）', short:'抵押权首次登记申请书',
      desc:'抵押权人 + 抵押人共同申请；个人一般抵押权可在各区登记大厅或银行受理端口办理，即时办结',
      docTitle:'不动产登记申请书', docSub:'（抵押权首次登记）', unit:'单位：平方米、万元',
      sections:[
        { title:'收件信息（窗口填写，可留空）', fields:[
          { key:'recv_no', label:'收件编号', type:'text', placeholder:'窗口填写' },
          { key:'recv_date', label:'收件日期', type:'date', today:true },
          { key:'recv_person', label:'收件人', type:'text', placeholder:'窗口填写' }
        ]},
        { title:'申请登记事由', fields:[
          { key:'reason', label:'登记事由', type:'static', text:'☑ 抵押权　☑ 首次登记' },
          { key:'mortgage_kind', label:'抵押权种类', type:'select', options:['一般抵押权','最高额抵押权'] }
        ]},
        { title:'抵押权人（银行 / 公积金中心）', fields:[
          { key:'right_name', label:'名称', type:'text', required:true, placeholder:'如：中国XX银行股份有限公司沈阳XX支行' },
          { key:'right_id_type', label:'证件种类', type:'select', options:['营业执照/统一社会信用代码','身份证','其他'] },
          { key:'right_id_no', label:'证件号', type:'text' },
          { key:'right_phone', label:'联系电话', type:'text' },
          { key:'right_legal', label:'法定代表人或负责人', type:'text' },
          { key:'right_agent', label:'代理人姓名', type:'text' },
          { key:'right_agent_phone', label:'代理人电话', type:'text' }
        ]},
        { title:'抵押人（产权人）', fields:[
          { key:'obligor_name', label:'姓名（名称）', type:'text', required:true },
          { key:'obligor_id_type', label:'证件种类', type:'select', options:['身份证','营业执照','其他'] },
          { key:'obligor_id_no', label:'证件号', type:'text', required:true },
          { key:'obligor_phone', label:'联系电话', type:'text' },
          { key:'obligor_addr', label:'通讯地址', type:'text' },
          { key:'obligor_agent', label:'代理人姓名', type:'text' },
          { key:'obligor_agent_phone', label:'代理人电话', type:'text' }
        ]},
        { title:'不动产情况', fields:[
          { key:'location', label:'坐落', type:'text', required:true, placeholder:'沈阳市XX区XX路XX号XX室' },
          { key:'unit_no', label:'不动产单元号', type:'text' },
          { key:'cert_no', label:'原不动产权属证书号', type:'text', required:true },
          { key:'area', label:'面积（㎡）', type:'text' },
          { key:'usage', label:'房屋用途', type:'text', placeholder:'住宅 / 商业 / 办公等' },
          { key:'land_usage', label:'土地用途', type:'text' },
          { key:'estate_type', label:'不动产类型', type:'select', options:['国有建设用地使用权及房屋所有权','房屋所有权','其他'] }
        ]},
        { title:'抵押情况', fields:[
          { key:'debt_amount', label:'被担保主债权数额（最高债权额，万元）', type:'text', required:true },
          { key:'debt_start', label:'债务履行期限（起）', type:'date' },
          { key:'debt_end', label:'债务履行期限（止）', type:'date' },
          { key:'guarantee_scope', label:'担保范围', type:'checks', options:['主债权','利息','违约金','损害赔偿金','实现抵押权的费用','其他（详见合同）'] },
          { key:'transfer_limit', label:'是否约定禁止或限制转让抵押不动产', type:'select', options:['否','是'] },
          { key:'property_list', label:'抵押物清单', type:'select', options:['无','有（详见抵押物清单）'] },
          { key:'contract_no', label:'主债权合同 / 抵押合同编号', type:'text' }
        ]},
        { title:'其他申请登记事项 / 备注', fields:[
          { key:'other_matters', label:'其他申请登记事项', type:'textarea' },
          { key:'remark', label:'备注', type:'textarea' }
        ]},
        { title:'声明事项', fields:[
          { key:'declare', label:'声明', type:'static', text:'1. 申请登记事项是申请人真实意思表示；2. 共有不动产应当共同申请，无本次申请以外的其他共有人；3. 所申请登记的不动产现状与权属证书记载一致；4. 对填写内容及提交材料的真实性负责，如有不实愿承担法律责任。' },
          { key:'right_micro', label:'抵押权人是否为小微企业', type:'select', options:['否','是'] },
          { key:'obligor_nonprofit', label:'抵押人是否为公益目的成立的非营利法人', type:'select', options:['否','是'] }
        ]},
        { title:'签章', fields:[
          { key:'sign_right', label:'抵押权人（签章）', type:'text', placeholder:'盖章 / 签字' },
          { key:'sign_obligor', label:'抵押人（签章）', type:'text', placeholder:'签字 / 盖章' },
          { key:'sign_agent', label:'代理人（签章）', type:'text' },
          { key:'sign_date', label:'日期', type:'date', today:true }
        ]}
      ]
    },
    {
      id:'mortgage_cancel', name:'不动产登记申请书（抵押权注销登记）', short:'抵押权注销登记申请书',
      desc:'解押用：抵押权人与抵押人共同申请，或抵押权人单方申请；材料齐全即时办结、不收费',
      docTitle:'不动产登记申请书', docSub:'（抵押权注销登记）', unit:'单位：平方米、万元',
      sections:[
        { title:'收件信息（窗口填写，可留空）', fields:[
          { key:'recv_no', label:'收件编号', type:'text', placeholder:'窗口填写' },
          { key:'recv_date', label:'收件日期', type:'date', today:true },
          { key:'recv_person', label:'收件人', type:'text', placeholder:'窗口填写' }
        ]},
        { title:'申请登记事由', fields:[
          { key:'reason', label:'登记事由', type:'static', text:'☑ 抵押权　☑ 注销登记' },
          { key:'cancel_reason', label:'注销原因', type:'select', required:true, options:['主债权消灭（贷款已结清）','抵押权人放弃抵押权','抵押权已实现','人民法院/仲裁委员会生效法律文书','其他'] },
          { key:'cancel_reason_other', label:'其他原因说明', type:'text' },
          { key:'apply_mode', label:'申请方式', type:'select', required:true, options:['抵押权人与抵押人共同申请','抵押权人单方申请','抵押人单方申请（持生效法律文书）'] }
        ]},
        { title:'抵押权人（银行 / 公积金中心）', fields:[
          { key:'right_name', label:'名称', type:'text', required:true, placeholder:'如：中国XX银行股份有限公司沈阳XX支行' },
          { key:'right_id_type', label:'证件种类', type:'select', options:['营业执照/统一社会信用代码','身份证','其他'] },
          { key:'right_id_no', label:'证件号', type:'text' },
          { key:'right_phone', label:'联系电话', type:'text' },
          { key:'right_agent', label:'经办人 / 代理人姓名', type:'text' },
          { key:'right_agent_phone', label:'经办人电话', type:'text' }
        ]},
        { title:'抵押人（产权人）', fields:[
          { key:'obligor_name', label:'姓名（名称）', type:'text', required:true },
          { key:'obligor_id_type', label:'证件种类', type:'select', options:['身份证','营业执照','其他'] },
          { key:'obligor_id_no', label:'证件号', type:'text', required:true },
          { key:'obligor_phone', label:'联系电话', type:'text' },
          { key:'obligor_agent', label:'代理人姓名', type:'text' }
        ]},
        { title:'不动产情况', fields:[
          { key:'location', label:'坐落', type:'text', required:true, placeholder:'沈阳市XX区XX路XX号XX室' },
          { key:'unit_no', label:'不动产单元号', type:'text' },
          { key:'cert_no', label:'不动产权证书号', type:'text', required:true },
          { key:'proof_no', label:'不动产登记证明号（原他项权证号）', type:'text', required:true },
          { key:'area', label:'面积（㎡）', type:'text' },
          { key:'usage', label:'用途', type:'text' }
        ]},
        { title:'原抵押情况', fields:[
          { key:'debt_amount', label:'被担保主债权数额（最高债权额，万元）', type:'text' },
          { key:'debt_start', label:'债务履行期限（起）', type:'date' },
          { key:'debt_end', label:'债务履行期限（止）', type:'date' }
        ]},
        { title:'询问记录', fields:[
          { key:'q_right_true', label:'权利人：申请登记事项是否为真实意思表示', type:'select', options:['是','否'] },
          { key:'q_obligor_true', label:'义务人：申请登记事项是否为真实意思表示', type:'select', options:['是','否'] },
          { key:'q_other', label:'其他需要询问的事项', type:'textarea' }
        ]},
        { title:'声明与签章', fields:[
          { key:'declare', label:'声明', type:'static', text:'本申请人对填写的上述内容、询问事项及提交的申请材料的真实性负责，同意办理该不动产抵押权的注销登记。如有不实，申请人愿承担法律责任。' },
          { key:'sign_right', label:'权利人（抵押权人签章）', type:'text', placeholder:'盖章 / 签字' },
          { key:'sign_obligor', label:'义务人（抵押人签章）', type:'text', placeholder:'签字 / 盖章' },
          { key:'sign_agent', label:'代理人（签章）', type:'text' },
          { key:'sign_date', label:'日期', type:'date', today:true }
        ]}
      ]
    },
    {
      id:'inquiry_record', name:'不动产登记询问记录', short:'询问记录',
      desc:'受理窗口询问用：真实意思表示、共有情况、现状一致性等，被询问人签名确认',
      docTitle:'不动产登记询问记录', docSub:'（抵押权登记 / 注销通用）', unit:'受理编号：________',
      sections:[
        { title:'基本信息', fields:[
          { key:'accept_no', label:'受理编号', type:'text', placeholder:'窗口填写' },
          { key:'inquirer', label:'询问人', type:'text', placeholder:'窗口工作人员' },
          { key:'asked_name', label:'被询问人', type:'text', required:true },
          { key:'asked_role', label:'身份', type:'select', options:['权利人（抵押权人）','义务人（抵押人）','代理人'] },
          { key:'inquiry_date', label:'询问日期', type:'date', today:true }
        ]},
        { title:'询问事项及回答', fields:[
          { key:'q1', label:'1. 申请登记事项是否为申请人的真实意思表示？', type:'select', required:true, options:['是','否'] },
          { key:'q2', label:'2. 申请登记的不动产是共有，还是单独所有？', type:'select', options:['单独所有','共有','不适用'] },
          { key:'q3', label:'3. 共有情况下是按份共有还是共同共有？', type:'select', options:['共同共有','按份共有','不适用'] },
          { key:'q4', label:'4. 按份共有的份额情况？', type:'text', placeholder:'共同共有人不填' },
          { key:'q5', label:'5. 不动产现状、坐落与提交材料是否一致？', type:'select', options:['是','否'] },
          { key:'q6', label:'6. 是否存在查封、抵押等限制情况或权属纠纷？', type:'select', options:['否','是'] },
          { key:'q7', label:'7. 其他需要询问的有关事项', type:'textarea' }
        ]},
        { title:'确认与签名', fields:[
          { key:'confirm', label:'确认', type:'static', text:'经被询问人确认，以上询问事项均回答真实、无误。' },
          { key:'sign_asked', label:'被询问人签名（签章）', type:'text', required:true },
          { key:'sign_date', label:'日期', type:'date', today:true }
        ]}
      ]
    },
    {
      id:'power_of_attorney', name:'授权委托书（不动产登记）', short:'授权委托书',
      desc:'委托他人办理抵押/解押/转移登记、领证、查询时使用；处分不动产的委托书建议公证',
      docTitle:'授权委托书', docSub:'（不动产登记专用）', unit:'',
      sections:[
        { title:'委托人', fields:[
          { key:'principal_name', label:'姓名（名称）', type:'text', required:true },
          { key:'principal_id_type', label:'身份证明类型', type:'select', options:['身份证','营业执照/统一社会信用代码','其他'] },
          { key:'principal_id_no', label:'证件号码', type:'text', required:true },
          { key:'principal_legal', label:'法定代表人（单位填写）', type:'text' },
          { key:'principal_addr', label:'联系地址', type:'text' },
          { key:'principal_phone', label:'电话', type:'text', required:true }
        ]},
        { title:'受托人', fields:[
          { key:'agent_name', label:'姓名（名称）', type:'text', required:true },
          { key:'agent_id_type', label:'身份证明类型', type:'select', options:['身份证','营业执照/统一社会信用代码','其他'] },
          { key:'agent_id_no', label:'证件号码', type:'text', required:true },
          { key:'agent_addr', label:'联系地址', type:'text' },
          { key:'agent_phone', label:'电话', type:'text' }
        ]},
        { title:'委托事项', fields:[
          { key:'location', label:'不动产坐落', type:'text', required:true, placeholder:'沈阳市XX区XX路XX号XX室' },
          { key:'matters', label:'委托办理事项', type:'checks', required:true, options:['办理抵押权首次登记','办理抵押权注销登记','办理不动产转移登记','领取不动产权证书/登记证明','查询不动产登记资料','签署相关文件','其他'] },
          { key:'matters_other', label:'其他事项', type:'text' },
          { key:'period_start', label:'委托期限（起）', type:'date', today:true },
          { key:'period_end', label:'委托期限（止）', type:'date' },
          { key:'re_entrust', label:'是否有转委托权', type:'select', options:['无','有'] }
        ]},
        { title:'声明与签章', fields:[
          { key:'declare', label:'声明', type:'static', text:'受托人在其权限范围内依法所作的一切行为，接受问询的行为及签署的一切文件，委托人均予以承认。' },
          { key:'sign_principal', label:'委托人签名（或盖章）', type:'text', required:true },
          { key:'sign_agent', label:'受托人签名（或盖章）', type:'text' },
          { key:'sign_date', label:'日期', type:'date', today:true }
        ]}
      ]
    }
  ]
};
