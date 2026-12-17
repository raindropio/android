import { APP_DOMAIN } from 'data/constants/app'

const TIMEOUT = 10000

export default async function external(link) {
    try {
        const { hostname } = new URL(link)
        if (hostname != APP_DOMAIN && !hostname.endsWith(`.${APP_DOMAIN}`))
            return link

        const res = await fetch(link, {
            method: 'HEAD',
            credentials: 'include',
            signal: AbortSignal.timeout(TIMEOUT)
        })
        return res.url || link
    } catch(e) {
        console.log(e)
        return link
    }
}