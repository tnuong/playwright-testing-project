import path from 'path';

export const TEST_DATA_PATH = path.resolve(
  __dirname,
  '../test-data/test-data.json'
);

// export const constant = {
//   BASE_URL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
//   LOGIN_PATH: '/web/index.php/auth/login',
//   IMAGE_PATH: path.resolve(__dirname, '../resources/images/sample.png'),
//   INVALID_IMAGE_PATH: path.resolve(__dirname, '../resources/images/invalid_file.txt'),
//   VALID_USERNAME: 'Admin',
//   VALID_PASSWORD: 'admin123',
//   INVALID_PASSWORD: 'invalidPassword',
//   REGISTERED_EMAIL:'Admin',
//   UNREGISTERED_EMAIL:'unregistered@example.com'
// };
export const constant = {
    BASE_URL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
    LOGIN_PATH: '/web/index.php/auth/login',
    IMAGE_PATH: path.resolve(__dirname, '../resources/images/sample.png'),
    INVALID_IMAGE_PATH: path.resolve(__dirname, '../resources/images/invalid_file.txt'),

    //  đọc từ .env, không hardcode
    VALID_USERNAME: process.env.VALID_USERNAME || 'Admin',
    VALID_PASSWORD: process.env.VALID_PASSWORD || 'admin123',

    INVALID_PASSWORD: 'invalidPassword',
    REGISTERED_EMAIL: process.env.VALID_USERNAME || 'Admin',
    UNREGISTERED_EMAIL: 'notexist_user_123',
     PIM: {
        DEFAULT_FIRST_NAME: 'John',
        DEFAULT_LAST_NAME: 'Doe',
        JOB_TITLE: 'Account Assistant',
        EMPLOYEE_NAME_PREFIX: 'Test',
        NON_EXISTENT_EMPLOYEE: 'NonExistentEmployee99999',
    },

    // Emergency Contact Test Data
    EMERGENCY_CONTACT: {
        NAME: 'Jane Doe',
        RELATIONSHIP: 'Sister',
        HOME_TELEPHONE: '1234567890',
        MOBILE: '0987654321',
        WORK_TELEPHONE: '1122334455',
    },
};