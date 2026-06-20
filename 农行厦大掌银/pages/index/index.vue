<template>
	<view class="container">
		<!-- 头部区域 - 厦门大学主题 -->
		<view class="header">
			<view class="xm-header">
				<image class="xm-logo" src="/static/logo.png" mode="aspectFit"></image>
				<text class="xm-title">农行厦大掌银</text>
			</view>
			
			<!-- 厦门大学风景图 -->
			<view class="xm-banner">
				<view class="xm-scenery">
					<text class="scenery-text">厦门大学</text>
				</view>
			</view>
		</view>
		
		<!-- 登录表单区域 -->
		<view class="login-section">
			<view class="login-form">
				<text class="form-title">用户登录</text>
				
				<view class="input-group">
					<view class="input-label">
						<text class="label">用户名</text>
					</view>
					<input type="text" v-model="userInfo.username" placeholder="请输入用户名" class="input"/>
				</view>
				
				<view class="input-group">
					<view class="input-label">
						<text class="label">学号</text>
					</view>
					<input type="text" v-model="userInfo.studentId" placeholder="请输入学号" class="input"/>
				</view>
				
				<view class="input-group">
					<view class="input-label">
						<text class="label">年级</text>
					</view>
					<picker mode="selector" :range="grades" :value="gradeIndex" @change="onGradeChange" class="picker">
						<view class="picker-content">
							{{userInfo.grade || '请选择年级'}}
						</view>
					</picker>
				</view>
				
				
				<view class="input-group">
					<view class="input-label">
						<text class="label">密码</text>
					</view>
					<input type="password" v-model="userInfo.password" placeholder="请输入密码" class="input"/>
				</view>
				
				<button class="login-btn" @click="login">登录</button>
				<!-- 测试页面按钮 -->
				<button class="test-btn" @click="goToTestPage" style="margin-top: 20rpx;">进入测试页面</button>
			</view>
		</view>
		
		<!-- 底部信息区域 -->
		<view class="footer">
			<text class="footer-text">中国农业银行 · 厦门大学专属服务</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				userInfo: {
					username: '',
					studentId: '',
					grade: '',
					password: ''
				},
				grades: ['2020级', '2021级', '2022级', '2023级', '2024级'],
				gradeIndex: 0
			}
		},
		onLoad() {

		},
		methods: {
			login() {
				// 简单的表单验证 - 为了测试简化验证
				if (!this.userInfo.username) {
					uni.showToast({
						title: '请输入用户名',
						icon: 'none'
					});
					return;
				}
					
				// 登录逻辑处理
				uni.showLoading({
					title: '登录中...'
				});
				
				// 这里应该是实际的登录请求，暂时用setTimeout模拟
				setTimeout(() => {
					uni.hideLoading();
					// 保存用户信息到本地存储
					uni.setStorageSync('userInfo', this.userInfo);
					// 登录成功后跳转到兴趣爱好选择页面
					uni.navigateTo({
						url: '/pages/index/hobbySelect'
					});
				}, 1500);
			},
			// 跳转到测试页面
			goToTestPage() {
				uni.navigateTo({
					url: '/pages/index/test'
				});
			},
			// 年级选择处理
			onGradeChange(e) {
				const index = e.detail.value;
				this.gradeIndex = index;
				this.userInfo.grade = this.grades[index];
			}
		}
	}
</script>

<style>
	/* 基础样式重置和滚动设置 */
	* {
		margin: 0;
		padding: 0;
	}
	
	page {
		overflow: auto;
		touch-action: pan-y;
		-webkit-overflow-scrolling: touch; /* 优化iOS设备上的滚动体验 */
		height: 100%;
		background-color: #f8f9fa;
	}
	
	/* 确保在不同设备上的兼容性 */
	view {
		box-sizing: border-box;
	}
	
	.container {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		background-color: #f8f9fa;
		overflow-y: auto;
		box-sizing: border-box;
		padding-bottom: 20rpx;
	}

	/* 头部区域样式 - 减小高度 */
	.header {
		width: 100%;
		background: linear-gradient(135deg, #1e88e5 0%, #2196f3 100%);
		color: white;
		padding: 10rpx 0 20rpx 0;
	}

	.xm-header {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 10rpx 0;
	}

	.xm-logo {
		height: 60rpx;
		width: 60rpx;
		margin-right: 15rpx;
	}

	.xm-title {
		font-size: 34rpx;
		font-weight: bold;
	}

	/* 厦门大学风景图区域 - 减小高度 */
	.xm-banner {
		display: flex;
		justify-content: center;
		margin-top: 10rpx;
	}

	.xm-scenery {
		height: 200rpx;
		width: 90%;
		background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4MCIgaGVpZ2h0PSI2NDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI1IiBoZWlnaHQ9IjUiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0wIDVMNSAwWk02IDRMNCA2Wk0tMSAxTDEgLTFaIiBzdHJva2U9IiMwMDAiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjxwYXRoIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxIiBkPSJNNjAwLDMwIEM0MDAgMzAgMzAwLDkwIDMwMCwxOTAgQzMwMCwyOTAgNDUwLDM0MCA2MDAsMzQwIEM3NTAsMzQwIDkwMCwyOTAgOTAwLDE5MCBDOTAwLDkwIDgwMCwzMCA2MDAsMzAiIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz48cGF0aCBkPSJNMjAwLDI1MCBDMTUwLDI1MCAxMDAsMzAgNjAwLDAgQzExNTAsMCAxMTAwLDI1MCAxMDAwLDI1MCBDMTAwMCwyNTAgMTAwMCwyNTAgMTAwMCwyNTAgIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==') no-repeat center;
		background-size: cover;
		border-radius: 10rpx;
		position: relative;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.1);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.scenery-text {
		color: white;
		font-size: 48rpx;
		font-weight: bold;
		text-shadow: 0 2rpx 8rpx rgba(0,0,0,0.3);
	}

	/* 登录表单区域 - 增强自适应调整 */
	.login-section {
		flex: 1;
		padding: 10rpx 20rpx;
		display: flex;
		justify-content: center;
		overflow-y: auto;
		min-height: 500rpx;
	}

	.login-form {
		width: 100%;
		max-width: 650rpx;
		background: white;
		border-radius: 16rpx;
		padding: 30rpx 30rpx;
		box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.08);
		margin-top: -40rpx;
		display: flex;
		flex-direction: column;
		overflow-y: auto;
		min-height: 400rpx;
	}

	.form-title {
		display: block;
		font-size: 40rpx;
		font-weight: bold;
		text-align: center;
		margin-bottom: 30rpx;
		margin-top: 5rpx;
		color: #333;
	}
	
	/* 增强响应式设计 - 适配各种小屏幕设备 */
	@media screen and (max-width: 320px) {
		/* 进一步减小头部高度 */
		.header {
			padding: 5rpx 0 15rpx 0;
		}
		
		.xm-header {
			padding: 5rpx 0;
		}
		
		.xm-logo {
			height: 50rpx;
			width: 50rpx;
		}
		
		.xm-title {
			font-size: 30rpx;
		}
		
		.xm-scenery {
			height: 180rpx;
		}
		
		.scenery-text {
			font-size: 42rpx;
		}
		
		.login-form {
			padding: 25rpx 20rpx;
			margin-top: -30rpx;
		}
		
		.form-title {
			font-size: 34rpx;
			margin-bottom: 25rpx;
		}
		
		.input-group {
			margin-bottom: 20rpx;
		}
		
		.label {
			font-size: 26rpx;
		}
		
		.input, 
		.select {
			height: 76rpx;
			font-size: 24rpx;
			padding: 0 18rpx;
		}
		
		.picker {
			height: 76rpx;
			padding: 0 18rpx;
		}
		
		.picker-content {
			font-size: 24rpx;
		}
		
		.login-btn {
			height: 86rpx;
			font-size: 28rpx;
			margin-top: 15rpx;
		}
	}
	
	/* 针对iPhone 5等超小屏幕的特殊优化 */
	@media screen and (max-width: 300px) {
		.xm-scenery {
			height: 160rpx;
		}
		
		.scenery-text {
			font-size: 38rpx;
		}
		
		.login-form {
			padding: 20rpx 15rpx;
			margin-top: -25rpx;
			padding-bottom: 40rpx;
		}
		
		.form-title {
			font-size: 32rpx;
			margin-bottom: 20rpx;
		}
		
		.input-group {
			margin-bottom: 18rpx;
		}
		
		.login-btn {
			height: 82rpx;
			font-size: 26rpx;
			margin-bottom: 25rpx;
		}
	}

	.input-group {
		margin-bottom: 25rpx;
	}

	.input-label {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 8rpx;
	}

	.label {
		font-size: 28rpx;
		color: #666;
	}

	.input,
	.select,
	.textarea {
		width: 100%;
		height: 80rpx;
		border: 1rpx solid #e0e0e0;
		border-radius: 12rpx;
		padding: 0 20rpx;
		box-sizing: border-box;
		font-size: 26rpx;
		background-color: #fafafa;
		transition: all 0.3s ease;
	}

	.input:focus,
	.select:focus,
	.textarea:focus {
		background-color: white;
		border-color: #2196f3;
		outline: none;
	}

	.textarea {
		height: 120rpx;
		padding: 12rpx 20rpx;
		resize: none;
	}

	/* 年级选择器样式 */
	.picker {
		width: 100%;
		height: 80rpx;
		border: 1rpx solid #e0e0e0;
		border-radius: 12rpx;
		background-color: #fafafa;
		display: flex;
		align-items: center;
		padding: 0 20rpx;
		box-sizing: border-box;
	}

	.picker-content {
		color: #666;
		font-size: 26rpx;
	}

	/* 登录按钮样式 */
	.login-btn {
		width: 100%;
		height: 90rpx;
		line-height: 90rpx;
		background: linear-gradient(135deg, #1e88e5 0%, #2196f3 100%);
		color: white;
		font-size: 32rpx;
		font-weight: bold;
		border-radius: 12rpx;
		margin-top: 20rpx;
		box-shadow: 0 4rpx 12rpx rgba(30, 136, 229, 0.3);
		transition: all 0.3s ease;
	}

	.login-btn:active {
		transform: scale(0.98);
		opacity: 0.9;
	}

	/* 测试页面按钮样式 */
	.test-btn {
		width: 100%;
		height: 90rpx;
		line-height: 90rpx;
		background: #f5f5f5;
		color: #666;
		font-size: 30rpx;
		border-radius: 12rpx;
		transition: all 0.3s ease;
	}

	.test-btn:active {
		background: #e0e0e0;
	}

	/* 底部信息样式 */
	.footer {
		text-align: center;
		padding: 20rpx;
		margin-top: auto;
	}

	.footer-text {
		font-size: 24rpx;
		color: #999;
	}
</style>
