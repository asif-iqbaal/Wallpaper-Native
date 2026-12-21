import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './set-wallpaper.types';

type set-wallpaperModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class set-wallpaperModule extends NativeModule<set-wallpaperModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(set-wallpaperModule, 'set-wallpaperModule');
