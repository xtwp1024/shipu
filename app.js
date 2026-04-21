App({
  globalData: {
    userInfo: null,
    userType: null,
    weeklyRecipes: null,
    isLoggedIn: false
  },

  onLaunch: function () {
    this.checkLoginStatus();
  },

  checkLoginStatus: function () {
    const userInfo = wx.getStorageSync('userInfo');
    const userType = wx.getStorageSync('userType');
    const isLoggedIn = wx.getStorageSync('isLoggedIn');
    
    if (userInfo && isLoggedIn) {
      this.globalData.userInfo = userInfo;
      this.globalData.userType = userType;
      this.globalData.isLoggedIn = isLoggedIn;
    }
  },

  setUserInfo: function (userInfo) {
    this.globalData.userInfo = userInfo;
    wx.setStorageSync('userInfo', userInfo);
  },

  setUserType: function (userType) {
    this.globalData.userType = userType;
    wx.setStorageSync('userType', userType);
  },

  login: function () {
    this.globalData.isLoggedIn = true;
    wx.setStorageSync('isLoggedIn', true);
  },

  logout: function () {
    this.globalData.isLoggedIn = false;
    this.globalData.userInfo = null;
    this.globalData.userType = null;
    this.globalData.weeklyRecipes = null;
    wx.removeStorageSync('isLoggedIn');
    wx.removeStorageSync('userInfo');
    wx.removeStorageSync('userType');
    wx.removeStorageSync('weeklyRecipes');
  }
});
