const recipesData = {
  'weight-loss': {
    name: '减肥人群',
    meals: {
      breakfast: [
        { id: 'wl-bk-1', name: '燕麦粥配水果', description: '低GI燕麦搭配新鲜水果，营养均衡', calories: 350, protein: 12, carbs: 55, fat: 8, ingredients: ['燕麦50g', '牛奶200ml', '蓝莓50g', '香蕉50g'] },
        { id: 'wl-bk-2', name: '全麦三明治', description: '全麦面包搭配鸡蛋和蔬菜，低卡高蛋白', calories: 320, protein: 18, carbs: 35, fat: 10, ingredients: ['全麦面包2片', '鸡蛋1个', '番茄50g', '生菜30g'] },
        { id: 'wl-bk-3', name: '酸奶果蔬碗', description: '希腊酸奶搭配坚果和水果，高蛋白低热量', calories: 280, protein: 20, carbs: 30, fat: 8, ingredients: ['希腊酸奶150g', '草莓50g', '蓝莓30g', '坚果20g'] },
        { id: 'wl-bk-4', name: '杂粮豆浆配包子', description: '杂粮豆浆营养丰富，搭配全麦包子', calories: 300, protein: 15, carbs: 40, fat: 7, ingredients: ['杂粮豆浆250ml', '全麦包子2个', '水煮蛋1个'] },
        { id: 'wl-bk-5', name: '蔬菜鸡蛋饼', description: '鸡蛋搭配多种蔬菜，高蛋白低脂肪', calories: 290, protein: 22, carbs: 15, fat: 12, ingredients: ['鸡蛋2个', '菠菜50g', '胡萝卜30g', '香菇20g'] },
        { id: 'wl-bk-6', name: '紫薯银耳羹', description: '紫薯富含膳食纤维，银耳美容养颜', calories: 260, protein: 8, carbs: 50, fat: 3, ingredients: ['紫薯100g', '银耳20g', '红枣5颗', '枸杞10g'] },
        { id: 'wl-bk-7', name: '玉米胡萝卜粥', description: '粗粮搭配，营养丰富，易于消化', calories: 270, protein: 10, carbs: 48, fat: 4, ingredients: ['玉米50g', '胡萝卜50g', '大米30g', '鸡胸肉30g'] }
      ],
      lunch: [
        { id: 'wl-lu-1', name: '鸡胸肉蔬菜沙拉', description: '高蛋白低脂肪，营养均衡的减肥午餐', calories: 450, protein: 35, carbs: 25, fat: 18, ingredients: ['鸡胸肉120g', '生菜100g', '紫甘蓝50g', '番茄80g'] },
        { id: 'wl-lu-2', name: '清蒸鲈鱼配糙米饭', description: '低脂肪高蛋白，清蒸更健康', calories: 420, protein: 38, carbs: 35, fat: 10, ingredients: ['鲈鱼150g', '糙米50g', '西兰花100g', '胡萝卜50g'] },
        { id: 'wl-lu-3', name: '牛肉西兰花', description: '高蛋白补铁，搭配高纤维蔬菜', calories: 480, protein: 40, carbs: 20, fat: 22, ingredients: ['牛肉100g', '西兰花150g', '大蒜5g', '橄榄油10ml'] },
        { id: 'wl-lu-4', name: '虾仁时蔬炒', description: '低脂肪高蛋白，虾仁营养丰富', calories: 400, protein: 32, carbs: 30, fat: 15, ingredients: ['虾仁100g', '彩椒100g', '芦笋80g', '大蒜5g'] },
        { id: 'wl-lu-5', name: '番茄鸡蛋荞麦面', description: '低GI荞麦面，营养均衡', calories: 460, protein: 25, carbs: 55, fat: 12, ingredients: ['荞麦面80g', '番茄100g', '鸡蛋1个', '菠菜100g'] },
        { id: 'wl-lu-6', name: '豆腐蔬菜煲', description: '植物蛋白丰富，低卡高纤维', calories: 380, protein: 28, carbs: 35, fat: 10, ingredients: ['豆腐150g', '白菜100g', '金针菇50g', '香菇30g'] },
        { id: 'wl-lu-7', name: '烤鸡腿配藜麦沙拉', description: '去皮鸡腿低脂肪，藜麦营养全面', calories: 490, protein: 35, carbs: 40, fat: 18, ingredients: ['鸡腿120g', '藜麦50g', '彩椒50g', '黄瓜50g'] }
      ],
      dinner: [
        { id: 'wl-di-1', name: '蔬菜蛋白汤', description: '低热量高蛋白，晚餐轻食首选', calories: 280, protein: 25, carbs: 15, fat: 10, ingredients: ['鸡胸肉80g', '豆腐100g', '白菜100g', '金针菇50g'] },
        { id: 'wl-di-2', name: '蒸南瓜配蒸鱼', description: '低GI主食搭配高蛋白鱼肉', calories: 320, protein: 28, carbs: 25, fat: 12, ingredients: ['南瓜100g', '鳕鱼100g', '西兰花100g', '葱姜适量'] },
        { id: 'wl-di-3', name: '蔬菜鸡蛋卷', description: '低卡高蛋白，营养丰富', calories: 300, protein: 25, carbs: 12, fat: 15, ingredients: ['鸡蛋2个', '菠菜100g', '胡萝卜50g', '香菇30g'] },
        { id: 'wl-di-4', name: '虾仁冬瓜汤', description: '利尿消肿，低卡高蛋白', calories: 260, protein: 22, carbs: 10, fat: 12, ingredients: ['虾仁80g', '冬瓜150g', '紫菜5g', '鸡蛋1个'] },
        { id: 'wl-di-5', name: '清炒时蔬配杂粮粥', description: '高纤维低热量，晚餐轻松无负担', calories: 290, protein: 12, carbs: 40, fat: 8, ingredients: ['杂粮粥200ml', '油麦菜150g', '木耳20g', '百合20g'] },
        { id: 'wl-di-6', name: '鸡胸肉蔬菜卷', description: '高蛋白低脂肪，营养均衡', calories: 310, protein: 30, carbs: 15, fat: 14, ingredients: ['鸡胸肉100g', '生菜100g', '紫甘蓝50g', '黄瓜50g'] },
        { id: 'wl-di-7', name: '玉米胡萝卜排骨汤', description: '营养丰富，低油清淡', calories: 340, protein: 25, carbs: 25, fat: 15, ingredients: ['排骨80g', '玉米100g', '胡萝卜100g', '山药50g'] }
      ]
    }
  },
  'fitness': {
    name: '健身人群',
    meals: {
      breakfast: [
        { id: 'fit-bk-1', name: '蛋白燕麦碗', description: '高蛋白高碳水，训练日早餐首选', calories: 550, protein: 35, carbs: 70, fat: 12, ingredients: ['燕麦80g', '蛋白液150ml', '牛奶200ml', '香蕉100g'] },
        { id: 'fit-bk-2', name: '全麦鸡蛋三明治', description: '优质蛋白+复合碳水，营养均衡', calories: 520, protein: 32, carbs: 55, fat: 18, ingredients: ['全麦面包3片', '鸡蛋2个', '番茄80g', '生菜50g'] },
        { id: 'fit-bk-3', name: '希腊酸奶果昔', description: '快速吸收的蛋白质，适合训练后', calories: 480, protein: 40, carbs: 50, fat: 8, ingredients: ['希腊酸奶200g', '香蕉100g', '蛋白粉25g', '牛奶150ml'] },
        { id: 'fit-bk-4', name: '杂粮粥配水煮蛋', description: '复合碳水+优质蛋白，适合增肌', calories: 500, protein: 28, carbs: 65, fat: 10, ingredients: ['杂粮粥300ml', '鸡蛋2个', '全麦包子2个', '花生酱15g'] },
        { id: 'fit-bk-5', name: '牛肉蛋卷', description: '高蛋白质含量，促进肌肉合成', calories: 530, protein: 45, carbs: 25, fat: 22, ingredients: ['牛肉120g', '鸡蛋3个', '菠菜100g', '低脂奶酪30g'] },
        { id: 'fit-bk-6', name: '香蕉花生酱吐司', description: '高碳水高蛋白，快速补充能量', calories: 580, protein: 25, carbs: 75, fat: 20, ingredients: ['全麦面包3片', '香蕉120g', '花生酱30g', '蜂蜜15g'] },
        { id: 'fit-bk-7', name: '三文鱼牛油果沙拉', description: '优质蛋白+健康脂肪，营养丰富', calories: 520, protein: 35, carbs: 30, fat: 28, ingredients: ['三文鱼100g', '牛油果80g', '鸡蛋1个', '紫甘蓝50g'] }
      ],
      lunch: [
        { id: 'fit-lu-1', name: '鸡胸肉糙米饭', description: '增肌黄金组合，高蛋白高碳水', calories: 680, protein: 55, carbs: 70, fat: 18, ingredients: ['鸡胸肉180g', '糙米100g', '西兰花150g', '胡萝卜50g'] },
        { id: 'fit-lu-2', name: '牛肉土豆饭', description: '高蛋白高碳水，促进肌肉增长', calories: 720, protein: 50, carbs: 80, fat: 22, ingredients: ['牛肉150g', '土豆200g', '米饭100g', '洋葱50g'] },
        { id: 'fit-lu-3', name: '三文鱼藜麦沙拉', description: '优质蛋白+复合碳水，营养全面', calories: 650, protein: 45, carbs: 50, fat: 28, ingredients: ['三文鱼150g', '藜麦80g', '牛油果80g', '鸡蛋1个'] },
        { id: 'fit-lu-4', name: '虾仁意面', description: '高蛋白高碳水，快速吸收', calories: 700, protein: 42, carbs: 85, fat: 18, ingredients: ['意面100g', '虾仁150g', '西兰花150g', '大蒜10g'] },
        { id: 'fit-lu-5', name: '鸡腿蔬菜饭', description: '高蛋白高碳水，美味营养', calories: 690, protein: 48, carbs: 75, fat: 20, ingredients: ['鸡腿200g', '米饭100g', '芦笋150g', '彩椒100g'] },
        { id: 'fit-lu-6', name: '鸡蛋牛肉炒饭', description: '高蛋白高碳水，增肌必备', calories: 750, protein: 52, carbs: 80, fat: 25, ingredients: ['牛肉120g', '鸡蛋2个', '米饭120g', '洋葱50g'] },
        { id: 'fit-lu-7', name: '豆腐牛肉蔬菜煲', description: '双重蛋白质，营养丰富', calories: 620, protein: 55, carbs: 40, fat: 22, ingredients: ['牛肉100g', '豆腐150g', '白菜150g', '金针菇50g'] }
      ],
      dinner: [
        { id: 'fit-di-1', name: '清蒸龙利鱼配红薯', description: '低脂肪高蛋白，搭配优质碳水', calories: 580, protein: 45, carbs: 50, fat: 15, ingredients: ['龙利鱼180g', '红薯200g', '西兰花150g', '橄榄油10ml'] },
        { id: 'fit-di-2', name: '鸡胸肉蔬菜沙拉', description: '高蛋白低脂肪，晚餐增肌餐', calories: 520, protein: 48, carbs: 30, fat: 18, ingredients: ['鸡胸肉150g', '鸡蛋2个', '牛油果50g', '紫甘蓝100g'] },
        { id: 'fit-di-3', name: '牛肉西兰花配土豆', description: '高蛋白高碳水，增肌晚餐', calories: 600, protein: 45, carbs: 55, fat: 20, ingredients: ['牛肉120g', '西兰花200g', '土豆150g', '大蒜10g'] },
        { id: 'fit-di-4', name: '虾仁蛋白炒饭', description: '高蛋白低碳水，适合训练后', calories: 550, protein: 50, carbs: 40, fat: 18, ingredients: ['虾仁120g', '蛋白液200ml', '米饭80g', '青豆50g'] },
        { id: 'fit-di-5', name: '三文鱼芦笋', description: '优质蛋白+健康脂肪，营养均衡', calories: 580, protein: 40, carbs: 25, fat: 32, ingredients: ['三文鱼150g', '芦笋200g', '柠檬半个', '橄榄油20ml'] },
        { id: 'fit-di-6', name: '鸡腿糙米饭', description: '高蛋白高碳水，美味营养', calories: 620, protein: 42, carbs: 60, fat: 18, ingredients: ['鸡腿180g', '糙米80g', '彩椒100g', '洋葱50g'] },
        { id: 'fit-di-7', name: '豆腐鸡蛋蔬菜煲', description: '植物蛋白+动物蛋白，营养丰富', calories: 500, protein: 40, carbs: 35, fat: 15, ingredients: ['豆腐200g', '鸡蛋2个', '白菜150g', '金针菇50g'] }
      ]
    }
  },
  'pregnant': {
    name: '孕妇',
    meals: {
      breakfast: [
        { id: 'pr-bk-1', name: '核桃红枣小米粥', description: '营养丰富，富含叶酸和铁', calories: 420, protein: 12, carbs: 65, fat: 15, ingredients: ['小米50g', '核桃30g', '红枣8颗', '枸杞10g'] },
        { id: 'pr-bk-2', name: '鸡蛋蔬菜饼配牛奶', description: '高蛋白高钙，促进胎儿发育', calories: 450, protein: 25, carbs: 40, fat: 20, ingredients: ['鸡蛋2个', '胡萝卜50g', '菠菜50g', '香菇30g', '牛奶250ml'] },
        { id: 'pr-bk-3', name: '全麦三明治', description: '营养均衡，富含膳食纤维', calories: 480, protein: 22, carbs: 50, fat: 22, ingredients: ['全麦面包3片', '鸡蛋1个', '番茄80g', '生菜50g', '奶酪30g'] },
        { id: 'pr-bk-4', name: '山药红枣粥', description: '健脾养胃，营养丰富', calories: 400, protein: 10, carbs: 68, fat: 8, ingredients: ['山药100g', '红枣10颗', '大米30g', '小米30g'] },
        { id: 'pr-bk-5', name: '燕麦水果碗', description: '富含膳食纤维和维生素', calories: 420, protein: 15, carbs: 60, fat: 12, ingredients: ['燕麦60g', '牛奶250ml', '香蕉80g', '草莓50g', '蓝莓30g'] },
        { id: 'pr-bk-6', name: '南瓜小米粥配包子', description: '营养丰富，易于消化', calories: 430, protein: 15, carbs: 65, fat: 10, ingredients: ['南瓜100g', '小米50g', '全麦包子2个', '水煮蛋1个'] },
        { id: 'pr-bk-7', name: '杂粮豆浆配鸡蛋', description: '植物蛋白丰富，营养均衡', calories: 380, protein: 20, carbs: 45, fat: 12, ingredients: ['杂粮豆浆300ml', '全麦馒头1个', '鸡蛋1个', '苹果1个'] }
      ],
      lunch: [
        { id: 'pr-lu-1', name: '清蒸鲈鱼配米饭', description: '富含DHA，促进胎儿大脑发育', calories: 520, protein: 35, carbs: 50, fat: 18, ingredients: ['鲈鱼150g', '米饭100g', '西兰花150g', '胡萝卜50g'] },
        { id: 'pr-lu-2', name: '虾仁时蔬炒', description: '富含蛋白质和钙', calories: 480, protein: 30, carbs: 40, fat: 20, ingredients: ['虾仁120g', '芦笋150g', '彩椒100g', '大蒜5g'] },
        { id: 'pr-lu-3', name: '炖鸡汤配蔬菜', description: '营养丰富，滋补身体', calories: 550, protein: 40, carbs: 35, fat: 25, ingredients: ['鸡肉200g', '土豆100g', '胡萝卜50g', '玉米100g', '米饭80g'] },
        { id: 'pr-lu-4', name: '番茄牛腩', description: '富含铁和蛋白质，预防贫血', calories: 580, protein: 35, carbs: 45, fat: 28, ingredients: ['牛腩120g', '番茄200g', '土豆100g', '米饭100g'] },
        { id: 'pr-lu-5', name: '豆腐鲫鱼豆腐汤', description: '富含钙和蛋白质', calories: 450, protein: 35, carbs: 30, fat: 20, ingredients: ['鲫鱼150g', '豆腐150g', '金针菇50g', '米饭80g'] },
        { id: 'pr-lu-6', name: '蔬菜炒牛肉', description: '补铁补血，预防贫血', calories: 520, protein: 32, carbs: 40, fat: 25, ingredients: ['牛肉100g', '青椒100g', '洋葱50g', '胡萝卜50g', '米饭100g'] },
        { id: 'pr-lu-7', name: '虾仁蛋羹', description: '高蛋白易消化', calories: 480, protein: 30, carbs: 45, fat: 18, ingredients: ['虾仁80g', '鸡蛋2个', '米饭100g', '西兰花100g', '胡萝卜50g'] }
      ],
      dinner: [
        { id: 'pr-di-1', name: '瘦肉蔬菜粥', description: '营养丰富，易于消化', calories: 420, protein: 20, carbs: 55, fat: 12, ingredients: ['瘦肉80g', '大米50g', '胡萝卜50g', '青菜100g', '香菇30g'] },
        { id: 'pr-di-2', name: '蒸南瓜配蒸鱼', description: '营养均衡，低油健康', calories: 450, protein: 28, carbs: 45, fat: 15, ingredients: ['南瓜150g', '鳕鱼120g', '西兰花150g', '橄榄油10ml'] },
        { id: 'pr-di-3', name: '番茄鸡蛋面', description: '营养丰富，易于消化', calories: 480, protein: 20, carbs: 65, fat: 15, ingredients: ['面条100g', '番茄100g', '鸡蛋1个', '青菜100g', '木耳20g'] },
        { id: 'pr-di-4', name: '玉米排骨汤', description: '营养丰富，滋补身体', calories: 500, protein: 25, carbs: 40, fat: 22, ingredients: ['排骨100g', '玉米150g', '胡萝卜50g', '山药50g', '米饭60g'] },
        { id: 'pr-di-5', name: '蔬菜炒虾仁', description: '高蛋白低脂肪', calories: 420, protein: 28, carbs: 35, fat: 18, ingredients: ['虾仁100g', '西兰花150g', '彩椒50g', '米饭80g'] },
        { id: 'pr-di-6', name: '豆腐白菜煲', description: '营养丰富，清淡可口', calories: 380, protein: 22, carbs: 35, fat: 12, ingredients: ['豆腐150g', '白菜150g', '金针菇50g', '香菇30g', '米饭60g'] },
        { id: 'pr-di-7', name: '瘦肉炒时蔬', description: '营养均衡，易于消化', calories: 450, protein: 25, carbs: 40, fat: 18, ingredients: ['瘦肉80g', '芦笋150g', '胡萝卜50g', '米饭80g', '橄榄油10ml'] }
      ]
    }
  },
  'elderly': {
    name: '老人',
    meals: {
      breakfast: [
        { id: 'el-bk-1', name: '小米南瓜粥', description: '养胃健脾，易于消化', calories: 320, protein: 8, carbs: 58, fat: 6, ingredients: ['小米50g', '南瓜100g', '红枣5颗', '枸杞5g'] },
        { id: 'el-bk-2', name: '燕麦粥配鸡蛋', description: '营养丰富，易于吸收', calories: 350, protein: 15, carbs: 45, fat: 10, ingredients: ['燕麦50g', '牛奶200ml', '水煮蛋1个', '香蕉50g'] },
        { id: 'el-bk-3', name: '杂粮豆浆配馒头', description: '营养均衡，易于消化', calories: 320, protein: 12, carbs: 48, fat: 8, ingredients: ['杂粮豆浆250ml', '全麦馒头1个', '水煮蛋1个'] },
        { id: 'el-bk-4', name: '山药红枣粥', description: '健脾养胃，营养丰富', calories: 300, protein: 8, carbs: 55, fat: 5, ingredients: ['山药80g', '红枣6颗', '大米30g', '小米20g'] },
        { id: 'el-bk-5', name: '鸡蛋羹配面包', description: '软嫩可口，易于消化', calories: 330, protein: 15, carbs: 40, fat: 12, ingredients: ['鸡蛋2个', '牛奶100ml', '全麦面包2片', '花生酱10g'] },
        { id: 'el-bk-6', name: '银耳莲子粥', description: '滋阴润肺，营养丰富', calories: 280, protein: 6, carbs: 52, fat: 4, ingredients: ['银耳20g', '莲子30g', '红枣5颗', '大米20g', '冰糖5g'] },
        { id: 'el-bk-7', name: '玉米胡萝卜粥', description: '营养丰富，易于消化', calories: 290, protein: 8, carbs: 50, fat: 6, ingredients: ['玉米50g', '胡萝卜50g', '大米30g', '瘦肉30g'] }
      ],
      lunch: [
        { id: 'el-lu-1', name: '清蒸鲈鱼配软饭', description: '高蛋白低脂肪，易于消化', calories: 420, protein: 30, carbs: 40, fat: 15, ingredients: ['鲈鱼120g', '软米饭80g', '西兰花100g', '胡萝卜50g'] },
        { id: 'el-lu-2', name: '瘦肉蒸蛋配米饭', description: '软嫩可口，营养丰富', calories: 400, protein: 28, carbs: 35, fat: 14, ingredients: ['瘦肉60g', '鸡蛋2个', '软米饭80g', '青菜100g'] },
        { id: 'el-lu-3', name: '豆腐炖鱼', description: '高蛋白高钙，营养丰富', calories: 380, protein: 28, carbs: 25, fat: 18, ingredients: ['鲫鱼100g', '豆腐120g', '金针菇50g', '软米饭60g', '青菜100g'] },
        { id: 'el-lu-4', name: '鸡肉蔬菜粥', description: '营养丰富，易于消化', calories: 380, protein: 22, carbs: 45, fat: 10, ingredients: ['鸡肉80g', '大米50g', '胡萝卜50g', '青菜100g', '香菇30g'] },
        { id: 'el-lu-5', name: '虾仁豆腐', description: '高蛋白低脂肪，易于消化', calories: 360, protein: 25, carbs: 30, fat: 15, ingredients: ['虾仁80g', '豆腐120g', '西兰花100g', '软米饭60g'] },
        { id: 'el-lu-6', name: '瘦肉炒时蔬', description: '营养均衡，易于消化', calories: 390, protein: 20, carbs: 35, fat: 18, ingredients: ['瘦肉60g', '芦笋100g', '胡萝卜50g', '软米饭80g'] },
        { id: 'el-lu-7', name: '番茄鸡蛋面', description: '营养丰富，易于消化', calories: 400, protein: 18, carbs: 55, fat: 12, ingredients: ['面条80g', '番茄100g', '鸡蛋1个', '青菜100g', '木耳20g'] }
      ],
      dinner: [
        { id: 'el-di-1', name: '小米粥配包子', description: '清淡可口，易于消化', calories: 320, protein: 12, carbs: 50, fat: 8, ingredients: ['小米粥200ml', '全麦包子2个', '水煮蛋1个'] },
        { id: 'el-di-2', name: '蒸南瓜配清蒸蛋', description: '营养丰富，低油健康', calories: 300, protein: 15, carbs: 40, fat: 8, ingredients: ['南瓜120g', '鸡蛋2个', '西兰花100g'] },
        { id: 'el-di-3', name: '蔬菜瘦肉粥', description: '营养丰富，易于消化', calories: 340, protein: 18, carbs: 45, fat: 8, ingredients: ['瘦肉50g', '大米40g', '胡萝卜50g', '青菜100g', '香菇20g'] },
        { id: 'el-di-4', name: '豆腐白菜煲', description: '清淡可口，营养丰富', calories: 280, protein: 18, carbs: 25, fat: 10, ingredients: ['豆腐120g', '白菜150g', '金针菇50g', '香菇30g', '软米饭50g'] },
        { id: 'el-di-5', name: '虾仁蛋羹', description: '高蛋白易消化', calories: 320, protein: 22, carbs: 25, fat: 12, ingredients: ['虾仁60g', '鸡蛋2个', '软米饭50g', '西兰花100g'] },
        { id: 'el-di-6', name: '玉米胡萝卜排骨汤', description: '营养丰富，易于消化', calories: 350, protein: 20, carbs: 30, fat: 15, ingredients: ['排骨80g', '玉米100g', '胡萝卜50g', '山药50g', '软米饭50g'] },
        { id: 'el-di-7', name: '时蔬炒鸡蛋', description: '营养均衡，易于消化', calories: 300, protein: 15, carbs: 30, fat: 12, ingredients: ['鸡蛋2个', '芦笋100g', '胡萝卜50g', '软米饭60g'] }
      ]
    }
  },
  'children': {
    name: '儿童',
    meals: {
      breakfast: [
        { id: 'ch-bk-1', name: '小熊馒头配牛奶', description: '造型可爱，营养丰富', calories: 380, protein: 15, carbs: 50, fat: 12, ingredients: ['全麦馒头2个', '牛奶250ml', '水煮蛋1个', '苹果50g'] },
        { id: 'ch-bk-2', name: '鸡蛋蔬菜饼', description: '营养丰富，色香味俱全', calories: 400, protein: 20, carbs: 35, fat: 18, ingredients: ['鸡蛋2个', '胡萝卜30g', '菠菜30g', '面粉30g', '牛奶100ml', '草莓50g'] },
        { id: 'ch-bk-3', name: '水果酸奶杯', description: '酸甜可口，营养丰富', calories: 350, protein: 18, carbs: 45, fat: 10, ingredients: ['酸奶200g', '香蕉80g', '草莓50g', '蓝莓30g', '燕麦30g', '坚果20g'] },
        { id: 'ch-bk-4', name: '南瓜小米粥', description: '香甜可口，易于消化', calories: 320, protein: 8, carbs: 55, fat: 6, ingredients: ['南瓜80g', '小米40g', '红枣5颗', '牛奶150ml', '鸡蛋1个'] },
        { id: 'ch-bk-5', name: '彩虹三明治', description: '色彩鲜艳，营养丰富', calories: 420, protein: 18, carbs: 45, fat: 18, ingredients: ['全麦面包3片', '鸡蛋1个', '番茄50g', '生菜30g', '奶酪30g', '牛油果30g', '牛奶200ml'] },
        { id: 'ch-bk-6', name: '香蕉牛奶燕麦粥', description: '香甜可口，营养丰富', calories: 380, protein: 12, carbs: 55, fat: 10, ingredients: ['燕麦50g', '牛奶250ml', '香蕉100g', '草莓50g', '蜂蜜10g'] },
        { id: 'ch-bk-7', name: '彩色水饺', description: '造型可爱，营养丰富', calories: 400, protein: 18, carbs: 50, fat: 12, ingredients: ['彩色水饺10个', '牛奶200ml', '苹果50g'] }
      ],
      lunch: [
        { id: 'ch-lu-1', name: '虾仁蛋炒饭', description: '营养丰富，美味可口', calories: 480, protein: 25, carbs: 55, fat: 18, ingredients: ['虾仁80g', '鸡蛋1个', '米饭100g', '青豆30g', '胡萝卜30g', '玉米30g'] },
        { id: 'ch-lu-2', name: '番茄牛肉意面', description: '营养丰富，美味可口', calories: 500, protein: 25, carbs: 60, fat: 18, ingredients: ['意面80g', '牛肉80g', '番茄100g', '洋葱30g', '胡萝卜30g', '奶酪20g'] },
        { id: 'ch-lu-3', name: '清蒸鳕鱼配米饭', description: '营养丰富，易于消化', calories: 450, protein: 30, carbs: 40, fat: 15, ingredients: ['鳕鱼100g', '米饭80g', '西兰花100g', '胡萝卜50g', '玉米30g'] },
        { id: 'ch-lu-4', name: '鸡肉蔬菜饭团', description: '造型可爱，营养丰富', calories: 480, protein: 22, carbs: 55, fat: 18, ingredients: ['鸡肉80g', '米饭100g', '胡萝卜30g', '玉米30g', '青豆30g', '海苔适量'] },
        { id: 'ch-lu-5', name: '彩色水饺配汤', description: '营养丰富，易于消化', calories: 460, protein: 20, carbs: 55, fat: 12, ingredients: ['彩色水饺12个', '紫菜蛋花汤1碗', '番茄50g'] },
        { id: 'ch-lu-6', name: '牛肉蔬菜粥', description: '营养丰富，易于消化', calories: 420, protein: 22, carbs: 50, fat: 12, ingredients: ['牛肉60g', '大米50g', '胡萝卜50g', '青菜100g', '香菇30g'] },
        { id: 'ch-lu-7', name: '虾仁豆腐蒸蛋', description: '高蛋白易消化', calories: 400, protein: 28, carbs: 30, fat: 18, ingredients: ['虾仁60g', '豆腐80g', '鸡蛋2个', '米饭80g', '西兰花100g'] }
      ],
      dinner: [
        { id: 'ch-di-1', name: '番茄鸡蛋面', description: '营养丰富，易于消化', calories: 420, protein: 18, carbs: 55, fat: 12, ingredients: ['面条80g', '番茄100g', '鸡蛋1个', '青菜100g', '木耳20g'] },
        { id: 'ch-di-2', name: '瘦肉蔬菜粥', description: '营养丰富，易于消化', calories: 380, protein: 18, carbs: 50, fat: 10, ingredients: ['瘦肉50g', '大米40g', '胡萝卜50g', '青菜100g', '香菇20g'] },
        { id: 'ch-di-3', name: '南瓜蒸肉配米饭', description: '香甜可口，营养丰富', calories: 450, protein: 22, carbs: 45, fat: 18, ingredients: ['南瓜100g', '瘦肉80g', '米饭80g', '西兰花100g'] },
        { id: 'ch-di-4', name: '虾仁蔬菜炒饭', description: '营养丰富，美味可口', calories: 440, protein: 20, carbs: 50, fat: 15, ingredients: ['虾仁50g', '米饭80g', '鸡蛋1个', '青豆30g', '胡萝卜30g', '玉米30g'] },
        { id: 'ch-di-5', name: '豆腐白菜煲', description: '清淡可口，营养丰富', calories: 350, protein: 18, carbs: 35, fat: 12, ingredients: ['豆腐100g', '白菜150g', '金针菇50g', '香菇30g', '米饭60g'] },
        { id: 'ch-di-6', name: '鸡肉蔬菜包', description: '造型可爱，营养丰富', calories: 420, protein: 20, carbs: 50, fat: 12, ingredients: ['包子3个', '小米粥200ml', '水煮蛋1个'] },
        { id: 'ch-di-7', name: '番茄牛肉粥', description: '营养丰富，易于消化', calories: 400, protein: 20, carbs: 50, fat: 12, ingredients: ['牛肉50g', '番茄100g', '大米40g', '胡萝卜30g', '青菜100g'] }
      ]
    }
  },
  'diabetes': {
    name: '糖尿病患者',
    meals: {
      breakfast: [
        { id: 'di-bk-1', name: '燕麦杂粮粥', description: '低GI，富含膳食纤维', calories: 320, protein: 12, carbs: 45, fat: 8, ingredients: ['燕麦30g', '荞麦20g', '黑米20g', '牛奶200ml', '水煮蛋1个'] },
        { id: 'di-bk-2', name: '全麦鸡蛋三明治', description: '低GI，营养均衡', calories: 350, protein: 20, carbs: 35, fat: 15, ingredients: ['全麦面包2片', '鸡蛋1个', '番茄80g', '生菜50g', '低脂奶酪20g'] },
        { id: 'di-bk-3', name: '蔬菜鸡蛋饼', description: '低碳水，高蛋白', calories: 300, protein: 22, carbs: 15, fat: 15, ingredients: ['鸡蛋2个', '菠菜100g', '胡萝卜50g', '香菇30g', '低脂牛奶50ml'] },
        { id: 'di-bk-4', name: '无糖豆浆配包子', description: '植物蛋白，低GI', calories: 320, protein: 18, carbs: 40, fat: 10, ingredients: ['无糖豆浆250ml', '全麦包子2个', '水煮蛋1个'] },
        { id: 'di-bk-5', name: '希腊酸奶配坚果', description: '高蛋白，低碳水', calories: 280, protein: 20, carbs: 20, fat: 12, ingredients: ['无糖希腊酸奶150g', '坚果30g', '蓝莓30g', '奇亚籽10g'] },
        { id: 'di-bk-6', name: '玉米小米粥', description: '低GI，营养丰富', calories: 300, protein: 10, carbs: 48, fat: 6, ingredients: ['玉米50g', '小米30g', '山药50g', '水煮蛋1个'] },
        { id: 'di-bk-7', name: '蔬菜沙拉配鸡蛋', description: '低碳水，高纤维', calories: 280, protein: 18, carbs: 18, fat: 14, ingredients: ['生菜100g', '紫甘蓝50g', '番茄80g', '黄瓜50g', '鸡蛋1个', '橄榄油10ml'] }
      ],
      lunch: [
        { id: 'di-lu-1', name: '清蒸鲈鱼配糙米饭', description: '低GI，高蛋白', calories: 420, protein: 35, carbs: 35, fat: 12, ingredients: ['鲈鱼120g', '糙米60g', '西兰花150g', '胡萝卜50g'] },
        { id: 'di-lu-2', name: '鸡胸肉蔬菜沙拉', description: '低碳水，高蛋白', calories: 380, protein: 35, carbs: 20, fat: 18, ingredients: ['鸡胸肉120g', '生菜100g', '紫甘蓝50g', '番茄80g', '黄瓜50g', '牛油果30g', '橄榄油10ml'] },
        { id: 'di-lu-3', name: '牛肉西兰花', description: '高蛋白，低碳水', calories: 400, protein: 35, carbs: 15, fat: 22, ingredients: ['牛肉100g', '西兰花200g', '大蒜5g', '橄榄油10ml'] },
        { id: 'di-lu-4', name: '虾仁时蔬炒', description: '高蛋白，低碳水', calories: 360, protein: 30, carbs: 20, fat: 18, ingredients: ['虾仁100g', '芦笋150g', '彩椒100g', '大蒜5g', '橄榄油10ml'] },
        { id: 'di-lu-5', name: '番茄鸡蛋荞麦面', description: '低GI，营养均衡', calories: 420, protein: 22, carbs: 45, fat: 12, ingredients: ['荞麦面60g', '番茄100g', '鸡蛋1个', '菠菜100g', '香菇30g'] },
        { id: 'di-lu-6', name: '豆腐蔬菜煲', description: '植物蛋白，低碳水', calories: 350, protein: 25, carbs: 25, fat: 12, ingredients: ['豆腐150g', '白菜150g', '金针菇50g', '香菇50g', '鸡蛋1个'] },
        { id: 'di-lu-7', name: '鸡腿蔬菜配红薯', description: '低GI，高蛋白', calories: 430, protein: 32, carbs: 30, fat: 18, ingredients: ['鸡腿120g', '红薯100g', '彩椒100g', '芦笋100g', '橄榄油10ml'] }
      ],
      dinner: [
        { id: 'di-di-1', name: '清蒸鳕鱼配蔬菜', description: '高蛋白，低碳水', calories: 320, protein: 30, carbs: 15, fat: 15, ingredients: ['鳕鱼100g', '西兰花150g', '胡萝卜50g', '橄榄油10ml'] },
        { id: 'di-di-2', name: '蔬菜蛋白汤', description: '低热量，高蛋白', calories: 280, protein: 25, carbs: 12, fat: 12, ingredients: ['鸡胸肉80g', '豆腐100g', '白菜100g', '金针菇50g', '鸡蛋1个'] },
        { id: 'di-di-3', name: '虾仁冬瓜汤', description: '利尿消肿，低热量', calories: 260, protein: 22, carbs: 10, fat: 12, ingredients: ['虾仁80g', '冬瓜150g', '紫菜5g', '鸡蛋1个'] },
        { id: 'di-di-4', name: '清炒时蔬配杂粮粥', description: '高纤维，低GI', calories: 300, protein: 10, carbs: 35, fat: 8, ingredients: ['杂粮粥150ml', '油麦菜150g', '木耳20g', '百合20g', '橄榄油5ml'] },
        { id: 'di-di-5', name: '鸡胸肉蔬菜卷', description: '高蛋白，低碳水', calories: 300, protein: 28, carbs: 12, fat: 14, ingredients: ['鸡胸肉100g', '生菜100g', '紫甘蓝50g', '黄瓜50g', '低脂沙拉酱10g'] },
        { id: 'di-di-6', name: '番茄牛肉蔬菜煲', description: '高蛋白，低碳水', calories: 320, protein: 28, carbs: 15, fat: 15, ingredients: ['牛肉80g', '番茄100g', '白菜100g', '金针菇50g', '香菇50g'] },
        { id: 'di-di-7', name: '豆腐鸡蛋汤', description: '植物蛋白，低热量', calories: 260, protein: 22, carbs: 12, fat: 12, ingredients: ['豆腐120g', '鸡蛋2个', '紫菜5g', '青菜100g'] }
      ]
    }
  },
  'vegetarian': {
    name: '素食者',
    meals: {
      breakfast: [
        { id: 'vg-bk-1', name: '燕麦水果粥', description: '素食友好，营养丰富', calories: 350, protein: 12, carbs: 55, fat: 8, ingredients: ['燕麦50g', '豆浆250ml', '香蕉80g', '蓝莓50g', '坚果30g'] },
        { id: 'vg-bk-2', name: '全麦蔬菜三明治', description: '素食友好，营养均衡', calories: 380, protein: 15, carbs: 45, fat: 15, ingredients: ['全麦面包3片', '牛油果80g', '番茄80g', '生菜50g', '紫甘蓝50g', '豆腐30g'] },
        { id: 'vg-bk-3', name: '豆腐蔬菜饼', description: '植物蛋白，营养丰富', calories: 320, protein: 18, carbs: 30, fat: 15, ingredients: ['豆腐100g', '胡萝卜50g', '香菇30g', '面粉30g', '豆浆100ml'] },
        { id: 'vg-bk-4', name: '杂粮豆浆配包子', description: '素食友好，营养丰富', calories: 350, protein: 15, carbs: 50, fat: 10, ingredients: ['杂粮豆浆300ml', '素菜包子2个', '水煮蛋1个'] },
        { id: 'vg-bk-5', name: '水果坚果燕麦碗', description: '素食友好，营养丰富', calories: 360, protein: 12, carbs: 55, fat: 12, ingredients: ['燕麦50g', '豆浆200ml', '香蕉80g', '草莓50g', '坚果30g', '奇亚籽10g'] },
        { id: 'vg-bk-6', name: '南瓜小米粥', description: '素食友好，营养丰富', calories: 330, protein: 8, carbs: 58, fat: 6, ingredients: ['南瓜100g', '小米50g', '红枣6颗', '枸杞10g', '豆浆200ml'] },
        { id: 'vg-bk-7', name: '蔬菜沙拉配坚果', description: '素食友好，营养丰富', calories: 300, protein: 12, carbs: 25, fat: 18, ingredients: ['生菜100g', '紫甘蓝50g', '番茄80g', '黄瓜50g', '牛油果50g', '坚果30g', '橄榄油10ml'] }
      ],
      lunch: [
        { id: 'vg-lu-1', name: '豆腐西兰花配糙米饭', description: '植物蛋白丰富，营养均衡', calories: 420, protein: 25, carbs: 45, fat: 18, ingredients: ['豆腐150g', '西兰花150g', '糙米60g', '胡萝卜50g', '橄榄油10ml'] },
        { id: 'vg-lu-2', name: '藜麦蔬菜沙拉', description: '全谷物+蔬菜，营养全面', calories: 380, protein: 18, carbs: 40, fat: 18, ingredients: ['藜麦60g', '彩椒100g', '黄瓜50g', '番茄80g', '牛油果50g', '坚果30g', '橄榄油10ml'] },
        { id: 'vg-lu-3', name: '香菇青菜豆腐煲', description: '素食友好，营养丰富', calories: 350, protein: 22, carbs: 35, fat: 15, ingredients: ['豆腐150g', '香菇50g', '青菜150g', '金针菇50g', '胡萝卜50g'] },
        { id: 'vg-lu-4', name: '蔬菜意面', description: '素食友好，营养丰富', calories: 450, protein: 15, carbs: 65, fat: 15, ingredients: ['意面80g', '番茄150g', '西兰花100g', '蘑菇50g', '橄榄30g', '橄榄油15ml'] },
        { id: 'vg-lu-5', name: '素炒三丝配米饭', description: '素食友好，营养丰富', calories: 400, protein: 12, carbs: 55, fat: 15, ingredients: ['土豆100g', '胡萝卜100g', '青椒100g', '米饭80g', '橄榄油10ml'] },
        { id: 'vg-lu-6', name: '腰果西芹百合', description: '素食友好，营养丰富', calories: 380, protein: 15, carbs: 35, fat: 22, ingredients: ['西芹150g', '腰果50g', '百合30g', '胡萝卜50g', '米饭80g', '橄榄油10ml'] },
        { id: 'vg-lu-7', name: '蔬菜炒豆腐配红薯', description: '素食友好，营养丰富', calories: 420, protein: 20, carbs: 50, fat: 18, ingredients: ['豆腐120g', '彩椒100g', '芦笋100g', '红薯150g', '橄榄油10ml'] }
      ],
      dinner: [
        { id: 'vg-di-1', name: '番茄豆腐汤', description: '素食友好，营养丰富', calories: 280, protein: 18, carbs: 20, fat: 12, ingredients: ['番茄150g', '豆腐120g', '金针菇50g', '青菜100g', '鸡蛋1个'] },
        { id: 'vg-di-2', name: '蒸南瓜配蔬菜沙拉', description: '素食友好，营养丰富', calories: 300, protein: 10, carbs: 45, fat: 10, ingredients: ['南瓜150g', '生菜100g', '番茄50g', '黄瓜50g', '牛油果30g', '橄榄油10ml'] },
        { id: 'vg-di-3', name: '蔬菜菌菇粥', description: '素食友好，营养丰富', calories: 320, protein: 12, carbs: 50, fat: 8, ingredients: ['大米40g', '香菇30g', '平菇30g', '青菜100g', '胡萝卜50g'] },
        { id: 'vg-di-4', name: '清炒时蔬配杂粮粥', description: '素食友好，营养丰富', calories: 280, protein: 10, carbs: 40, fat: 8, ingredients: ['杂粮粥200ml', '油麦菜150g', '木耳20g', '百合20g', '橄榄油5ml'] },
        { id: 'vg-di-5', name: '豆腐鸡蛋羹', description: '素食友好，营养丰富', calories: 260, protein: 20, carbs: 10, fat: 15, ingredients: ['豆腐120g', '鸡蛋2个', '葱花适量', '紫菜5g'] },
        { id: 'vg-di-6', name: '玉米蔬菜汤', description: '素食友好，营养丰富', calories: 280, protein: 10, carbs: 40, fat: 10, ingredients: ['玉米150g', '胡萝卜100g', '土豆100g', '青菜100g', '橄榄油10ml'] },
        { id: 'vg-di-7', name: '清炒芦笋配山药', description: '素食友好，营养丰富', calories: 300, protein: 8, carbs: 45, fat: 10, ingredients: ['芦笋150g', '山药150g', '胡萝卜50g', '橄榄油10ml'] }
      ]
    }
  }
};

const getRecipesByUserType = (userTypeId) => {
  return recipesData[userTypeId] || null;
};

const getWeeklyRecipes = (userTypeId) => {
  const recipeData = getRecipesByUserType(userTypeId);
  if (!recipeData) return null;

  const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const weeklyRecipes = [];

  for (let i = 0; i < 7; i++) {
    const dayRecipes = {
      day: weekDays[i],
      dayIndex: i + 1,
      breakfast: recipeData.meals.breakfast[i % recipeData.meals.breakfast.length],
      lunch: recipeData.meals.lunch[i % recipeData.meals.lunch.length],
      dinner: recipeData.meals.dinner[i % recipeData.meals.dinner.length]
    };
    weeklyRecipes.push(dayRecipes);
  }

  return weeklyRecipes;
};

const getRecipeById = (recipeId) => {
  for (const userType in recipesData) {
    const meals = recipesData[userType].meals;
    for (const mealType in meals) {
      const recipes = meals[mealType];
      for (const recipe of recipes) {
        if (recipe.id === recipeId) {
          return recipe;
        }
      }
    }
  }
  return null;
};

module.exports = {
  recipesData,
  getRecipesByUserType,
  getWeeklyRecipes,
  getRecipeById
};
