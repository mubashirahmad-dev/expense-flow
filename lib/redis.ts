import Redis from 'ioredis';

const redisClient = () => {
	if (process.env.NODE_ENV === 'development') {
		return new Redis({
			host: process.env.REDIS_HOST,
			port: parseInt(process.env.REDIS_PORT || '6379', 10),
			username: process.env.REDIS_USERNAME,
			password: process.env.REDIS_PASSWORD,
		});
	}
	return new Redis(process.env.REDIS_URL || '');
};

const redis = redisClient();

redis.on('connect', () => {
	console.log('Redis connected');
});

redis.on('error', (error) => {
	console.error('Redis error:', error);
});

export default redis;
