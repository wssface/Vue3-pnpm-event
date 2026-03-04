import request from '@/utils/request'
/**
 * fetch：内置，需要手动调用.json转换，不支持请求取消，不支持自动处理错误状态吗
 * axios：第三方库，自动转换响应数据为JSON格式，支持请求取消，自动处理错误状态码，支持请求和响应拦截器，提供了更丰富的功能和更好的浏览器兼容性
 */
/**
 * request的几种用法
 * 1. request.get(url, config) - 用于获取资源（查询数据）参数通过URL传递（查询字符串），多次调用不会改变服务器状态
 * 使用场景：查询列表（如获取用户列表）。获取单个资源（如根据ID获取用户详情）。搜索或过滤数据。
 * 数据传递方式：URL查询字符串（如 /api/users?id=123）。路径参数（如 /api/users/123）。请求头（如 Authorization: Bearer token）。
 * 2. request.post(url, data, config) -用于提交数据（创建新资源）。多次调用可能创建多个资源，数据通过请求体（body）传递
 * 使用场景：创建新资源（如创建新用户）。提交表单数据。上传文件。
 * 数据传递方式：请求体（body）（如 JSON、表单数据）
 * 3. request.put(url, data, config) -用于完整更新资源（替换整个资源）。多次调用会覆盖之前的数据，数据通过请求体传递
 * 使用场景：更新资源（如更新用户信息）。替换整个资源（如替换用户头像）。批量更新数据。
 * 数据传递方式：请求体（body）（如 JSON、表单数据）
 * 4. request.delete(url, config) -用于删除资源。多次调用可能会导致错误（如资源已被删除），参数通过URL传递
 * 使用场景：删除资源（如删除用户）。批量删除资源（如批量删除用户）。撤销操作（如撤销发布的文章）。
 *  数据传递方式：URL或请求体（较少）
 * 5. request({ method: 'get', url: '/my/cate/list', params: { id } }) - 通过配置对象的方式发送请求，可以指定HTTP方法、URL、查询参数等信息
 */
/**
 * 获取文章分类列表的服务函数
 * 该函数用于从后端API获取文章分类数据
 * @returns {Promise} 返回一个Promise对象，包含从服务器获取的文章分类列表数据
 */
export const artGetChannelService = (id) => {
  // 使用request发送GET请求到'/my/cate/list'接口获取分类数据
  return request.get('/my/cate/list', {
    // 通过params参数传递查询参数id
    params: {
      id
    }
  })
}

//添加分类
export const artAddChannelService = (data) => {
  return request.post('/my/cate/add', data)
}

//编辑分类
/**
 * 编辑文章分类的服务函数
 * @param {Object} data - 包含文章分类信息的对象
 * @returns {Promise} - 返回一个Promise对象，包含请求的结果
 * request.put方法用于发送PUT请求到'/my/cate/info'接口，并将data对象作为请求体传递给服务器
 * PUT请求通常用于更新资源，在这里我们通过传递包含分类信息的data对象来更新文章分类的相关数据
 */
export const artEditChannelService = (data) => {
  // 发起PUT请求到'/my/cate/info'接口，传入data参数
  return request.put('/my/cate/info', data)
}

//删除分类
/**
 * 删除文章分类的服务函数
 * @param {number} id - 要删除的文章分类ID
 * @returns {Promise} 返回一个Promise对象，包含服务器响应的数据
 * request.delete方法用于发送DELETE请求到'/my/cate/del'接口，并通过params参数传递要删除的分类ID
 * DELETE请求通常用于删除资源，在这里我们通过分类ID来指定要删除的文章分类
 */
export const artDelChannelService = (id) => {
  return request.delete('/my/cate/del', {
    params: {
      id // 请求参数中的分类ID
    }
  })
}

//获取文章列表
export const artGetListService = (data) => {
  return request.get('/my/article/list', {
    params: data
  })
}

//删除文章
export const artDelArticalService = (id) => {
  return request.delete('/my/article/info', {
    params: {
      id
    }
  })
}

//发布文章
export const artPublishArticalService = (data) => {
  return request.post('/my/article/add', data)
}

//查询文章详情
export const artGetArticalService = (id) => {
  return request.get('/my/article/info', { params: { id } })
}

//编辑文章
export const artEditArticalService = (data) => {
  return request.put('/my/article/info', data)
}
