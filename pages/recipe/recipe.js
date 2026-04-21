const app = getApp();
const util = require('../../utils/util.js');
const { getUserTypeById } = require('../../data/userTypes.js');
const { recipesData, getRecipeById } = require('../../data/recipes.js');

Page({
  data: {
    isLoggedIn: false,
    userType: '',
    userTypeName: '',
    searchKeyword: '',
    selectedMeal: 'all',
    recipeList: [],
    filteredList: []
  },

  onLoad: function(options) {
    this.initPage();
  },

  onShow: function() {
    this.initPage();
  },

  initPage: function() {
    const isLoggedIn = app.globalData.isLoggedIn;
    const userType = app.globalData.userType;

    this.setData({
      isLoggedIn: isLoggedIn,
      userType: userType
    });

    if (userType) {
      const userTypeInfo = getUserTypeById(userType);
      if (userTypeInfo) {
        this.setData({
          userTypeName: userTypeInfo.name
        });
      }
      this.loadRecipes();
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

  loadRecipes: function() {
    const { userType } = this.data;
    if (!userType || !recipesData[userType]) {
      return;
    }

    const meals = recipesData[userType].meals;
    let recipeList = [];

    const mealTypes = ['breakfast', 'lunch', 'dinner'];
    mealTypes.forEach(mealType => {
      if (meals[mealType]) {
        meals[mealType].forEach(recipe => {
          recipeList.push({
            ...recipe,
            mealType: mealType
          });
        });
      }
    });

    this.setData({
      recipeList: recipeList,
      filteredList: recipeList
    });
  },

  onSearchInput: function(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },

  onSearch: function() {
    this.filterRecipes();
  },

  onClearSearch: function() {
    this.setData({
      searchKeyword: ''
    });
    this.filterRecipes();
  },

  onSelectMeal: function(e) {
    const mealType = e.currentTarget.dataset.meal;
    this.setData({
      selectedMeal: mealType
    });
    this.filterRecipes();
  },

  filterRecipes: function() {
    const { recipeList, searchKeyword, selectedMeal } = this.data;
    
    let filteredList = [...recipeList];

    if (selectedMeal !== 'all') {
      filteredList = filteredList.filter(recipe => recipe.mealType === selectedMeal);
    }

    if (searchKeyword && searchKeyword.trim() !== '') {
      const keyword = searchKeyword.trim().toLowerCase();
      filteredList = filteredList.filter(recipe => {
        return recipe.name.toLowerCase().includes(keyword) ||
               recipe.description.toLowerCase().includes(keyword) ||
               (recipe.ingredients && recipe.ingredients.some(ing => ing.toLowerCase().includes(keyword)));
      });
    }

    this.setData({
      filteredList: filteredList
    });
  },

  onChangeType: function() {
    wx.navigateTo({
      url: '/pages/user-type/user-type'
    });
  },

  onLogin: function() {
    wx.redirectTo({
      url: '/pages/login/login'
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
