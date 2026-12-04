import Config from 'react-native-config'
import { GoogleSignin } from '@react-native-google-signin/google-signin'

export default async function() {
    GoogleSignin.configure({
        webClientId: `${Config.GOOGLE_CLIENT_ID_ANDROID}.apps.googleusercontent.com`, //GOOGLE_CLIENT_ID_ANDROID is OAuth 2.0 Client ID of Web Application type (not Android type!)
        offlineAccess: true,
        forceCodeForRefreshToken: true,
    })

    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true, autoResolve: true })

    await GoogleSignin.getCurrentUser()
    await GoogleSignin.signOut()

    const { type } = await GoogleSignin.signIn()
    if (type === 'cancelled')
        return null

    const { accessToken } = await GoogleSignin.getTokens()

    return {
        provider: 'google',
        token: '?access_token='+accessToken
    }
}