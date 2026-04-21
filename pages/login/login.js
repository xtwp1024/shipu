const app = getApp();
const util = require('../../utils/util.js');

Page({
  data: {
    phone: '',
    password: '',
    loading: false
  },

  onLoad: function(options) {
    this.checkLoginStatus();
  },

  onShow: function() {
    this.checkLoginStatus();
  },

  checkLoginStatus: function() {
    if (app.globalData.isLoggedIn) {
      if (app.globalData.userType) {
        wx.switchTab({
          url: '/pages/index/index'
        });
      } else {
        wx.redirectTo({
          url: '/pages/user-type/user-type'
        });
      }
    }
  },

  onPhoneInput: function(e) {
    this.setData({
      phone: e.detail.value
    });
  },

  onPasswordInput: function(e) {
    this.setData({
      password: e.detail.value
    });
  },

  onLogin: function() {
    const { phone, password } = this.data;

    if (!phone || phone.trim() === '') {
      util.showToast('请输入手机号或邮箱');
      return;
    }

    if (!password || password.trim() === '') {
      util.showToast('请输入密码');
      return;
    }

    if (password.length < 6) {
      util.showToast('密码长度不能少于6位');
      return;
    }

    this.setData({ loading: true });
    util.showLoading('登录中...');

    setTimeout(() => {
      util.hideLoading();
      this.setData({ loading: false });

      const userInfo = {
        id: util.generateUniqueId(),
        phone: phone,
        nickname: '美食爱好者',
        avatar: '',
        createTime: util.formatTime(new Date())
      };

      app.setUserInfo(userInfo);
      app.login();

      util.showToast('登录成功', 'success');

      setTimeout(() => {
        wx.redirectTo({
          url: '/pages/user-type/user-type'
        });
      }, 1500);
    }, 1500);
  },

  onWechatLogin: function() {
    this.setData({ loading: true });
    util.showLoading('微信登录中...');

    setTimeout(() => {
      util.hideLoading();
      this.setData({ loading: false });

      const userInfo = {
        id: util.generateUniqueId(),
        phone: '',
        nickname: '微信用户',
        avatar: '',
        createTime: util.formatTime(new Date())
      };

      app.setUserInfo(userInfo);
      app.login();

      util.showToast('登录成功', 'success');

      setTimeout(() => {
        wx.redirectTo({
          url: '/pages/user-type/user-type'
        });
      }, 1500);
    }, 1500);
  },

  onRegister: function() {
    wx.navigateTo({
      url: '/pages/register/register'
    });
  },

  onForgotPassword: function() {
    util.showToast('功能开发中');
  }
});
