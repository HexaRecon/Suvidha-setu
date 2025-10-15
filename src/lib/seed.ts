// This file's content has been removed.
// The user seeding logic was intended for one-time development setup and was
// causing interference with the live authentication state by signing users
// in and out during client-side initialization.

import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';

export const seedInitialUsers = async (auth: Auth, firestore: Firestore) => {
    // Seeding is disabled to prevent auth state conflicts.
    console.log("User seeding is disabled.");
};
