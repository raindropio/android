import { useState, useEffect } from 'react'
import { Alert } from 'react-native'
import t from 't'
import { useDispatch } from 'react-redux'
import { loginWithJWT } from 'data/actions/user'

import { ScrollForm } from 'co/form'
import { ActivityIndicator } from 'co/native'

function AuthJWT({ route: { params={} }, navigation }) {
    const { token } = params
    const dispatch = useDispatch()
    const [error, setError] = useState()

    useEffect(()=>{
        dispatch(loginWithJWT(token, undefined, setError))
    }, [token, dispatch])

    useEffect(()=>{
        if (!error) return

        //opened by deep link on cold start there is nothing to go back to
        if (navigation.canGoBack())
            navigation.goBack()
        else
            navigation.replace('home')

        Alert.alert(t.s('error'), error.message)
    }, [error, navigation])

    return (
        <ScrollForm centerContent={true}>
            <ActivityIndicator color='blue' />
        </ScrollForm>
    )
}

AuthJWT.options = {
    headerShown: false,
    animation: 'fade',
    presentation: 'transparentModal',
    contentStyle: {
        backgroundColor: '#00000020'
    }
}

export default AuthJWT