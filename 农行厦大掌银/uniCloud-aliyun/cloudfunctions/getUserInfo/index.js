'use strict';

// 云函数入口函数
exports.main = async (event, context) => {
  // 获取数据库引用
  const db = uniCloud.database();
  const collection = db.collection('feedback');
  
  try {
    // 从event中获取查询条件
    const { studentId } = event;
    
    // 查询数据库获取用户信息
    let query = collection;
    
    // 如果提供了学号，则根据学号查询
    if (studentId) {
      query = query.where({
        studentId: studentId
      });
    }
    
    // 执行查询
    const res = await query.get();
    
    // 返回查询结果
    return {
      code: 0,
      message: '查询成功',
      data: res.data
    };
  } catch (error) {
    // 捕获并返回错误
    return {
      code: -1,
      message: '查询失败',
      error: error.message
    };
  }
};