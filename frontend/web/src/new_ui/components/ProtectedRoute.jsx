import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ roleRequired, currentRole, children }){
  if(roleRequired && roleRequired !== currentRole) {
    return <Navigate to="/403" replace />;
  }
  return children;
}
