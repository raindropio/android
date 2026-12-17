package io.raindrop.raindropio.extension

import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate

class ExtensionActivity : ReactActivity() {
    /**
     * Returns the name of the main component registered from JavaScript. This is used to schedule
     * rendering of the component.
     */
    override fun getMainComponentName(): String = "extension"

    // react-native-screens
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(null) // or super.onCreate(null) with react-native-screens
        overridePendingTransition(0, 0);
    }

    override fun finish() {
        super.finish()
        overridePendingTransition(0, 0) // No animation on finish
    }

    /**
     * Returns the instance of the [ReactActivityDelegate].
     */
    override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)
}