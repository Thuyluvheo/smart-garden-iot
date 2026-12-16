export const REQUIRED_ENV_VARS = [
  'DATABASE_URL',
  'JWT_SECRET',
  'MQTT_BROKER_URL',
] as const;

export function validateEnv(
  config: Record<string, unknown>,
): Record<string, unknown> {
  const missingVars = REQUIRED_ENV_VARS.filter((key) => {
    const value = config[key];
    return typeof value !== 'string' || value.trim().length === 0;
  });

  if (missingVars.length > 0) {
    throw new Error(
      `Thiếu biến môi trường bắt buộc: ${missingVars.join(', ')}. ` +
        'Vui lòng kiểm tra file .env (tham khảo .env.example).',
    );
  }

  const rawPort = config.PORT;
  if (rawPort !== undefined && rawPort !== '') {
    const parsedPort = Number(rawPort);
    if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
      const displayPort =
        typeof rawPort === 'string' || typeof rawPort === 'number'
          ? String(rawPort)
          : JSON.stringify(rawPort);
      throw new Error(
        `Biến môi trường PORT không hợp lệ: "${displayPort}". ` +
          'PORT phải là số nguyên từ 1 đến 65535.',
      );
    }
  }

  return {
    ...config,
    PORT: rawPort !== undefined && rawPort !== '' ? Number(rawPort) : 3000,
    NODE_ENV:
      typeof config.NODE_ENV === 'string' && config.NODE_ENV.trim().length > 0
        ? config.NODE_ENV.trim()
        : 'development',
    JWT_EXPIRES_IN:
      typeof config.JWT_EXPIRES_IN === 'string' &&
      config.JWT_EXPIRES_IN.trim().length > 0
        ? config.JWT_EXPIRES_IN.trim()
        : '1d',
    MQTT_TOPIC_SENSOR:
      typeof config.MQTT_TOPIC_SENSOR === 'string' &&
      config.MQTT_TOPIC_SENSOR.trim().length > 0
        ? config.MQTT_TOPIC_SENSOR.trim()
        : 'smart-garden-huy/esp32/sensor',
    MQTT_TOPIC_CONTROL:
      typeof config.MQTT_TOPIC_CONTROL === 'string' &&
      config.MQTT_TOPIC_CONTROL.trim().length > 0
        ? config.MQTT_TOPIC_CONTROL.trim()
        : 'smart-garden-huy/esp32/control',
  };
}
