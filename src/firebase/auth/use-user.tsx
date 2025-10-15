
'use client';

import { useSyncExternalStore } from 'react';
import { Auth, User, onAuthStateChanged } from 'firebase/auth';

export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

let _auth: Auth | null = null;
let _listeners: (() => void)[] = [];

// The state is now a single, stable object.
let _snapshot: UserHookResult = {
  user: null,
  isUserLoading: true,
  userError: null,
};

function _subscribe(listener: () => void): () => void {
  _listeners.push(listener);
  return () => {
    _listeners = _listeners.filter(l => l !== listener);
  };
}

// This function now returns the same object reference every time.
function _getSnapshot(): UserHookResult {
  return _snapshot;
}

let _unsubscribe: (() => void) | null = null;

function _init(auth: Auth) {
  if (_auth === auth) {
    return;
  }
  _auth = auth;

  if (_unsubscribe) {
    _unsubscribe();
  }

  // Initialize state immediately with the current user.
  _snapshot = {
    user: auth.currentUser,
    isUserLoading: !auth.currentUser, // If there's a user, we might not be loading. onAuthStateChanged will confirm.
    userError: null
  };
  
  _unsubscribe = onAuthStateChanged(
    auth,
    (user) => {
      // Mutate the properties of the snapshot, but not the snapshot object itself.
      _snapshot = { user, isUserLoading: false, userError: null };
      _listeners.forEach(l => l());
    },
    (error) => {
      _snapshot = { user: null, isUserLoading: false, userError: error };
      _listeners.forEach(l => l());
    }
  );
}

/**
 * Hook specifically for accessing the authenticated user's state.
 * This provides the User object, loading status, and any auth errors.
 * @param {Auth} auth - The Firebase Auth instance.
 * @returns {UserHookResult} Object with user, isUserLoading, userError.
 */
export const useUser = (auth?: Auth): UserHookResult => {
  if (auth) {
    _init(auth);
  }
  
  // useSyncExternalStore now correctly receives a stable snapshot, preventing infinite loops.
  // The third argument, getServerSnapshot, is required for server rendering.
  return useSyncExternalStore(_subscribe, _getSnapshot, _getSnapshot);
};
