'use client';

import { useRouter } from 'next/navigation';

import { Suspense, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { USER_CACHE_KEY } from 'hooks/use-user';
import useSWR from 'swr';
import { SWRConfig } from 'swr';

import Loader from 'components/loader/loader';

import fetcher from 'lib/fetcher';

const AuthContext = createContext<any>(null);

const fetchSession = async (supabase: ReturnType<typeof createClientComponentClient>) => {
	try {
		const { data: session, error } = await supabase.auth.getSession();
		if (error) throw error;
		return session;
	} catch (error) {
		console.error('Session fetch error:', error);
		return null;
	}
};

export const AuthProvider = (props: any) => {
	const { accessToken, initialUser, children, ...others } = props;
	const router = useRouter();
	const supabase = createClientComponentClient<any, never, any>();

	const [isConnected, setIsConnected] = useState(true);
	const [isReconnecting, setIsReconnecting] = useState(false);

	useEffect(() => {
		const searchParams = new URLSearchParams(window.location.hash.replace('#', ''));
		const access_token = searchParams.get('access_token');
		const refresh_token = searchParams.get('refresh_token');

		if (access_token && refresh_token) {
			supabase.auth.setSession({ access_token, refresh_token });
			router.push('/');
		} else if (!accessToken) {
			router.push('/app/signin');
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const { data: session, mutate: mutateSession } = useSWR('auth-session', () => fetchSession(supabase), {
		suspense: true,
		revalidateOnFocus: false,
		fallbackData: null,
		onError: () => setIsConnected(false),
		onSuccess: () => setIsConnected(true),
	});

	const { data: userData, mutate: mutateUser } = useSWR(session ? USER_CACHE_KEY : null, fetcher, {
		revalidateOnFocus: false,
		fallbackData: initialUser || null,
		onError: () => setIsConnected(false),
		onSuccess: () => setIsConnected(true),
	});

	const mutate = useCallback(async () => {
		try {
			await mutateSession();
			if (session) {
				await mutateUser();
			}
			return true;
		} catch (error) {
			console.error('Mutation error:', error);
			return false;
		}
	}, [mutateSession, mutateUser, session]);

	useEffect(() => {
		if (!session) return;

		const { data: authListener } = supabase.auth.onAuthStateChange((event, currentSession) => {
			setTimeout(() => {
				if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
					mutate();
				}
				if (event === 'SIGNED_OUT') {
					window.location.href = '/app/signin';
				}
			}, 0);
		});

		const handleOnline = async () => {
			if (!isConnected) {
				console.log('🔄 Reconnecting...');
				setIsReconnecting(true);
				const success = await mutate();
				if (success) setIsConnected(true);
				setIsReconnecting(false);
			}
		};

		const handleOffline = () => {
			setIsConnected(false);
		};

		window.addEventListener('online', handleOnline);
		window.addEventListener('offline', handleOffline);

		return () => {
			authListener?.subscription.unsubscribe();
			window.removeEventListener('online', handleOnline);
			window.removeEventListener('offline', handleOffline);
		};
	}, [supabase, mutate, session, isConnected]);

	const value = useMemo(
		() => ({
			session,
			user: userData || initialUser,
			isConnected,
			isReconnecting,
			signOut: async () => {
				await supabase.auth.signOut();
				router.push('/app/signin');
			},
			mutate,
		}),
		[session, userData, initialUser, isConnected, isReconnecting, supabase, mutate, router]
	);

	return (
		<AuthContext.Provider value={value} {...others}>
			<SWRConfig
				value={{
					fetcher,
					dedupingInterval: 5000,
					focusThrottleInterval: 5000,
					onError: (error) => {
						console.error('SWR global error:', error);
						if (error instanceof Error && error.message.includes('fetch')) {
							setIsConnected(false);
						}
					},
				}}
			>
				<Suspense fallback={<Loader />}>{children}</Suspense>
			</SWRConfig>

			{!isConnected && (
				<div className="fixed top-0 left-0 w-full bg-red-500 text-white text-center p-2 z-50">
					⚠️ Connection Lost! {isReconnecting ? 'Reconnecting...' : 'Check your internet connection.'}
				</div>
			)}
		</AuthContext.Provider>
	);
};

export const useUser = () => {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error('useUser must be used within an AuthProvider.');
	}
	return {
		user: context.user,
		session: context.session,
		isConnected: context.isConnected,
		isReconnecting: context.isReconnecting,
		mutate: context.mutate,
		signOut: context.signOut,
	};
};
