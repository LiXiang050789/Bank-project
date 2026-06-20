<template>
	<view class="finance-container">
		<!-- 头部导航栏 -->
		<view class="nav-bar">
			<view class="nav-left" @click="goBack">
				<text class="back-icon">←</text>
			</view>
			<view class="nav-title">
				<text>农行卡理财</text>
			</view>
			<view class="nav-right"></view>
		</view>
		
		<!-- 资产总览区域 -->
		<view class="asset-overview">
			<view class="asset-amount">
				<text class="currency-symbol">¥</text>
				<text class="amount-value">{{formattedBalance}}</text>
			</view>
			<view class="asset-desc">
				<text>昨日收益: ¥{{yesterdayIncome}}</text>
			</view>
			<view class="asset-details">
				<text class="detail-item">累计收益: ¥{{totalIncome}}</text>
				<text class="detail-item">7日年化: {{annualRate}}%</text>
			</view>
		</view>
		
		<!-- 操作按钮区域 -->
		<view class="action-buttons">
			<view class="action-btn" @click="depositMoney">
				<text class="btn-text">转入</text>
			</view>
			<view class="action-btn" @click="withdrawMoney">
				<text class="btn-text">转出</text>
			</view>
		</view>
		
		<!-- 应用服务区域 -->
		<view class="app-services">
			<view class="section-title">
				<text>校园金融服务</text>
			</view>

			<view class="service-grid">
				<view class="service-item" v-for="(service, index) in services" :key="index" @click="openService(service.name)">
					<view class="service-icon" :style="{backgroundColor: service.color}">
						<text class="icon-text">{{service.icon}}</text>
					</view>
					<text class="service-name">{{service.name}}</text>
				</view>
			</view>
		</view>

		<!-- 收益记录区域 -->
		<view class="income-records">
			<view class="section-title">
				<text>收益记录</text>
				<view class="view-all" @click="viewAllRecords">
					<text>查看全部</text>
					<text class="arrow-icon">→</text>
				</view>
			</view>
			
			<view class="record-list">
				<view class="record-item" v-for="(record, index) in incomeRecords" :key="index">
					<view class="record-info">
						<text class="record-title">{{record.title}}</text>
						<text class="record-date">{{record.date}}</text>
					</view>
					<text class="record-amount">+¥{{record.amount}}</text>
				</view>
			</view>
		</view>
		
		<!-- 理财产品推荐 -->
		<view class="product-recommendations">
			<view class="section-title">
				<text>更多理财产品</text>
			</view>
			
			<view class="product-list">
				<view class="product-item" v-for="(product, index) in recommendProducts" :key="index">
					<view class="product-info">
						<text class="product-name">{{product.name}}</text>
						<text class="product-rate">{{product.rate}}%</text>
					</view>
					<text class="product-desc">{{product.desc}}</text>
					<view class="product-tags">
						<text class="tag" v-for="(tag, tagIndex) in product.tags" :key="tagIndex">{{tag}}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				balance: 8567.23, // 资产余额
			yesterdayIncome: 2.35, // 昨日收益
			totalIncome: 128.76, // 累计收益
			annualRate: 2.68, // 7日年化收益率
			incomeRecords: [
				{
					title: '每日收益',
					date: '2024-08-20',
					amount: 2.35
				},
				{
					title: '每日收益',
					date: '2024-08-19',
					amount: 2.32
				},
				{
					title: '每日收益',
					date: '2024-08-18',
					amount: 2.30
				},
				{
					title: '每日收益',
					date: '2024-08-17',
					amount: 2.28
				}
			],
			services: [
				{ name: '专属储蓄卡', icon: '💳', color: '#1e88e5' },
				{ name: '小额便捷支付工具', icon: '🔄', color: '#4caf50' },
				{ name: '助学相关服务', icon: '🎓', color: '#ff9800' },
				{ name: '实践支持工具', icon: '🔧', color: '#9c27b0' },
				{ name: '校园场景科普', icon: '📚', color: '#f44336' },
				{ name: '基础理财启蒙', icon: '💰', color: '#ffeb3b' },
				{ name: '毕业过渡服务', icon: '🎯', color: '#00bcd4' },
				{ name: '就业/升学金融支持', icon: '📈', color: '#8bc34a' }
			],
			recommendProducts: [
				{
					name: '农银金鑫30天',
					rate: 3.25,
					desc: '中低风险 | 30天持有期',
					tags: ['新手专享', '稳健增值']
				},
				{
					name: '农银安心半年',
					rate: 3.85,
					desc: '中低风险 | 180天持有期',
					tags: ['长期收益', '安心持有']
				}
			]
		}
	},
		computed: {
			formattedBalance() {
				// 格式化余额显示，添加千分位
				return this.balance.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
			}
		},
		methods: {
			// 返回上一页
			goBack() {
				uni.navigateBack();
			},
			// 转入资金
			depositMoney() {
				uni.showModal({
					title: '转入资金',
					content: '请输入转入金额',
					editable: true,
					placeholderText: '请输入金额',
					success: (res) => {
						if (res.confirm) {
							// 实际项目中这里会调用转入API
							const amount = parseFloat(res.content);
							if (!isNaN(amount) && amount > 0) {
								this.balance += amount;
								uni.showToast({
									title: '转入成功',
									icon: 'success'
								});
							} else {
								uni.showToast({
									title: '请输入有效金额',
									icon: 'none'
								});
							}
						}
					}
				});
			},
			// 转出资金
			withdrawMoney() {
				uni.showModal({
					title: '转出资金',
					content: '请输入转出金额',
					editable: true,
					placeholderText: '请输入金额',
					success: (res) => {
						if (res.confirm) {
							// 实际项目中这里会调用转出API
							const amount = parseFloat(res.content);
							if (!isNaN(amount) && amount > 0 && amount <= this.balance) {
								this.balance -= amount;
								uni.showToast({
									title: '转出成功',
									icon: 'success'
								});
							} else if (amount > this.balance) {
								uni.showToast({
									title: '转出金额不能大于余额',
									icon: 'none'
								});
							} else {
								uni.showToast({
									title: '请输入有效金额',
									icon: 'none'
								});
							}
						}
					}
				});
			},
			// 查看全部收益记录
			viewAllRecords() {
				// 跳转到收益记录列表页面
				uni.showToast({
					title: '查看全部收益记录',
					icon: 'none'
				});
			},
			// 打开服务
			openService(serviceName) {
				uni.showToast({
					title: '打开' + serviceName,
					icon: 'none'
				});
				// 实际项目中这里会跳转到对应服务页面
			}
		}
	};
</script>

<style>
	/* 全局样式 */
	.finance-container {
		padding-bottom: 20rpx;
	}
	
	/* 导航栏样式 */
	.nav-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 88rpx;
		padding: 0 30rpx;
		background-color: #1e88e5;
		color: white;
	}
	.nav-left {
		width: 60rpx;
	}
	.back-icon {
		font-size: 36rpx;
	}
	.nav-title {
		font-size: 36rpx;
		font-weight: bold;
	}
	.nav-right {
		width: 60rpx;
	}
	
	/* 资产总览样式 */
	.asset-overview {
		background-color: #1e88e5;
		padding: 40rpx 30rpx;
		text-align: center;
		color: white;
	}
	.asset-amount {
		display: flex;
		justify-content: center;
		align-items: baseline;
		margin-bottom: 20rpx;
	}
	.currency-symbol {
		font-size: 40rpx;
		margin-right: 10rpx;
	}
	.amount-value {
		font-size: 72rpx;
		font-weight: bold;
	}
	.asset-desc {
		font-size: 28rpx;
		opacity: 0.9;
		margin-bottom: 30rpx;
	}
	.asset-details {
		display: flex;
		justify-content: center;
		gap: 40rpx;
	}
	.detail-item {
		font-size: 24rpx;
		opacity: 0.8;
	}
	
	/* 操作按钮样式 */
	.action-buttons {
		display: flex;
		padding: 30rpx;
		background-color: white;
		margin-bottom: 20rpx;
	}
	
	/* 应用服务样式 */
	.app-services {
		background-color: white;
		margin-bottom: 20rpx;
	}
	.service-grid {
		display: flex;
		flex-wrap: wrap;
		padding: 0 20rpx 20rpx 20rpx;
	}
	.service-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 25%;
		padding: 20rpx;
		box-sizing: border-box;
	}
	.service-icon {
		width: 120rpx;
		height: 120rpx;
		border-radius: 20rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 15rpx;
	}
	.icon-text {
		font-size: 60rpx;
	}
	.service-name {
		font-size: 26rpx;
		color: #333;
		text-align: center;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		width: 100%;
	}
	.action-btn {
		flex: 1;
		height: 90rpx;
		line-height: 90rpx;
		text-align: center;
		border-radius: 45rpx;
		background-color: #1e88e5;
		margin: 0 15rpx;
	}
	.btn-text {
		color: white;
		font-size: 32rpx;
	}
	
	/* 收益记录样式 */
	.income-records {
		background-color: white;
		margin-bottom: 20rpx;
	}
	.section-title {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		font-size: 32rpx;
		font-weight: bold;
	}
	.view-all {
		display: flex;
		align-items: center;
	}
	.view-all text {
		font-size: 28rpx;
		color: #999;
	}
	.arrow-icon {
		margin-left: 10rpx;
	}
	.record-list {
		padding: 0 30rpx;
	}
	.record-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 100rpx;
		border-bottom: 1rpx solid #f0f0f0;
	}
	.record-item:last-child {
		border-bottom: none;
	}
	.record-title {
		font-size: 30rpx;
		color: #333;
	}
	.record-date {
		font-size: 24rpx;
		color: #999;
		display: block;
		margin-top: 8rpx;
	}
	.record-amount {
		font-size: 32rpx;
		color: #4caf50;
		font-weight: bold;
	}
	
	/* 理财产品推荐样式 */
	.product-recommendations {
		background-color: white;
	}
	.product-list {
		padding: 0 30rpx 30rpx 30rpx;
	}
	.product-item {
		padding: 30rpx 0;
		border-bottom: 1rpx solid #f0f0f0;
	}
	.product-item:last-child {
		border-bottom: none;
	}
	.product-info {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 15rpx;
	}
	.product-name {
		font-size: 32rpx;
		color: #333;
	}
	.product-rate {
		font-size: 40rpx;
		color: #ff6b35;
		font-weight: bold;
	}
	.product-desc {
		font-size: 26rpx;
		color: #666;
		margin-bottom: 20rpx;
		display: block;
	}
	.product-tags {
		display: flex;
		gap: 15rpx;
	}
	.tag {
		font-size: 24rpx;
		color: #1e88e5;
		background-color: #e3f2fd;
		padding: 8rpx 20rpx;
		border-radius: 20rpx;
	}
</style>