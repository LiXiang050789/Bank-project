<template>
	<view class="my-info-container">
		<!-- 页面标题 -->
		<view class="page-header">
			<view class="back-btn" @click="goBack">
				<text class="back-icon">←</text>
			</view>
			<text class="header-title">我的信息</text>
			<view class="header-right"></view>
		</view>
		
		<!-- 关注信息列表 -->
		<view class="followed-info-list">
			<view class="section-title">
				<text>已关注的信息</text>
			</view>
			
			<!-- 信息列表 -->
			<view class="info-list">
				<view class="info-item" v-for="(item, index) in followedInfoList" :key="index" @click="viewInfoDetail(item)">
					<view class="info-content">
						<view class="info-title">{{item.title}}</view>
						<view class="info-meta">
							<text class="info-source">{{item.source}}</text>
							<text class="info-time">{{item.time}}</text>
						</view>
					</view>
					<view class="info-tag" v-if="item.tag">{{item.tag}}</view>
				</view>
			</view>
		</view>
		
		<!-- 无关注信息提示 -->
		<view class="empty-tip" v-if="followedInfoList.length === 0">
			<image class="empty-icon" src="/static/empty.png"></image>
			<text class="empty-text">暂无关注的信息</text>
			<text class="empty-subtext">在信息详情页点击关注按钮添加</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				followedInfoList: [
					// 模拟已关注的信息数据
					{
						title: '厦门大学关于2024年新生入学须知',
						source: '学生处',
						time: '2024-08-15',
						tag: '重要',
						category: 1
					},
					{
						title: '校园迎新活动安排通知',
						source: '团委',
						time: '2024-08-05',
						category: 2
					},
					{
						title: '关于开展校园安全月活动的通知',
						source: '保卫处',
						time: '2024-07-20',
						tag: '重要',
						category: 1
					}
				]
			};
		},
		methods: {
			// 返回上一页
			goBack() {
				uni.navigateBack();
			},
			// 查看信息详情
			viewInfoDetail(item) {
				uni.navigateTo({
					url: '/pages/info/infoDetail?infoItem=' + encodeURIComponent(JSON.stringify(item))
				});
			}
		}
	};
</script>

<style>
	.my-info-container {
		padding: 0;
		min-height: 100vh;
		background-color: #f5f5f5;
	}

	/* 页面标题样式 */
	.page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 30rpx;
		background-color: white;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.back-btn {
		width: 40rpx;
		height: 40rpx;
	}

	.back-icon {
		font-size: 32rpx;
		color: #333;
	}

	.header-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
	}

	.header-right {
		width: 40rpx;
	}

	/* 关注信息列表样式 */
	.followed-info-list {
		margin-top: 20rpx;
	}

	.section-title {
		padding: 20rpx 30rpx;
		background-color: white;
	}

	.section-title text {
		font-size: 30rpx;
		color: #333;
		font-weight: 500;
	}

	/* 信息列表样式 */
	.info-list {
		background-color: #f5f5f5;
		padding: 20rpx;
	}

	.info-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		background-color: white;
		border-radius: 12rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.info-content {
		flex: 1;
		padding-right: 20rpx;
	}

	.info-title {
		font-size: 30rpx;
		color: #333;
		margin-bottom: 10rpx;
		line-height: 44rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		box-orient: vertical;
	}

	.info-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.info-source {
		font-size: 26rpx;
		color: #666;
	}

	.info-time {
		font-size: 24rpx;
		color: #999;
	}

	.info-tag {
		padding: 5rpx 15rpx;
		background-color: #ff5252;
		color: white;
		font-size: 24rpx;
		border-radius: 15rpx;
	}

	/* 无数据提示样式 */
	.empty-tip {
		padding: 100rpx 0;
		text-align: center;
		background-color: #f5f5f5;
	}

	.empty-icon {
		width: 200rpx;
		height: 200rpx;
		margin-bottom: 30rpx;
		opacity: 0.5;
	}

	.empty-text {
		font-size: 32rpx;
		color: #999;
		display: block;
		margin-bottom: 10rpx;
	}

	.empty-subtext {
		font-size: 26rpx;
		color: #ccc;
		display: block;
	}
</style>