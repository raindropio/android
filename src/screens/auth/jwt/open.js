import { Alert } from 'react-native'
import t from 't'
import { InAppBrowser } from 'react-native-inappbrowser-reborn'
import { API_ENDPOINT_URL } from 'data/constants/app'

const deeplink = 'rnio://jwt'

//result comes back as rnio://jwt?token= deep link, `jwt` screen picks it up (even if app was killed meanwhile)
export default async function(provider) {
    try {
        await InAppBrowser.openAuth(
            `${API_ENDPOINT_URL}auth/${provider}?redirect=${encodeURIComponent(`${API_ENDPOINT_URL}auth/jwt?done_uri=${deeplink}`)}`,
            deeplink,
            {
                showTitle: false,
                enableUrlBarHiding: true,
                enableDefaultShare: false,
                //otherwise browser is destroyed when user leaves to get a verification code
                showInRecents: true
            }
        )
    } catch(error) {
        Alert.alert(t.s('error'), error?.message)
    }
}