import type { Socket } from 'socket.io-client'

// O socket.io-client não reconecta quando o servidor encerra a conexão, como em um reinício.
export function reconnectAfterServerClose(socket: Socket) {
  let timer: ReturnType<typeof setTimeout> | undefined
  const onDisconnect = (reason: string) => {
    if (reason !== 'io server disconnect') return
    clearTimeout(timer)
    timer = setTimeout(() => socket.connect(), 1000 + Math.random() * 1000)
  }
  socket.on('disconnect', onDisconnect)
  return () => {
    clearTimeout(timer)
    socket.off('disconnect', onDisconnect)
  }
}
