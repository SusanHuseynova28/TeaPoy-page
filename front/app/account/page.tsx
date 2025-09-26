"use client"
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  createdAt?: string;
}

const Account = () => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/signup');
      return;
    }

    try {
      const parsedUser: User = JSON.parse(userData);
      setUser(parsedUser);
    } catch (error) {
      console.error('Error parsing user data:', error);
      router.push('/signup');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/signup');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center">
          <img
            className="mx-auto h-32 w-32 rounded-full border-4 border-indigo-100 object-cover"
            src={user.profileImage}
            alt={`${user.firstName} ${user.lastName}`}
            onError={(e) => {
              e.currentTarget.src = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=indigo&color=white&size=128`;
            }}
          />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Welcome, {user.firstName}!
          </h2>
          <p className="mt-2 text-lg text-gray-600">{user.email}</p>
          <p className="mt-1 text-sm text-gray-500">
            Member since: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'}
          </p>
         <Link href="/" passHref>
  <button
    onClick={handleLogout}
    className="mt-6 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
  >
    Logout
  </button>
</Link>

        </div>
      </div>
    </div>
  );
};

export default Account;