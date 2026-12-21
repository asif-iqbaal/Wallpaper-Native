import { requireNativeView } from 'expo';
import * as React from 'react';

import { set-wallpaperViewProps } from './set-wallpaper.types';

const NativeView: React.ComponentType<set-wallpaperViewProps> =
  requireNativeView('set-wallpaper');

export default function set-wallpaperView(props: set-wallpaperViewProps) {
  return <NativeView {...props} />;
}
