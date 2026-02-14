'use client';
import { NotificationProvider, ThemeProvider } from '@/common';
import { configureFakeBackend } from '@/common/api';
import { AuthProvider } from '@/common/context/useAuthContext';
import type { ChildrenType } from '@/types/component-props';
import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import dynamic from 'next/dynamic'
// const LayoutProvider = dynamic(() => import('@/context/useLayoutContext').then((mod) => mod.LayoutProvider), { ssr: false })

configureFakeBackend();
const AppProvidersWrapper = ({ children }: ChildrenType) => {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: { retry: false, refetchOnWindowFocus: false },
				},
			})
	);

	useEffect(() => {
		const splashElement = document.querySelector<HTMLDivElement>('#__next_splash');
		const splashScreen = document.querySelector('#splash-screen');

		if (!splashElement || !splashScreen) return;

		const handleMutations = (mutationsList: MutationRecord[]) => {
			for (const mutation of mutationsList) {
				if (mutation.type === 'childList' && splashElement.hasChildNodes()) {
					splashScreen.classList.add('remove');
				}
			}
		};
		const observer = new MutationObserver(handleMutations);
		observer.observe(splashElement, { childList: true, subtree: true });
		if (splashElement.hasChildNodes()) {
			splashScreen.classList.add('remove');
		}

		return () => observer.disconnect();
	}, []);

	return (
		<AuthProvider>
			<QueryClientProvider client={queryClient}>
				<ThemeProvider>
					<NotificationProvider>{children}</NotificationProvider>
				</ThemeProvider>
			</QueryClientProvider>
		</AuthProvider>
	);
};
export default AppProvidersWrapper;
