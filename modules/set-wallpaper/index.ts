// Reexport the native module. On web, it will be resolved to set-wallpaperModule.web.ts
// and on native platforms to set-wallpaperModule.ts
export { default } from './src/set-wallpaperModule';
export { default as set-wallpaperView } from './src/set-wallpaperView';

export * from  './src/set-wallpaper.types';
