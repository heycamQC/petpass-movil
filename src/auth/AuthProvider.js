import { useEffect,useState } from 'react'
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
  async function saveProfile(body){const result=await authRequest('me','PUT',body);setUser(result);return result}
  async function clear(){
    setToken('');setUser(null);setStatus('guest')
    try {await storageOperation(()=>SecureStore.deleteItemAsync(KEY))} catch {setStorageWarning('No se pudo limpiar el almacenamiento; el servidor ya invalidó la sesión.')}
  }
  async function logout(){await authRequest('logout','POST');await clear()}
  async function changePassword(body){await authRequest('password','PUT',body);await clear()}
  const value={user,status,storageWarning,login:body=>authenticate('login',body),register:body=>authenticate('register',body),saveProfile,logout,changePassword,retry:()=>{setStatus('loading');setRetryCount(n=>n+1)}}
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
