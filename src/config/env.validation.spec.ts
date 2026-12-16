import { validateEnv } from './env.validation';

describe('validateEnv', () => {
  const validConfig = {
    DATABASE_URL: 'postgresql://postgres:postgres@localhost:5433/smart_garden',
    JWT_SECRET: 'super-secret-key',
    MQTT_BROKER_URL: 'mqtt://broker.hivemq.com:1883',
  };

  it('should accept valid config and apply defaults', () => {
    const result = validateEnv(validConfig);
    expect(result.PORT).toBe(3000);
    expect(result.NODE_ENV).toBe('development');
    expect(result.JWT_EXPIRES_IN).toBe('1d');
    expect(result.MQTT_TOPIC_SENSOR).toBe('smart-garden-huy/esp32/sensor');
    expect(result.MQTT_TOPIC_CONTROL).toBe('smart-garden-huy/esp32/control');
  });

  it('should throw when required env vars are missing', () => {
    expect(() => validateEnv({ DATABASE_URL: 'postgres://x' })).toThrow(
      /JWT_SECRET, MQTT_BROKER_URL/,
    );
  });

  it('should throw when PORT is invalid', () => {
    expect(() => validateEnv({ ...validConfig, PORT: '99999' })).toThrow(
      /PORT không hợp lệ/,
    );
  });
});
