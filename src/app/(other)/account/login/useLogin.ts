'use client';
import { useNotificationContext } from '@/common/context';
import { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthContext } from '@/common/context/useAuthContext';
import { useQuery } from '@/hooks';
import { useRouter } from 'next/navigation';
import * as yup from 'yup';

export const loginFormSchema = yup.object({
	email: yup.string().email('Please enter valid email').required('Please enter email'),
	password: yup.string().required('Please enter password'),
});

export type LoginFormFields = yup.InferType<typeof loginFormSchema>;

export default function useLogin() {
	const [loading, setLoading] = useState(false);
	const navigate = useRouter();

	const { isAuthenticated, login: loginAction } = useAuthContext();
	const { showNotification } = useNotificationContext();

	const queryParams = useQuery();

	const login = async (values: LoginFormFields) => {
		setLoading(true);
		try {
			await loginAction(values.email, values.password);
			navigate.push(queryParams['redirectTo'] ?? '/dashboards/analytics');
		} catch (error: any) {
			showNotification({ message: "Usuário ou senha incorreto", type: 'warning' });
		} finally {
			setLoading(false);
		}
	};

	return { loading, login, isAuthenticated };
}
