import path from 'path';

export const TEST_DATA_PATH = path.resolve(
  __dirname,
  '../test-data/test-data.json'
);

export const constant = {
  BASE_URL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  LOGIN_PATH: '/web/index.php/auth/login',
  IMAGE_PATH: path.resolve(__dirname, '../resources/images/sample.png'),
  INVALID_IMAGE_PATH: path.resolve(__dirname, '../resources/images/invalid_file.txt'),
  VALID_USERNAME: 'Admin',
  VALID_PASSWORD: 'admin123',
  INVALID_PASSWORD: 'invalidPassword',
  REGISTERED_EMAIL:'Admin',
  UNREGISTERED_EMAIL:'unregistered@example.com'
};