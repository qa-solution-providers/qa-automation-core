
export const environments = {
  dev: {
    baseURL: 'https://www.saucedemo.com',
  },
  qa: {
    baseURL: 'https://www.saucedemo.com',
  },
  stage: {
    baseURL: 'https://www.saucedemo.com',
  },
};

export type Environment = keyof typeof environments;
