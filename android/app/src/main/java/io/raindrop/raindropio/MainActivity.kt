package io.raindrop.raindropio

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate

import android.content.Intent
import android.os.Bundle

import io.raindrop.raindropio.fcm.FCM

class MainActivity : ReactActivity() {
    /**
     * Returns the name of the main component registered from JavaScript. This is used to schedule
     * rendering of the component.
     */
    override fun getMainComponentName(): String = "app"

    // react-native-screens
    override fun onCreate(savedInstanceState: Bundle?) {
        FCM.init(this)
        super.onCreate(null) // or super.onCreate(null) with react-native-screens
    }

    /**
     * Returns the instance of the [ReactActivityDelegate].
     */
    override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)

    override fun onStart() {
        super.onStart()
        FCM.onIntent(intent, this)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        FCM.onIntent(intent, this)
    }
}