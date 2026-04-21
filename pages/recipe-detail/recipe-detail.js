const app = getApp();
const util = require('../../utils/util.js');
const { getRecipeById } = require('../../data/recipes.js');

Page({
  data: {
    recipe: null,
    hasSteps: false,
    hasDetailedNutrients: false
  },

  onLoad: function(options) {
    const recipeId = options.id;
    if (recipeId) {
      this.loadRecipeDetail(recipeId);
    }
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

  getNutritionPercent: function(value, type) {
    const maxValues = {
      calories: 800,
      protein: 60,
      carbs: 100,
      fat: 40
    };
    const max = maxValues[type] || 100;
    const percent = (value / max) * 100;
    return Math.min(percent, 100);
  },

  loadRecipeDetail: function(recipeId) {
    util.showLoading('加载中...');

    setTimeout(() => {
      const recipe = getRecipeById(recipeId);
      
      if (recipe) {
        this.setData({
          recipe: recipe
        });
      }
      
      util.hideLoading();
    }, 500);
  },

  onFavorite: function() {
    util.showToast('收藏成功', 'success');
  },

  onShare: function() {
    util.showToast('分享功能开发中');
  },

  onAddToPlan: function() {
    util.showToast('已加入计划', 'success');
  },

  onShareAppMessage: function() {
    const { recipe } = this.data;
    return {
      title: recipe ? `推荐：${recipe.name}` : '一周菜谱 - 智能调配健康饮食',
      path: '/pages/index/index'
    };
  }
});
