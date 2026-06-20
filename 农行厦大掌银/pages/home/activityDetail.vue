<template>
	<view class="activity-detail-container">
		<!-- 页面头部 -->
		<view class="activity-header">
			<view class="activity-banner">
				<image :src="activity.imageUrl" mode="aspectFill" class="banner-image"></image>
				<view class="banner-overlay">
					<text class="activity-title">{{activity.title}}</text>
				</view>
			</view>
		</view>
		
		<!-- 活动基本信息 -->
		<view class="activity-info">
			<view class="info-row">
				<text class="info-label">活动时间：</text>
				<text class="info-value">{{activity.time}}</text>
			</view>
			<view class="info-row">
				<text class="info-label">活动地点：</text>
				<text class="info-value">{{activity.location}}</text>
			</view>
			<view class="info-row">
				<text class="info-label">活动主办方：</text>
				<text class="info-value">{{activity.organizer}}</text>
			</view>
			<view class="info-row">
				<text class="info-label">已参与人数：</text>
				<text class="info-value">{{activity.participants}} 人</text>
			</view>
		</view>
	
	<!-- 活动详情内容 -->
	<view class="activity-content">
		<view class="section-title">活动详情</view>
		<view class="content-text">{{activity.detailContent}}</view>
	</view>
	
	<!-- 参与福利 -->
	<view class="activity-benefits">
		<view class="section-title">参与福利</view>
		<view class="benefits-list">
			<view class="benefit-item" v-for="(benefit, index) in activity.benefits" :key="index">
				<text class="benefit-icon">{{benefit.icon}}</text>
				<text class="benefit-text">{{benefit.text}}</text>
			</view>
		</view>
	</view>
	
	<!-- 底部报名按钮 -->
	<view class="bottom-action">
		<button class="register-btn" @click="registerActivity">立即报名</button>
	</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				activity: {
					title: '',
					time: '',
					location: '厦门大学主校区',
					organizer: '中国农业银行厦门大学支行',
					participants: 0,
					detailContent: '',
					benefits: [],
					imageUrl: '/static/logo.png'
				}
			};
		},
		onLoad(options) {
			// 接收从主页传递过来的活动标题，并解码
			const activityTitle = options.id ? decodeURIComponent(options.id) : '';
			this.loadActivityData(activityTitle);
		},
		methods: {
			// 根据活动标题加载活动数据
			loadActivityData(title) {
				// 根据活动标题模拟不同的活动详情
				switch(title) {
					case '农行杯学业竞赛启动，赢取丰厚奖金池':
						this.activity = {
							title: '农行杯学业竞赛启动，赢取丰厚奖金池',
							time: '2024-09-01 至 2024-11-30',
							location: '厦门大学主校区',
							organizer: '中国农业银行厦门大学支行',
							participants: 328,
							detailContent: '农行杯学业竞赛旨在鼓励学生积极学习，提升专业技能。竞赛分为初赛、复赛和决赛三个阶段，覆盖多个学科领域。参赛者将有机会获得丰厚的奖金和实习机会。',
							benefits: [
								{icon: '🏆', text: '冠军奖金5000元'},
								{icon: '🥈', text: '亚军奖金3000元'},
								{icon: '🥉', text: '季军奖金1000元'},
								{icon: '🎯', text: '获奖证书'},
								{icon: '💼', text: '优秀者可获得实习机会'}
							],
							imageUrl: '/static/logo.png'
						};
						break;
					case '农行与校园社团联合活动，开启丰富多彩的校园生活':
						this.activity = {
							title: '农行与校园社团联合活动，开启丰富多彩的校园生活',
							time: '2024-09-15 14:00-17:00',
							location: '厦门大学学生活动中心',
							organizer: '中国农业银行厦门大学支行',
							participants: 186,
							detailContent: '本次活动由农行厦大支行与校园多个社团联合举办，活动内容包括社团展示、互动游戏、金融知识问答等环节。参与者将有机会了解各社团特色，同时学习金融知识。',
							benefits: [
								{icon: '🎁', text: '参与即得精美礼品'},
								{icon: '🧩', text: '了解各社团特色'},
								{icon: '💰', text: '学习实用金融知识'},
								{icon: '🎮', text: '参与互动游戏赢奖品'}
							],
							imageUrl: '/static/logo.png'
						};
						break;
					case '农行虚拟股票交易大赛，模拟投资实战':
						this.activity = {
							title: '农行虚拟股票交易大赛，模拟投资实战',
							time: '2024-09-20 至 2024-10-20',
							location: '线上活动',
							organizer: '中国农业银行厦门大学支行',
							participants: 245,
							detailContent: '本次虚拟股票交易大赛为参与者提供模拟资金，在真实的股票市场环境中进行模拟交易。活动将邀请专业分析师进行指导，帮助参与者学习投资知识和技巧。',
							benefits: [
								{icon: '📊', text: '学习股票投资知识'},
								{icon: '👨‍🏫', text: '专业分析师指导'},
								{icon: '💸', text: '优秀交易者将获得奖励'},
								{icon: '📚', text: '获得投资学习资料'}
							],
							imageUrl: '/static/logo.png'
						};
						break;
					default:
						this.activity = {
							title: title || '活动详情',
							time: '2024-09-01',
							location: '厦门大学',
							organizer: '中国农业银行厦门大学支行',
							participants: 100,
							detailContent: '欢迎参加本次活动，更多详情敬请期待。',
							benefits: [
								{icon: '🎁', text: '参与即得礼品'}
							],
							imageUrl: '/static/logo.png'
						};
				}
			},
			// 报名参加活动
			registerActivity() {
				// 模拟报名逻辑
				this.activity.participants += 1;
				// 跳转到通知方式选择页面
				uni.navigateTo({
					url: '/pages/home/notificationMethod'
				});
			}
		}
	};
</script>

<style>
	.activity-detail-container {
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	/* 页面头部样式 */
	.activity-header {
		margin-bottom: 20rpx;
	}

	.activity-banner {
		position: relative;
		height: 400rpx;
		overflow: hidden;
	}

	.banner-image {
		width: 100%;
		height: 100%;
	}

	.banner-overlay {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 30rpx;
		background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
	}

	.activity-title {
		color: white;
		font-size: 36rpx;
		font-weight: bold;
	}

	/* 活动基本信息样式 */
	.activity-info {
		background-color: white;
		padding: 30rpx;
		margin-bottom: 20rpx;
	}

	.info-row {
		display: flex;
		margin-bottom: 20rpx;
	}

	.info-row:last-child {
		margin-bottom: 0;
	}

	.info-label {
		color: #666;
		font-size: 28rpx;
		width: 200rpx;
	}

	.info-value {
		color: #333;
		font-size: 28rpx;
		flex: 1;
	}

	/* 活动详情内容样式 */
	.activity-content,
	.activity-benefits {
		background-color: white;
		padding: 30rpx;
		margin-bottom: 20rpx;
	}

	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 20rpx;
		padding-bottom: 20rpx;
		border-bottom: 1rpx solid #eee;
	}

	.content-text {
		color: #666;
		font-size: 28rpx;
		line-height: 44rpx;
	}

	/* 参与福利样式 */
	.benefits-list {
		padding-left: 20rpx;
	}

	.benefit-item {
		display: flex;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.benefit-item:last-child {
		margin-bottom: 0;
	}

	.benefit-icon {
		font-size: 32rpx;
		margin-right: 20rpx;
	}

	.benefit-text {
		color: #666;
		font-size: 28rpx;
	}

	/* 底部报名按钮样式 */
	.bottom-action {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		background-color: white;
		padding: 30rpx;
		border-top: 1rpx solid #eee;
	}

	.register-btn {
		background-color: #1e88e5;
		color: white;
		font-size: 32rpx;
		border-radius: 60rpx;
	}

	/* 弹窗样式 */
	.popup-content {
		background-color: white;
		padding: 60rpx;
		border-radius: 20rpx;
		text-align: center;
	}

	.popup-icon {
		font-size: 80rpx;
		display: block;
		margin-bottom: 20rpx;
	}

	.popup-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
		display: block;
		margin-bottom: 10rpx;
	}

	.popup-subtitle {
		font-size: 28rpx;
		color: #666;
		display: block;
		margin-bottom: 40rpx;
	}

	.popup-btn {
		background-color: #1e88e5;
		color: white;
		font-size: 32rpx;
		border-radius: 60rpx;
	}
</style>