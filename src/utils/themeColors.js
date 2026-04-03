export const getThemeColors = (darkMode) => ({
  // Backgrounds
  cardBg: darkMode ? 'rgba(20, 30, 50, 0.95)' : 'rgba(255, 255, 255, 0.95)',
  inputBg: darkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(248, 250, 252, 0.9)',
  buttonBg: darkMode ? 'rgba(15, 23, 42, 0.8)' : 'rgba(241, 245, 249, 0.8)',
  filterBg: darkMode ? 'rgba(20, 30, 50, 0.95)' : 'rgba(255, 255, 255, 0.95)',
  
  // Borders
  border: darkMode ? 'border-white/8' : 'border-slate-200',
  borderLight: darkMode ? 'border-white/5' : 'border-slate-100',
  borderInput: darkMode ? 'border-white/10' : 'border-slate-300',
  
  // Text
  text: darkMode ? 'text-white' : 'text-slate-900',
  textSecondary: darkMode ? 'text-slate-400' : 'text-slate-600',
  textTertiary: darkMode ? 'text-slate-500' : 'text-slate-500',
  
  // Hover states
  hoverBg: darkMode ? 'hover:bg-white/[0.02]' : 'hover:bg-slate-50',
  hoverBgLight: darkMode ? 'hover:bg-white/5' : 'hover:bg-slate-100',
  
  // Specific
  overlayBg: darkMode ? 'bg-black/60' : 'bg-black/20',
});
