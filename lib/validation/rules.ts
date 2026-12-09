export const personalField = /child(name|id|photo)|student(name|id|photo)|participant(id|name)|phonenum|email|telephone|mobile|birth(date|day)|dateofbirth|school(name|id)|class(name|id)|guardian|contact|portrait|face(photo|image)|voicerecording|raw(responses|records)|individual(records|data)|姓名|出生日期|学校|班级|电话|联系方式|住址|儿童照片|面部照片|录音|个体记录/i;

export const forbiddenText = [
  {
    pattern: /教育价值(?:总?分|排名)|综合(?:象似性|指标|教育价值)(?:总?分|得分)|(?:跨(?:年龄组|量表|任务|版本)|混合(?:年龄组|量表|版本))(?:的)?(?:合并|汇总|平均|评分|得分)|越高越好/,
    message: "各指标按原口径独立记录，请移除合分、跨口径汇总或未确认的优劣解释",
  },
  {
    pattern: /历史演变|演变谱系|演化谱系|进化链|演变(?:为|自|成)|演化(?:为|自|成)|源自[\u4e00-\u9fff]{0,8}(?:甲骨文|东巴文|简体字|简体汉字)/,
    message: "一期仅录入概念、对象、语义对应或形态关联",
  },
  {
    pattern: /诊断(?:为|结果|结论)|(?:患有|疑似|确诊|筛查出)[^，。；]{0,16}(?:障碍|疾病|自闭症|多动症)|[\u4e00-\u9fff]*(?:发展|发育|学习)障碍(?:风险|倾向|判定)|智力水平/,
    message: "公开演示仅提供教育支持建议",
  },
];
