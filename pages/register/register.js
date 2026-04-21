const app = getApp();
const util = require('../../utils/util.js');

Page({
  data: {
    phone: '',
    code: '',
    password: '',
    confirmPassword: '',
    agreed: false,
    loading: false,
    countdown: 0
  },

  onLoad: function(options) {
    
  },

  onPhoneInput: function(e) {
    this.setData({
      phone: e.detail.value
    });
  },

  onCodeInput: function(e) {
    this.setData({
      code: e.detail.value
    });
  },

  onPasswordInput: function(e) {
    this.setData({
      password: e.detail.value
    });
  },

  onConfirmPasswordInput: function(e) {
    this.setData({
      confirmPassword: e.detail.value
    });
  },

  onToggleAgreement: function() {
    this.setData({
      agreed: !this.data.agreed
    });
  },

  onSendCode: function() {
    const { phone, countdown } = this.data;

    if (countdown > 0) {
      return;
    }

    if (!phone || phone.trim() === '') {
      util.showToast('请输入手机号');
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      util.showToast('请输入正确的手机号');
      return;
    }

    this.setData({ countdown: 60 });
    util.showToast('验证码已发送', 'success');

    const timer = setInterval(() => {
      if (this.data.countdown <= 1) {
        clearInterval(timer);
        this.setData({ countdown: 0 });
        return;
      }
      this.setData({
        countdown: this.data.countdown - 1
      });
    }, 1000);
  },

  onRegister: function() {
    const { phone, code, password, confirmPassword, agreed } = this.data;

    if (!phone || phone.trim() === '') {
      util.showToast('请输入手机号');
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      util.showToast('请输入正确的手机号');
      return;
    }

    if (!code || code.trim() === '') {
      util.showToast('请输入验证码');
      return;
    }

    if (code.length !== 6) {
      util.showToast('验证码为6位数字');
      return;
    }

    if (!password || password.trim() === '') {
      util.showToast('请设置密码');
      return;
    }

    if (password.length < 6 || password.length > 16) {
      util.showToast('密码长度为6-16位');
      return;
    }

    if (!confirmPassword || confirmPassword.trim() === '') {
      util.showToast('请确认密码');
      return;
    }

    if (password !== confirmPassword) {
      util.showToast('两次密码输入不一致');
      return;
    }

    if (!agreed) {
      util.showToast('请先同意用户协议和隐私政策');
      return;
    }

    this.setData({ loading: true });
    util.showLoading('注册中...');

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

      util.showToast('注册成功', 'success');

      setTimeout(() => {
        wx.redirectTo({
          url: '/pages/user-type/user-type'
        });
      }, 1500);
    }, 1500);
  },

  onBack: function() {
    wx.navigateBack();
  },

  onLogin: function() {
    wx.navigateBack();
  },

  onUserAgreement: function() {
    util.showToast('功能开发中');
  },

  onPrivacyPolicy: function() {
    util.showToast('功能开发中');
  }
});
