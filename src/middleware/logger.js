import pino from 'pino-http';

export const logger = pino({
  level: 'info',
  redact: ['req.query.token'],
  serializers: {
    req(request) {
      const [pathname] = request.url.split('?');
      if (/^\/reset-password\/?$/i.test(pathname)) {
        request.url = pathname;
      }
      return request;
    },
  },
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'HH:MM:ss',
      ignore: 'pid,hostname',
      messageFormat: '{req.method} {req.url} {res.statusCode} - {responseTime}ms',
      hideObject: true,
    },
  },
});
