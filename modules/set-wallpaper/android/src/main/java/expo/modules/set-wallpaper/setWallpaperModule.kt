
package expo.modules.setwallpaper

import android.app.WallpaperManager
import android.net.Uri
import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class SetWallpaperModule : Module() {

    override fun definition() = ModuleDefinition {

        Name("set-wallpaper")

        AsyncFunction("setWallpaper") {
            imageUri: String,
            target: String ->

            val context = appContext.reactContext
                ?: throw Exception("React context unavailable")

            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.N) {
                throw Exception("Android 7.0 or later is required")
            }

            val wallpaperManager =
                WallpaperManager.getInstance(context)

            val flags = when (target.lowercase()) {
                "home" -> WallpaperManager.FLAG_SYSTEM

                "lock" -> WallpaperManager.FLAG_LOCK

                "both" ->
                    WallpaperManager.FLAG_SYSTEM or
                    WallpaperManager.FLAG_LOCK

                else -> throw Exception("Invalid wallpaper target")
            }

            val uri = Uri.parse(imageUri)

            val inputStream =
                context.contentResolver.openInputStream(uri)
                    ?: throw Exception("Cannot open wallpaper image")

            inputStream.use { stream ->
                wallpaperManager.setStream(
                    stream,
                    null,
                    true,
                    flags
                )
            }

            "Wallpaper applied successfully"
        }
    }
}
