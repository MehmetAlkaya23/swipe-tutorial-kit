import { DEFAULT_THEME, resolveTheme } from '../theme';

describe('resolveTheme', () => {
  it('returns the default theme when nothing is overridden', () => {
    expect(resolveTheme()).toEqual(DEFAULT_THEME);
    expect(resolveTheme({})).toEqual(DEFAULT_THEME);
  });

  it('applies the fields that are set', () => {
    expect(resolveTheme({ accentColor: '#FF0000' })).toEqual({
      ...DEFAULT_THEME,
      accentColor: '#FF0000',
    });
  });

  it('keeps the default for fields set to undefined', () => {
    expect(resolveTheme({ accentColor: undefined, textColor: '#000000' })).toEqual({
      ...DEFAULT_THEME,
      textColor: '#000000',
    });
  });

  it('does not mutate the default theme', () => {
    resolveTheme({ buttonColor: '#123456' });
    expect(DEFAULT_THEME.buttonColor).toBe('#FFFFFF');
  });
});
