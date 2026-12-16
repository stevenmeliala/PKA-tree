export type ColorSchemeOverride = 'light' | 'dark' | 'light dark';

const STORAGE_KEY = 'color-scheme';

function getMetaElement(): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

export function getMetaScheme(): ColorSchemeOverride {
  const value = getMetaElement()?.content;
  if (value === 'light' || value === 'dark') {
    return value;
  }
  return 'light dark';
}

export function applyColorScheme(value: ColorSchemeOverride) {
  const meta = getMetaElement();
  if (meta) {
    meta.content = value;
  }
}

function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function toggleColorScheme() {
  const metaScheme = getMetaScheme();
  const system = getSystemScheme();
  const current = metaScheme === 'light dark' ? system : metaScheme;
  const target: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';

  if (target === system) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    applyColorScheme('light dark');
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, target);
  } catch {
    // Still apply theme even if persistence is blocked
  }
  applyColorScheme(target);
}

export function subscribeThemeStorageSync(): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    if (event.newValue === 'light' || event.newValue === 'dark') {
      applyColorScheme(event.newValue);
    } else {
      applyColorScheme('light dark');
    }
  };

  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}
