/**
 * 统一错误处理中间件
 * 返回格式: { error: { code, message } }
 */
export default function errorHandler(err, req, res, _next) {
  console.error(`[Error] ${err.message}`);

  const status = err.status || 500;
  res.status(status).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: status === 500 ? 'Internal server error' : err.message,
    },
  });
}
