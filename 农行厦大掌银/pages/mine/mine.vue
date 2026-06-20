<template>
	<view class="mine-container">
		<!-- 顶部用户信息区域 -->
		<view class="user-info-section">
			<view class="user-avatar" @click="editProfile">
				<image :src="userAvatar" mode="aspectFill"></image>
			</view>
			<view class="user-details">
				<view class="user-name">{{userInfo.name || '未登录'}}</view>
				<view class="user-id">{{userInfo.studentId || '请先登录'}}</view>
			</view>
			<view class="edit-profile-btn" @click="editProfile">
				<text>编辑资料</text>
			</view>
		</view>
		
		<!-- 账户信息卡片 -->
		<view class="account-card" @click="viewAccountDetail">
			<view class="card-header">
				<text class="card-title">校园卡</text>
				<text class="card-arrow">></text>
			</view>
			<view class="card-body">
				<view class="balance-info">
					<text class="balance-label">余额</text>
					<text class="balance-amount">{{accountInfo.balance || '¥ 0.00'}}</text>
				</view>
			</view>
		</view>
		
		<!-- 功能列表 -->
		<view class="function-list">
			<!-- 我的服务 -->
			<view class="function-section">
				<view class="section-title">
					<text>我的服务</text>
				</view>
				<view class="function-item" @click="viewMyOrders">
					<view class="item-icon">
						<text class="icon">📝</text>
					</view>
					<text class="item-name">我的订单</text>
					<text class="item-arrow">></text>
				</view>
				<view class="function-item" @click="viewMyCoupons">
					<view class="item-icon">
						<text class="icon">🎫</text>
					</view>
					<text class="item-name">我的优惠券</text>
					<text class="item-arrow">></text>
				</view>
				<view class="function-item" @click="viewMyFeedback">
					<view class="item-icon">
						<text class="icon">💬</text>
					</view>
					<text class="item-name">我的反馈</text>
					<text class="item-arrow">></text>
				</view>
			</view>
			
			<!-- 账户设置 -->
			<view class="function-section">
				<view class="section-title">
					<text>账户设置</text>
				</view>
				<view class="function-item" @click="viewSecuritySettings">
					<view class="item-icon">
						<text class="icon">🔒</text>
					</view>
					<text class="item-name">安全设置</text>
					<text class="item-arrow">></text>
				</view>
				<view class="function-item" @click="viewPrivacySettings">
					<view class="item-icon">
						<text class="icon">🔐</text>
					</view>
					<text class="item-name">隐私设置</text>
					<text class="item-arrow">></text>
				</view>
				<view class="function-item" @click="viewAboutUs">
					<view class="item-icon">
						<text class="icon">ℹ️</text>
					</view>
					<text class="item-name">关于我们</text>
					<text class="item-arrow">></text>
				</view>
			</view>
		</view>
		
		<!-- 退出登录按钮 -->
		<view class="logout-btn" @click="logout">
			<text>退出登录</text>
		</view>
		
		<!-- 底部信息 -->
		<view class="footer-info">
			<text>中国农业银行·厦门大学专属服务</text>
			<text class="version">v1.0.0</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				userAvatar: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMjAwIDIwMCI+PGNpcmNsZSBjeD0iMTAwIiBjeT0iNjAiIHI9IjQwIiBmaWxsPSIjMjRjN2U5Ii8+PHBhdGggZD0iTTIwIDgwIEMyMCAxMjAgNDAgMTYwIDgwIDE4MCBDMTIwIDE2MCAxNDAgMTIwIDE0MCA4MCBDMTQwIDQwIDEyMCAyMCA4MCAwIEM0MCAyMCAyMCA0MCAyMCA4MCIgZmlsbD0iIzE1ODI3OSIgZmlsbC1vcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNNzAgMjAgTDEzMCAyMCIgc3Ryb2tlPSIjMjRjN2U5IiBzdHJva2Utd2lkdGg9IjIiLz48cGF0aCBkPSJNTAwIDU1IEM1MCA2MCA1NSA2NSA2MCA2NSBDNjUgNjUgNzAgNjAgNzAgNTUgQzcwIDUwIDY1IDQ1IDYwIDQ1IEM1NSA0NSA1MCA1MCA1MCA1NSIgc3Ryb2tlPSIjMjRjN2U5IiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9InVybCgjZ3JpZCkiLz48cGF0aCBkPSJNMTQwIDU1IEMxNDAgNjAgMTQ1IDY1IDE1MCA2NSBDMTU1IDY1IDE2MCA2MCAxNjAgNTUgQzE2MCA1MCAxNTUgNDUgMTUwIDQ1IEMxNDUgNDUgMTQwIDUwIDE0MCA1NSIgc3Ryb2tlPSIjMjRjN2U5IiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9InVybCgjZ3JpZCkiLz48dGV4dCB4PSIxMDAiIHk9IjE0MCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzMzIiBmb250LXNpemUtY2VpZm89Im1pZGRsZSIgZmlsbC1vcGFjaXR5PSIwLjUiI+W+heW5tzwvdGV4dD48L3N2Zz4=',
				userInfo: {
					name: '',
					studentId: '',
					grade: '',
					hobbies: ''
				},
				accountInfo: {
					balance: '¥ 128.50',
					cardNumber: '1234****5678'
				}
			};
		},
		onShow() {
		// 从本地存储中获取用户信息
		const userInfo = uni.getStorageSync('userInfo');
		if (userInfo) {
			// 检查是否为字符串，如果是则进行JSON.parse
			if (typeof userInfo === 'string') {
				try {
					this.userInfo = JSON.parse(userInfo);
				} catch (e) {
					console.error('JSON解析错误:', e);
					this.userInfo = {};
				}
			} else {
				// 如果已经是对象，则直接使用
				this.userInfo = userInfo;
			}
		}
	},
		methods: {
			// 编辑个人资料
			editProfile() {
				if (!this.userInfo.name) {
					uni.showToast({
						title: '请先登录',
						icon: 'none'
					});
					uni.navigateTo({
						url: '/pages/index/simpleLogin'
					});
				} else {
					uni.showToast({
						title: '个人资料功能开发中',
						icon: 'none'
					});
				}
			},
			// 查看账户详情
			viewAccountDetail() {
				if (!this.userInfo.name) {
					uni.showToast({
						title: '请先登录',
						icon: 'none'
					});
					uni.navigateTo({
						url: '/pages/index/simpleLogin'
					});
				} else {
					uni.showToast({
						title: '账户详情功能开发中',
						icon: 'none'
					});
				}
			},
			// 查看我的订单
			viewMyOrders() {
				this.checkLoginAndShowMessage('我的订单功能开发中');
			},
			// 查看我的优惠券
			viewMyCoupons() {
				this.checkLoginAndShowMessage('我的优惠券功能开发中');
			},
			// 查看我的反馈
			viewMyFeedback() {
				this.checkLoginAndShowMessage('我的反馈功能开发中');
			},
			// 查看安全设置
			viewSecuritySettings() {
				this.checkLoginAndShowMessage('安全设置功能开发中');
			},
			// 查看隐私设置
			viewPrivacySettings() {
				this.checkLoginAndShowMessage('隐私设置功能开发中');
			},
			// 查看关于我们
			viewAboutUs() {
				uni.showToast({
					title: '关于我们功能开发中',
					icon: 'none'
				});
			},
			// 检查登录状态并显示消息
			checkLoginAndShowMessage(message) {
				if (!this.userInfo.name) {
					uni.showToast({
						title: '请先登录',
						icon: 'none'
					});
					uni.navigateTo({
						url: '/pages/index/simpleLogin'
					});
				} else {
					uni.showToast({
						title: message,
						icon: 'none'
					});
				}
			},
			// 退出登录
			logout() {
				uni.showModal({
					title: '确认退出登录',
					content: '退出后需要重新登录才能使用完整功能',
					confirmText: '确认',
					cancelText: '取消',
					success: (res) => {
						if (res.confirm) {
							// 清除本地存储的用户信息
							uni.removeStorageSync('userInfo');
							// 重置用户信息
							this.userInfo = {
								name: '',
								studentId: '',
								grade: '',
								hobbies: ''
							};
							// 跳转到登录页面
					uni.navigateTo({
						url: '/pages/index/simpleLogin'
					});
						}
					}
				});
			}
		}
	};
</script>

<style>
	.mine-container {
		padding: 0;
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	/* 用户信息区域样式 */
	.user-info-section {
		display: flex;
		align-items: center;
		padding: 40rpx;
		background-color: #1e88e5;
		color: white;
	}

	.user-avatar {
		width: 140rpx;
		height: 140rpx;
		border-radius: 50%;
		overflow: hidden;
		border: 4rpx solid rgba(255, 255, 255, 0.3);
	}

	.user-avatar image {
		width: 100%;
		height: 100%;
	}

	.user-details {
		flex: 1;
		margin-left: 30rpx;
	}

	.user-name {
		font-size: 36rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
	}

	.user-id {
		font-size: 28rpx;
		opacity: 0.8;
	}

	.edit-profile-btn {
		padding: 10rpx 20rpx;
		border: 2rpx solid rgba(255, 255, 255, 0.5);
		border-radius: 20rpx;
	}

	.edit-profile-btn text {
		font-size: 26rpx;
		opacity: 0.9;
	}

	/* 账户信息卡片样式 */
	.account-card {
		margin: 20rpx;
		background-color: white;
		border-radius: 16rpx;
		padding: 30rpx;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.card-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.card-arrow {
		font-size: 28rpx;
		color: #999;
	}

	.card-body {
		padding-top: 20rpx;
	}

	.balance-info {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.balance-label {
		font-size: 28rpx;
		color: #666;
	}

	.balance-amount {
		font-size: 40rpx;
		font-weight: bold;
		color: #1e88e5;
	}

	/* 功能列表样式 */
	.function-list {
		margin: 20rpx;
		background-color: white;
		border-radius: 16rpx;
		overflow: hidden;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.function-section {
		margin-bottom: 10rpx;
	}

	.section-title {
		padding: 30rpx 30rpx 20rpx;
	}

	.section-title text {
		font-size: 26rpx;
		color: #999;
	}

	.function-item {
		display: flex;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.function-item:last-child {
		border-bottom: none;
	}

	.item-icon {
		width: 60rpx;
		height: 60rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 30rpx;
	}

	.icon {
		font-size: 40rpx;
	}

	.item-name {
		flex: 1;
		font-size: 30rpx;
		color: #333;
	}

	.item-arrow {
		font-size: 28rpx;
		color: #999;
	}

	/* 退出登录按钮样式 */
	.logout-btn {
		margin: 20rpx;
		padding: 30rpx;
		background-color: white;
		border-radius: 16rpx;
		text-align: center;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.logout-btn text {
		font-size: 32rpx;
		color: #ff5252;
		font-weight: 500;
	}

	/* 底部信息样式 */
	.footer-info {
		margin-top: 40rpx;
		padding: 30rpx;
		text-align: center;
	}

	.footer-info text {
		display: block;
		font-size: 24rpx;
		color: #999;
		margin-bottom: 10rpx;
	}

	.version {
		font-size: 22rpx !important;
	}
</style>