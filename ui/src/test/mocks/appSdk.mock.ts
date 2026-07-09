// src/test/mocks/appSdk.ts
// Minimal Contentstack App SDK mock stub for Jest + RTL.
// TODO: replace with the team's full mock harness (covers all used locations + SDK methods).

export const createMockAppSdk = (overrides: Record<string, unknown> = {}) => ({
  location: {
    DashboardWidget: undefined,
    SidebarWidget: undefined,
    CustomField: undefined,
    AppConfigWidget: undefined,
    // ...add the locations this app uses
  },
  stack: {
    getContentType: jest.fn().mockResolvedValue(null),
    getEntry: jest.fn().mockResolvedValue(null),
  },
  store: {
    get: jest.fn().mockResolvedValue(null),
    set: jest.fn().mockResolvedValue(undefined),
  },
  ...overrides,
});

// Usage in a test:
//   jest.mock('@contentstack/app-sdk', () => ({ init: () => Promise.resolve(createMockAppSdk()) }));
