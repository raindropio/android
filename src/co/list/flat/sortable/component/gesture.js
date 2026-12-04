import { usePanGesture } from 'react-native-gesture-handler'
import { scheduleOnRN } from 'react-native-worklets'

export default function useSortableGesture({ sortEnabled, onTouchStart, onTouchEnd, windowX, windowY }) {
    return usePanGesture({
        enabled: sortEnabled,
        activateAfterLongPress: 500,
        onActivate: ({ x, y }) => {
            windowX.set(x)
            windowY.set(y)

            scheduleOnRN(onTouchStart, { x, y })
        },
        onUpdate: ({ x, y }) => {
            windowX.set(x)
            windowY.set(y)
        },
        onTouchesUp: ({ x, y }) => {
            scheduleOnRN(onTouchEnd, { x, y })
        },
        onTouchesCancel: ()=>{
            scheduleOnRN(onTouchEnd)
        }
    })
}