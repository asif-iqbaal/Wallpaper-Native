import * as React from 'react';

import { set-wallpaperViewProps } from './set-wallpaper.types';

export default function set-wallpaperView(props: set-wallpaperViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
