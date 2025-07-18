import React, { useEffect, useState } from 'react';
import { AuthContex } from '../contex/AuthContex';
import {auth} from '../../firebase.config'
import { createUserWithEmailAndPassword, onAuthStateChanged, signOut, updateProfile } from 'firebase/auth';
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)


// create user
  const createUser = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password)
  }

  // update user
  const updateUser = (updateData) => {
    return updateProfile(auth.currentUser, updateData)
  }

  // on auth state change
  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => {
      unSubscribe()
    }
  }, [])
  
  // log out user
  const logOut = () => {
    return signOut(auth)
  }

  const authInfo = {
    createUser,
    user,
    loading,
    updateUser,
    setUser,
    logOut
  }

  return <AuthContex value={authInfo}>
    {children}
  </AuthContex>;
};

export default AuthProvider;