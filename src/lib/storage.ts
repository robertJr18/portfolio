/** localStorage puede lanzar (modo privado, cookies bloqueadas): nunca debe romper la web. */
export const readSetting = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const saveSetting = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* sin persistencia */
  }
};
