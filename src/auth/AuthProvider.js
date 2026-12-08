import { useCallback, useEffect, useRef, useState } from 'react'
import * as SecureStore from 'expo-secure-store'
import { AuthContext } from './AuthContext'
import { authRequest,getToken,setToken,setUnauthorizedHandler } from '../utils/apiClient'
const KEY='petpass.ecm.token'
let storageQueue=Promise.resolve()
function storageOperation(work) {
  const next=storageQueue.then(work)
  storageQueue=next.catch(()=>{})
  return next
}
export default function AuthProvider({children}) {
  const profileRevision = useRef(0)
  const profileWrite = useRef(null)
  const [user,setUser]=useState(null)
  const [status,setStatus]=useState('loading')
  const [retryCount,setRetryCount]=useState(0)
  const [storageWarning,setStorageWarning]=useState('')
  useEffect(()=>{
    let active=true
    setUnauthorizedHandler(()=>{
      setUser(null);setStatus('guest')
      storageOperation(()=>SecureStore.deleteItemAsync(KEY)).catch(()=>setStorageWarning('No se pudo limpiar el almacenamiento. La sesión fue invalidada.'))
    })
    async function restore() {
      try {
        const stored=await storageOperation(()=>SecureStore.getItemAsync(KEY))
        if (!active) return
        if (!stored) { setStatus('guest');return }
        setToken(stored)
        const value=await authRequest('me')
        if(active && getToken()){setUser(value);setStatus('ready')}
      } catch(e) {
        if(active) setStatus(e?.status === 401 ? 'guest' : 'offline')
      }
    }
    restore()
    return ()=>{active=false;setUnauthorizedHandler(()=>{})}
  },[retryCount])
  async function authenticate(path,body){
    const result=await authRequest(path,'POST',body)
    // No entrar al área privada si no se puede guardar el token de forma segura.
    await storageOperation(()=>SecureStore.setItemAsync(KEY,result.token))
    setToken(result.token);setUser(result.user);setStorageWarning('');setStatus('ready')
  }
  const refreshProfile = useCallback(async () => {
    const token = getToken()
    if (!token) throw new Error('Inicia sesión para continuar.')
    // Si se vuelve a Mi Cuenta durante un guardado, esperar su resultado.
    if (profileWrite.current) await profileWrite.current.catch(() => {})
    if (getToken() !== token) throw new Error('La sesión cambió.')
    const revision = ++profileRevision.current
    const updated = await authRequest('me')
    if (getToken() !== token || profileRevision.current !== revision) {
      throw new Error('La consulta ya no corresponde a la sesión actual.')
    }
    setUser(updated)
    return updated
  }, [])
  async function saveProfile(body) {
    const token = getToken()
    if (!token) throw new Error('Inicia sesión para continuar.')
    if (profileWrite.current) throw new Error('Hay un guardado en curso.')
    const revision = ++profileRevision.current
    const request = authRequest('me', 'PUT', body)
    profileWrite.current = request
    try {
      const updated = await request
      if (getToken() !== token || profileRevision.current !== revision) {
        throw new Error('La sesión cambió durante el guardado. Actualiza tus datos.')
      }
      setUser(updated)
      return updated
    } finally {
      if (profileWrite.current === request) profileWrite.current = null
    }
  }
  async function clear(){
    setToken('');setUser(null);setStatus('guest')
    try {await storageOperation(()=>SecureStore.deleteItemAsync(KEY))} catch {setStorageWarning('No se pudo limpiar el almacenamiento; el servidor ya invalidó la sesión.')}
  }
  async function logout(){await authRequest('logout','POST');await clear()}
  async function changePassword(body){await authRequest('password','PUT',body);await clear()}
  const value={user,status,storageWarning,login:body=>authenticate('login',body),register:body=>authenticate('register',body),refreshProfile,saveProfile,logout,changePassword,retry:()=>{setStatus('loading');setRetryCount(n=>n+1)}}
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
