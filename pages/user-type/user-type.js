const app = getApp();
const util = require('../../utils/util.js');
const { userTypes, getUserTypeById } = require('../../data/userTypes.js');

Page({
  data: {
    userTypes: userTypes,
    selectedType: '',
    currentGuidelines: null
  },

  onLoad: function(options) {
    const savedUserType = app.globalData.userType;
    if (savedUserType) {
      this.setData({
        selectedType: savedUserType
      });
      this.updateGuidelines(savedUserType);
    }
  },

  getTypeIcon: function(typeId) {
    const iconMap = {
      'weight-loss': '🏃',
      'fitness': '💪',
      'pregnant': '🤰',
      'elderly': '👴',
      'children': '👶',
      'diabetes': '💉',
      'vegetarian': '🥬'
    };
    return iconMap[typeId] || '🍽️';
  },

  onSelectType: function(e) {
    const typeId = e.currentTarget.dataset.type;
    this.setData({
      selectedType: typeId
    });
    this.updateGuidelines(typeId);
  },

  updateGuidelines: function(typeId) {
    const userType = getUserTypeById(typeId);
    if (userType && userType.dietaryGuidelines) {
      this.setData({
        currentGuidelines: userType.dietaryGuidelines
      });
    }
  },

  onConfirm: function() {
    const { selectedType } = this.data;
    
    if (!selectedType) {
      util.showToast('请先选择人群类型');
      return;
    }

    util.showLoading('正在生成菜谱...');

    const userType = getUserTypeById(selectedType);
    
    app.setUserType(selectedType);
    app.globalData.userTypeInfo = userType;

    setTimeout(() => {
      util.hideLoading();
      wx.switchTab({
        url: '/pages/index/index'
      });
    }, 1000);
  },

  onSkip: function() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
});
