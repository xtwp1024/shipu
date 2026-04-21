const userTypes = [
  {
    id: 'weight-loss',
    name: '减肥人群',
    description: '低热量、高纤维、营养均衡，帮助健康减重',
    icon: 'weight-loss',
    color: '#ff6b35',
    tags: ['低热量', '高纤维', '低脂肪'],
    dietaryGuidelines: {
      calories: '每天摄入1200-1500千卡',
      protein: '每天50-60g蛋白质',
      carbs: '控制碳水摄入，选择低GI食物',
      fat: '选择健康脂肪，如橄榄油、坚果',
      tips: [
        '每天多喝水，至少2000ml',
        '少吃多餐，避免暴饮暴食',
        '多吃蔬菜，增加饱腹感',
        '控制晚餐摄入量'
      ]
    }
  },
  {
    id: 'fitness',
    name: '健身人群',
    description: '高蛋白、高碳水，满足肌肉增长需求',
    icon: 'fitness',
    color: '#43a047',
    tags: ['高蛋白', '高碳水', '增肌'],
    dietaryGuidelines: {
      calories: '每天摄入2000-3000千卡（根据训练强度）',
      protein: '每公斤体重1.6-2.2g蛋白质',
      carbs: '训练前后补充碳水化合物',
      fat: '适量健康脂肪，促进激素合成',
      tips: [
        '训练后30分钟内补充蛋白质',
        '合理分配三餐营养',
        '保证充足睡眠，促进恢复',
        '训练日适当增加碳水摄入'
      ]
    }
  },
  {
    id: 'pregnant',
    name: '孕妇',
    description: '营养全面，富含叶酸、钙、铁等营养素',
    icon: 'pregnant',
    color: '#e91e63',
    tags: ['营养全面', '高钙', '高铁'],
    dietaryGuidelines: {
      calories: '孕中期每天增加300千卡，孕晚期每天增加450千卡',
      protein: '每天增加15-25g蛋白质',
      carbs: '选择复杂碳水化合物',
      fat: '适量健康脂肪，促进胎儿发育',
      tips: [
        '补充叶酸，预防胎儿神经管缺陷',
        '多吃含铁食物，预防贫血',
        '增加钙摄入，促进胎儿骨骼发育',
        '避免生冷、辛辣刺激性食物'
      ]
    }
  },
  {
    id: 'elderly',
    name: '老人',
    description: '易消化、高钙、低脂肪，适合老年人肠胃',
    icon: 'elderly',
    color: '#795548',
    tags: ['易消化', '高钙', '低脂肪'],
    dietaryGuidelines: {
      calories: '根据活动量适当调整，一般1500-2000千卡',
      protein: '保证优质蛋白质摄入',
      carbs: '选择复杂碳水，控制精制糖',
      fat: '低脂肪，选择不饱和脂肪酸',
      tips: [
        '食物要软烂，易于咀嚼和消化',
        '少量多餐，每天5-6餐',
        '多补钙，预防骨质疏松',
        '多喝水，预防便秘'
      ]
    }
  },
  {
    id: 'children',
    name: '儿童',
    description: '营养丰富、色香味俱全，促进生长发育',
    icon: 'children',
    color: '#2196f3',
    tags: ['营养丰富', '易消化', '促进发育'],
    dietaryGuidelines: {
      calories: '根据年龄和活动量，每天1200-2000千卡',
      protein: '充足蛋白质，促进生长发育',
      carbs: '提供能量，选择复杂碳水',
      fat: '适量健康脂肪，促进大脑发育',
      tips: [
        '食物多样化，培养不挑食习惯',
        '色香味俱全，增加食欲',
        '补充维生素和矿物质',
        '限制零食和甜食摄入'
      ]
    }
  },
  {
    id: 'diabetes',
    name: '糖尿病患者',
    description: '低GI、控制碳水，稳定血糖水平',
    icon: 'diabetes',
    color: '#9c27b0',
    tags: ['低GI', '控糖', '高纤维'],
    dietaryGuidelines: {
      calories: '根据体重和活动量，每天1500-2000千卡',
      protein: '适量蛋白质，15-20%热量来源',
      carbs: '选择低GI食物，控制碳水摄入',
      fat: '限制饱和脂肪和胆固醇',
      tips: [
        '选择低GI食物，稳定血糖',
        '定时定量，规律饮食',
        '控制碳水摄入，多吃蔬菜',
        '避免甜食和精制糖'
      ]
    }
  },
  {
    id: 'vegetarian',
    name: '素食者',
    description: '全素食或蛋奶素，营养均衡搭配',
    icon: 'vegetarian',
    color: '#009688',
    tags: ['素食', '植物蛋白', '高纤维'],
    dietaryGuidelines: {
      calories: '根据活动量，每天1500-2500千卡',
      protein: '多种植物蛋白组合，保证氨基酸完整',
      carbs: '全谷物、豆类、薯类',
      fat: '选择植物性脂肪',
      tips: [
        '多种蛋白质食物搭配，提高营养价值',
        '补充维生素B12，可通过营养补充剂',
        '注意铁、锌、钙的吸收',
        '多吃新鲜水果和蔬菜'
      ]
    }
  }
];

const getUserTypeById = (id) => {
  return userTypes.find(type => type.id === id);
};

module.exports = {
  userTypes,
  getUserTypeById
};
