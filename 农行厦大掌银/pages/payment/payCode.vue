<template>
	<view class="pay-code-container">
		<!-- 顶部导航栏 -->
		<view class="nav-bar">
			<text class="nav-title">付款</text>
			<view class="nav-actions">
				<text class="nav-action" @click="toggleLight">💡</text>
				<text class="nav-action" @click="showMore">⋯</text>
			</view>
		</view>

		<!-- 付款码区域 -->
		<view class="pay-code-section">
			<!-- 支付方式选择 -->
			<view class="payment-method">
				<text class="method-text">农业银行</text>
				<text class="change-icon">▼</text>
			</view>

			<!-- 二维码区域 -->
			<view class="qrcode-container">
				<!-- 模拟二维码，使用SVG -->
				<svg class="qrcode" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
					<rect width="200" height="200" fill="white"/>
					<!-- 模拟二维码图案 -->
					<g fill="black">
						<rect x="20" y="20" width="60" height="60"/>
						<rect x="120" y="20" width="60" height="60"/>
						<rect x="20" y="120" width="60" height="60"/>
						<rect x="120" y="120" width="40" height="40"/>
						<rect x="160" y="120" width="20" height="20"/>
						<rect x="160" y="140" width="20" height="20"/>
						<rect x="80" y="80" width="40" height="40" fill="white" stroke="black" stroke-width="2"/>
						<rect x="85" y="85" width="30" height="30" fill="black"/>
						<rect x="95" y="95" width="10" height="10" fill="white"/>
						<!-- 随机点 -->
						<rect x="40" y="80" width="10" height="10"/>
						<rect x="140" y="80" width="10" height="10"/>
						<rect x="80" y="40" width="10" height="10"/>
						<rect x="80" y="140" width="10" height="10"/>
					</g>
				</svg>

				<!-- 条形码 -->
				<view class="barcode">
					<svg viewBox="0 0 300 50" xmlns="http://www.w3.org/2000/svg">
						<rect width="300" height="50" fill="white"/>
						<g fill="black">
							<rect x="30" y="10" width="4" height="30"/>
							<rect x="38" y="10" width="2" height="30"/>
							<rect x="44" y="10" width="6" height="30"/>
							<rect x="54" y="10" width="2" height="30"/>
							<rect x="58" y="10" width="4" height="30"/>
							<rect x="66" y="10" width="6" height="30"/>
							<rect x="76" y="10" width="2" height="30"/>
							<rect x="80" y="10" width="4" height="30"/>
							<rect x="88" y="10" width="2" height="30"/>
							<rect x="92" y="10" width="6" height="30"/>
							<rect x="102" y="10" width="4" height="30"/>
							<rect x="110" y="10" width="2" height="30"/>
							<rect x="114" y="10" width="6" height="30"/>
							<rect x="124" y="10" width="2" height="30"/>
							<rect x="128" y="10" width="4" height="30"/>
							<rect x="136" y="10" width="6" height="30"/>
							<rect x="146" y="10" width="2" height="30"/>
							<rect x="150" y="10" width="4" height="30"/>
							<rect x="158" y="10" width="2" height="30"/>
							<rect x="162" y="10" width="6" height="30"/>
							<rect x="172" y="10" width="4" height="30"/>
							<rect x="180" y="10" width="2" height="30"/>
							<rect x="184" y="10" width="6" height="30"/>
							<rect x="194" y="10" width="2" height="30"/>
							<rect x="198" y="10" width="4" height="30"/>
							<rect x="206" y="10" width="6" height="30"/>
							<rect x="216" y="10" width="2" height="30"/>
							<rect x="220" y="10" width="4" height="30"/>
							<rect x="228" y="10" width="2" height="30"/>
							<rect x="232" y="10" width="6" height="30"/>
							<rect x="242" y="10" width="4" height="30"/>
							<rect x="250" y="10" width="2" height="30"/>
							<rect x="254" y="10" width="6" height="30"/>
							<rect x="264" y="10" width="2" height="30"/>
							<rect x="268" y="10" width="4" height="30"/>
						</g>
					</svg>
				</view>

				<!-- 付款码信息 -->
				<view class="code-info">
					<text class="code-number">6228 **** **** 4567</text>
					<text class="expire-time">有效期：{{ expireSeconds }}秒</text>
				</view>
			</view>
		</view>

		<!-- 金额选择区域 -->
		<view class="amount-selection">
			<text class="section-title">选择金额</text>
			<view class="amount-buttons">
				<view class="amount-btn" @click="selectAmount(10)">10元</view>
				<view class="amount-btn" @click="selectAmount(20)">20元</view>
				<view class="amount-btn" @click="selectAmount(50)">50元</view>
				<view class="amount-btn" @click="selectAmount(100)">100元</view>
				<view class="amount-btn" @click="customAmount">自定义</view>
			</view>
		</view>

		<!-- 功能按钮区域 -->
		<view class="function-buttons">
			<view class="function-btn" @click="collectMoney">
				<view class="function-icon">💰</view>
				<text class="function-text">收款</text>
			</view>
			<view class="function-btn" @click="transactionHistory">
				<view class="function-icon">📋</view>
				<text class="function-text">交易记录</text>
			</view>
			<view class="function-btn" @click="cardManagement">
				<view class="function-icon">💳</view>
				<text class="function-text">卡管理</text>
			</view>
			<view class="function-btn" @click="helpCenter">
				<view class="function-icon">❓</view>
				<text class="function-text">帮助</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			selectedAmount: 0,
			isLightOn: false,
			timer: null,
			expireSeconds: 60
		};
	},
	onLoad() {
		// 启动倒计时
		this.startCountdown();
	},
	onUnload() {
		// 清理定时器
		if (this.timer) {
			clearInterval(this.timer);
		}
	},
	methods: {
		// 选择金额
		selectAmount(amount) {
			this.selectedAmount = amount;
			uni.showToast({
				title: '已选择' + amount + '元',
				icon: 'none'
			});
		},
		// 自定义金额
		customAmount() {
			uni.showModal({
				title: '输入金额',
				content: '请输入自定义金额',
				editable: true,
				placeholderText: '请输入金额',
				success: (res) => {
					if (res.confirm) {
						const amount = parseFloat(res.content);
						if (!isNaN(amount) && amount > 0) {
							this.selectedAmount = amount;
							uni.showToast({
								title: '已选择' + amount + '元',
								icon: 'none'
							});
						} else {
							uni.showToast({
								title: '请输入有效的金额',
								icon: 'none'
							});
						}
					}
				}
			});
		},
		// 切换手电筒
		toggleLight() {
			this.isLightOn = !this.isLightOn;
			uni.showToast({
				title: this.isLightOn ? '手电筒已开启' : '手电筒已关闭',
				icon: 'none'
			});
			// 实际项目中可以调用原生API开启手电筒
		},
		// 显示更多选项
		showMore() {
			uni.showActionSheet({
				itemList: ['设置', '关于', '退出'],
				success: (res) => {
					if (res.tapIndex === 2) {
						uni.navigateBack();
					}
				}
			});
		},
		// 收款功能
		collectMoney() {
			uni.showToast({
				title: '进入收款页面',
				icon: 'none'
			});
		},
		// 交易记录
		transactionHistory() {
			uni.showToast({
				title: '查看交易记录',
				icon: 'none'
			});
		},
		// 卡管理
		cardManagement() {
			uni.showToast({
				title: '进入卡管理页面',
				icon: 'none'
			});
		},
		// 帮助中心
		helpCenter() {
			uni.showToast({
				title: '进入帮助中心',
				icon: 'none'
			});
		},
		// 启动倒计时
		startCountdown() {
			this.timer = setInterval(() => {
				this.expireSeconds--;
				if (this.expireSeconds <= 0) {
					this.expireSeconds = 60;
					// 实际项目中这里应该刷新付款码
					uni.showToast({
						title: '付款码已更新',
						icon: 'none'
					});
				}
			}, 1000);
		}
	}
};
</script>

<style>
.pay-code-container {
	padding: 0;
	background-color: #f8f8f8;
	height: 100vh;
	display: flex;
	flex-direction: column;
}

/* 顶部导航栏 */
.nav-bar {
	background-color: #e60012;
	color: white;
	padding: 40rpx 30rpx 20rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.nav-title {
	font-size: 36rpx;
	font-weight: bold;
}

.nav-actions {
	display: flex;
	align-items: center;
}

.nav-action {
	font-size: 40rpx;
	margin-left: 40rpx;
}

/* 付款码区域 */
.pay-code-section {
	background-color: white;
	padding: 40rpx 0;
	margin-bottom: 20rpx;
}

/* 支付方式选择 */
.payment-method {
	display: flex;
	justify-content: center;
	align-items: center;
	margin-bottom: 40rpx;
}

.method-text {
	font-size: 32rpx;
	color: #333;
}

.change-icon {
	font-size: 24rpx;
	color: #666;
	margin-left: 20rpx;
}

/* 二维码容器 */
.qrcode-container {
	display: flex;
	flex-direction: column;
	align-items: center;
}

/* 二维码样式 */
.qrcode {
	width: 400rpx;
	height: 400rpx;
	margin-bottom: 30rpx;
}

/* 条形码样式 */
.barcode {
	width: 500rpx;
	margin-bottom: 30rpx;
}

.barcode svg {
	width: 100%;
}

/* 付款码信息 */
.code-info {
	text-align: center;
}

.code-number {
	font-size: 32rpx;
	color: #333;
	display: block;
	margin-bottom: 10rpx;
}

.expire-time {
	font-size: 28rpx;
	color: #999;
}

/* 金额选择区域 */
.amount-selection {
	background-color: white;
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.section-title {
	font-size: 32rpx;
	color: #333;
	margin-bottom: 20rpx;
	display: block;
}

.amount-buttons {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

.amount-btn {
	width: 22%;
	height: 80rpx;
	background-color: #f0f0f0;
	border-radius: 10rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 28rpx;
	color: #666;
	margin-bottom: 20rpx;
}

/* 功能按钮区域 */
.function-buttons {
	display: flex;
	justify-content: space-around;
	background-color: white;
	padding: 40rpx 0;
}

.function-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.function-icon {
	font-size: 60rpx;
	margin-bottom: 10rpx;
}

.function-text {
	font-size: 26rpx;
	color: #666;
}
</style>