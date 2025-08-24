export const lightTheme = {
  bg: '#f8fafc',
  surface: '#fff',
  primary: '#2563eb',
  text: '#18181b',
  border: '#e5e7eb',
  accent: '#f59e42',
  shadow: '0 2px 8px 0 rgba(30,41,59,0.08)',
  radius: '12px',
};

export const darkTheme = {
  bg: '#18181b',
  surface: '#23232b',
  primary: '#60a5fa',
  text: '#f8fafc',
  border: '#2a2a32',
  accent: '#f59e42',
  shadow: '0 2px 8px 0 rgba(0,0,0,0.32)',
  radius: '12px',
};

export type Theme = typeof lightTheme;
