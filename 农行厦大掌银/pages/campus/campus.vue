<template>
	<view class="campus-container">
		<!-- 页面标题 -->
		<view class="page-header">
			<text class="header-title">校园服务</text>
		</view>
		
		<!-- 校园地图 -->
		<view class="campus-map">
			<image src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDEwMDAgNjAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMTU4Mjc5Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjRjN2U5Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2dyYWQpIi8+PHJlY3QgY2xhc3M9ImFyY2hpdmUiIHg9IjIwMCIgeT0iMTUwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzVjYzhjZiIvPjx0ZXh0IHg9IjMwMCIgeT0iMjUwIiBmb250LXNpemU9IjI2IiBmaWxsPSIjMzMiPue9oee6pzwvdGV4dD48cmVjdCBjbGFzcz0iYXJjaGl2ZSIgeD0iNTAwIiB5PSIxMDAiIHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjNWNjOGNmIi8+PHRleHQgeD0iNTc1IiB5PSIxNzUiIGZvbnQtc2l6ZT0iMjYiIGZpbGw9IiMzMyI+5YGa56S656S+5pu0PC90ZXh0Pjx0ZXh0IHg9IjI1MCIgeT0iMzUwIiBmb250LXNpemU9IjI2IiBmaWxsPSIjMzMiPueOi+Wtl+WbmDwvdGV4dD48cmVjdCBjbGFzcz0iYXJjaGl2ZSIgeD0iNzAwIiB5PSIzMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIxODAiIGZpbGw9IiNmZmYiLz48dGV4dCB4PSI3OTAiIHk9IjExMCIgZm9udC1zaXplPSIyNiIgZmlsbD0iIzMzIj7nrr7muIXnur/nn588L3RleHQ+PHJlY3QgY2xhc3M9ImFyY2hpdmUiIHg9IjI3MCIgeT0iMzcwIiB3aWR0aD0iMTcwIiBoZWlnaHQ9IjE3MCIgZmlsbD0iI2Y4ZjhmOCIvPjx0ZXh0IHg9IjM0NSIgeT0iNDUwIiBmb250LXNpemU9IjI2IiBmaWxsPSIjMzMiPueUs+mjj+mSseWkvuWtmTwvdGV4dD48cmVjdCBjbGFzcz0iYXJjaGl2ZSIgeD0iNTUwIiB5PSIzMjAiIHdpZHRoPSIxMzAiIGhlaWdodD0iMTMwIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTk1IiB5PSIzOTAiIGZvbnQtc2l6ZT0iMjYiIGZpbGw9IiMzMyI+5Zub57u05Lqe6LWiPC90ZXh0Pjx0ZXh0IHg9Ijc3MCIgeT0iMjMwIiBmb250LXNpemU9IjI0IiBmaWxsPSIjMzMiPuWkp+iGseWktzwvdGV4dD48dGV4dCB4PSI4MzAiIHk9IjI4MCIgZm9udC1zaXplPSIyNCIgZmlsbD0iIzMzIj7mt7Hlpb0g5bed6aSQPC90ZXh0Pjx0ZXh0IHg9IjUwMCIgeT0iNDkwIiBmb250LXNpemU9IjI0IiBmaWxsPSIjMzMiPue7n+Wtl+S4i+Wbve+8jwvdGV4dD48L3N2Zz4=" mode="aspectFit"></image>
			<!-- 地图区域广告 -->
			<view class="map-ad-overlay">
				<view class="map-ad-content">
					<text class="map-ad-title">农行专属优惠</text>
					<text class="map-ad-subtitle">校园生活，农行相伴</text>
					<button class="map-ad-btn" @click="goAgriFinance">了解详情</button>
				</view>
			</view>
		</view>
		
		<!-- 校园功能区 -->
		<view class="campus-functions">
			<view class="function-row">
				<view class="function-item" @click="navigateToFunction('canteen')">
					<view class="function-icon">
						<text class="icon">🍽️</text>
					</view>
					<text class="function-name">食堂消费</text>
				</view>
				<view class="function-item" @click="navigateToFunction('laundry')">
					<view class="function-icon">
						<text class="icon">🧺</text>
					</view>
					<text class="function-name">洗衣服务</text>
				</view>
				<view class="function-item" @click="navigateToFunction('lost')">
					<view class="function-icon">
						<text class="icon">📱</text>
					</view>
					<text class="function-name">失物招领</text>
				</view>
				<view class="function-item" @click="navigateToFunction('electricity')">
					<view class="function-icon">
						<text class="icon">⚡</text>
					</view>
					<text class="function-name">电费管理</text>
				</view>
			</view>
			<view class="function-row">
				<view class="function-item" @click="navigateToFunction('express')">
					<view class="function-icon">
						<text class="icon">📦</text>
					</view>
					<text class="function-name">快递服务</text>
				</view>
				<view class="function-item" @click="navigateToFunction('partTime')">
					<view class="function-icon">
						<text class="icon">💼</text>
					</view>
					<text class="function-name">勤工俭学</text>
				</view>
				<view class="function-item" @click="navigateToFunction('discipline')">
					<view class="function-icon">
						<text class="icon">📝</text>
					</view>
					<text class="function-name">自律管理</text>
				</view>
				<view class="function-item" @click="navigateToFunction('more')">
					<view class="function-icon">
						<text class="icon">📋</text>
					</view>
					<text class="function-name">更多应用</text>
				</view>
			</view>
		</view>
		
		<!-- 校园活动 -->
		<view class="campus-activities">
			<view class="section-title">
				<text class="title-text">近期校园活动</text>
				<text class="more-btn" @click="viewMoreActivities">更多 ></text>
			</view>
			<view class="activities-list">
				<view class="activity-item" v-for="(item, index) in activities" :key="index" @click="viewActivityDetail(item)">
					<view class="activity-image">
						<image :src="item.imageUrl" mode="aspectFill"></image>
					</view>
					<view class="activity-info">
						<view class="activity-title">{{item.title}}</view>
						<view class="activity-date">{{item.date}}</view>
						<view class="activity-location">{{item.location}}</view>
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
				activities: [
				{
					title: '厦门大学秋季运动会',
					date: '2024-09-20至2024-09-22',
					location: '主体育场',
					imageUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgNDAwIDIwMCI+PGRlZnM+PHbGluZWFyR3JhZGllbnQgaWQ9ImdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzMzM2MzIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjODg4ODg4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9InVybCgjZ3JhZCkiLz48cmVjdCB4PSIyMDAiIHk9IjIwMCIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIzMCIgZmlsbD0iIzE1ZjVmNSIvPjx0ZXh0IHg9IjMwMCIgeT0iMjIwIiBmb250LXNpemU9IjIzIiBmaWxsPSIjMzMiPuWkp+iGseWktzwvdGV4dD48dGV4dCB4PSIxMDAiIHk9IjEwMCIgZm9udC1zaXplPSI1MCIgZmlsbD0iIzMzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7mg5TkuJPoh5Hoh5I8L3RleHQ+PHJlY3QgeD0iNTAiIHk9IjgwIiB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiMyNGM3ZTkiLz48dGV4dCB4PSI3NSIgeT0iMTA1IiBmb250LXNpemU9IjIwIiBmaWxsPSIjMzMiPuiKpeWtmDwvdGV4dD48cmVjdCB4PSIzMDAiIHk9IjgwIiB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiMyNGM3ZTkiLz48dGV4dCB4PSIzMjUiIHk9IjEwNSIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzMzIj7muIXliJblja08L3RleHQ+PC9zdmc+'
				},
				{
						title: '校园科技文化节',
						date: '2024-10-15至2024-10-18',
						location: '学术交流中心',
						imageUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgNDAwIDIwMCI+PGRlZnM+PHbGluZWFyR3JhZGllbnQgaWQ9ImdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjYzMzM2MzIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjRjN2U5Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9InVybCgjZ3JhZCkiLz48cmVjdCB4PSIyMDAiIHk9IjIwMCIgd2lkdGg9IjIwMCIgaGVpZ2h0PSIzMCIgZmlsbD0iIzE1ZjVmNSIvPjx0ZXh0IHg9IjMwMCIgeT0iMjIwIiBmb250LXNpemU9IjIzIiBmaWxsPSIjMzMiPuWkp+iGseWktzwvdGV4dD48dGV4dCB4PSIxMDAiIHk9IjEwMCIgZm9udC1zaXplPSI1MCIgZmlsbD0iIzMzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj7kuJrnlJ/lrZc8L3RleHQ+PHJlY3QgeD0iNTAiIHk9IjgwIiB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiMyNGM3ZTkiLz48dGV4dCB4PSI3NSIgeT0iMTA1IiBmb250LXNpemU9IjIwIiBmaWxsPSIjMzMiPuiKpeWtmDwvdGV4dD48cmVjdCB4PSIzMDAiIHk9IjgwIiB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiMyNGM3ZTkiLz48dGV4dCB4PSIzMjUiIHk9IjEwNSIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzMzIj7muIXliJblja08L3RleHQ+PC9zdmc+'
					}
				]
			};
		},
		methods: {
			// 导航到功能页面
			navigateToFunction(functionName) {
				uni.showToast({
					title: functionName + '功能开发中',
					icon: 'none'
				});
			},
			// 查看更多活动
			viewMoreActivities() {
				uni.navigateTo({
					url: '/pages/info/info?tab=2'
				});
			},
			// 查看活动详情
			viewActivityDetail(item) {
				// 由于详情页面已移除，显示提示信息
				uni.showToast({
					title: '活动详情功能暂不可用',
					icon: 'none'
				});
			},
			// 跳转到农行理财页面
			goAgriFinance() {
				uni.navigateTo({
					url: '/pages/finance/agriFinance'
				});
			}
		}
	};
</script>

<style>
	.campus-container {
		padding: 0;
	}

	/* 页面标题样式 */
	.page-header {
		padding: 30rpx;
		background-color: white;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.header-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
	}

	/* 校园地图样式 */
	.campus-map {
		width: 100%;
		height: 400rpx;
		background-color: #f5f5f5;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
	}

	.campus-map image {
		width: 100%;
		height: 100%;
	}

	/* 地图区域广告样式 */
	.map-ad-overlay {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		background-color: rgba(255, 255, 255, 0.9);
		border-radius: 20rpx;
		padding: 30rpx;
		text-align: center;
		box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.1);
	}

	.map-ad-content {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.map-ad-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #158279;
		margin-bottom: 10rpx;
	}

	.map-ad-subtitle {
		font-size: 24rpx;
		color: #666;
		margin-bottom: 20rpx;
	}

	.map-ad-btn {
		background: linear-gradient(135deg, #158279 0%, #24c7e9 100%);
		color: white;
		border: none;
		border-radius: 30rpx;
		padding: 12rpx 40rpx;
		font-size: 24rpx;
		font-weight: bold;
	}

	/* 校园功能区样式 */
	.campus-functions {
		padding: 30rpx 20rpx;
		background-color: white;
		margin-bottom: 20rpx;
	}

	.function-row {
		display: flex;
		justify-content: space-between;
		margin-bottom: 30rpx;
	}

	.function-row:last-child {
		margin-bottom: 0;
	}

	.function-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 20%;
	}

	.function-icon {
		width: 120rpx;
		height: 120rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #f5f5f5;
		border-radius: 24rpx;
		margin-bottom: 15rpx;
	}

	.icon {
		font-size: 60rpx;
	}

	.function-name {
		font-size: 26rpx;
		color: #333;
	}

	/* 校园活动样式 */
	.campus-activities {
		background-color: white;
		padding: 30rpx 20rpx;
	}

	.section-title {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.title-text {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.more-btn {
		font-size: 26rpx;
		color: #666;
	}

	.activities-list {
		margin-top: 20rpx;
	}

	.activity-item {
		display: flex;
		margin-bottom: 20rpx;
		border-radius: 12rpx;
		overflow: hidden;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.activity-image {
		width: 200rpx;
		height: 150rpx;
	}

	.activity-image image {
		width: 100%;
		height: 100%;
	}

	.activity-info {
		flex: 1;
		padding: 20rpx;
	}

	.activity-title {
		font-size: 28rpx;
		color: #333;
		margin-bottom: 10rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.activity-date {
		font-size: 24rpx;
		color: #666;
		margin-bottom: 5rpx;
	}

	.activity-location {
		font-size: 24rpx;
		color: #999;
	}

	/* 地图区域样式 */
	.area {
		fill: #5cc8cf;
	}
</style>