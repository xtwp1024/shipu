const app = getApp();
const util = require('../../utils/util.js');
const { getUserTypeById } = require('../../data/userTypes.js');
const { getWeeklyRecipes } = require('../../data/recipes.js');

Page({
  data: {
    isLoggedIn: false,
    userInfo: null,
    userType: '',
    userTypeName: '',
    weeklyRecipes: null,
    currentDayRecipes: null,
    selectedDayIndex: 0,
    startDate: '',
    endDate: ''
  },

  onLoad: function(options) {
    this.initPage();
  },

  onShow: function() {
    this.initPage();
  },

  initPage: function() {
    const isLoggedIn = app.globalData.isLoggedIn;
    const userInfo = app.globalData.userInfo;
    const userType = app.globalData.userType;

    this.setData({
      isLoggedIn: isLoggedIn,
      userInfo: userInfo,
      userType: userType
    });

    if (userType) {
      const userTypeInfo = getUserTypeById(userType);
      if (userTypeInfo) {
        this.setData({
          userTypeName: userTypeInfo.name
        });
      }
    }

    if (isLoggedIn && userType) {
      const savedRecipes = wx.getStorageSync('weeklyRecipes');
      if (savedRecipes) {
        this.setWeeklyRecipes(savedRecipes);
      }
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

  getMealIcon: function(mealType) {
    const iconMap = {
      'breakfast': '🌅',
      'lunch': '☀️',
      'dinner': '🌙'
    };
    return iconMap[mealType] || '🍽️';
  },

  getMealTitle: function(mealType) {
    const titleMap = {
      'breakfast': '早餐',
      'lunch': '午餐',
      'dinner': '晚餐'
    };
    return titleMap[mealType] || '美食';
  },

  onLogin: function() {
    wx.redirectTo({
      url: '/pages/login/login'
    });
  },

  onSettings: function() {
    util.showToast('设置功能开发中');
  },

  onGenerateRecipes: function() {
    const { userType } = this.data;
    
    if (!userType) {
      wx.navigateTo({
        url: '/pages/user-type/user-type'
      });
      return;
    }

    util.showLoading('正在生成菜谱...');

    setTimeout(() => {
      const weeklyRecipes = getWeeklyRecipes(userType);
      
      if (weeklyRecipes) {
        this.setWeeklyRecipes(weeklyRecipes);
        wx.setStorageSync('weeklyRecipes', weeklyRecipes);
        util.hideLoading();
        util.showToast('生成成功', 'success');
      } else {
        util.hideLoading();
        util.showToast('生成失败，请重试');
      }
    }, 1000);
  },

  setWeeklyRecipes: function(weeklyRecipes) {
    const weekDates = util.getWeekDates();
    const startDate = weekDates[0].date;
    const endDate = weekDates[6].date;

    this.setData({
      weeklyRecipes: weeklyRecipes,
      selectedDayIndex: 0,
      currentDayRecipes: weeklyRecipes[0],
      startDate: startDate,
      endDate: endDate
    });
  },

  onChangeType: function() {
    wx.navigateTo({
      url: '/pages/user-type/user-type'
    });
  },

  onRefresh: function() {
    this.onGenerateRecipes();
  },

  onSelectDay: function(e) {
    const index = e.currentTarget.dataset.index;
    const { weeklyRecipes } = this.data;

    this.setData({
      selectedDayIndex: index,
      currentDayRecipes: weeklyRecipes[index]
    });
  },

  onViewRecipe: function(e) {
    const recipe = e.currentTarget.dataset.recipe;
    if (!recipe) return;

    wx.navigateTo({
      url: `/pages/recipe-detail/recipe-detail?id=${recipe.id}`
    });
  }
});
