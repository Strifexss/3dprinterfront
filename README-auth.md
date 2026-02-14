# Auth (Next.js) - Simple HttpOnly Refresh + In-Memory Access Token

Este patch implementa autenticacao simples e segura no front:
- Refresh token em cookie HttpOnly (servidor).
- Access token somente em memoria (cliente).
- Fetch + TanStack Query.
- Rotas API do Next.js para mediar o auth server.

## Arquivos principais
- src/app/api/auth/login/route.ts
- src/app/api/auth/refresh/route.ts
- src/app/api/auth/logout/route.ts
- src/common/context/useAuthContext.tsx
- src/lib/authClient.ts
- src/lib/fetchWithAuth.ts
- src/hooks/useUser.ts

## Variaveis de ambiente
Defina no .env (ou .env.local):
- AUTH_SERVER_URL=http://localhost:8000
- AUTH_LOGIN_PATH=/oauth/token
- AUTH_REFRESH_PATH=/oauth/refresh
- AUTH_REVOKE_PATH=/oauth/revoke
- AUTH_REFRESH_MAX_AGE=2592000

Observacao:
- Se seu backend usa /login e /refresh, ajuste os paths acima.
- AUTH_REFRESH_MAX_AGE em segundos. Ex: 30 dias = 2592000.
- Se for cross-site (dominios diferentes), use SameSite=None + Secure.

## Onde adaptar chamadas ao auth server
As rotas Next fazem proxy para o auth server via:
- buildAuthUrl(AUTH_LOGIN_PATH) no login
- buildAuthUrl(AUTH_REFRESH_PATH) no refresh
- buildAuthUrl(AUTH_REVOKE_PATH) no logout (opcional)

Se seu auth server usa um contrato diferente, ajuste o body e as chaves
accessToken/refreshToken dentro das rotas em src/app/api/auth/*.

## Uso no login existente
A tela ja usa o hook useLogin. Ele foi integrado ao AuthContext.
No submit do formulario, basta manter o handler existente.
Depois do login, fazemos redirect para a rota desejada.

## Fetch com refresh automatico
Use o hook useFetchWithAuth:

```ts
import { useFetchWithAuth } from '@/lib/fetchWithAuth';

const fetchWithAuth = useFetchWithAuth();
const res = await fetchWithAuth('/api/me');
```

Se receber 401:
- Tenta refresh via /api/auth/refresh
- Atualiza access token em memoria
- Repete a requisicao uma vez

## Exemplo minimo com TanStack Query
useUser (exemplo):

```ts
import useUser from '@/hooks/useUser';

const { data, isLoading, error } = useUser();
```

A rota /api/me e apenas exemplo. Troque por sua rota real.

## SSR (getServerSideProps) - exemplo simples

```ts
export const getServerSideProps = async ({ req }) => {
  const cookie = req.headers.cookie ?? '';
  const res = await fetch('http://localhost:3000/api/auth/refresh', {
    method: 'POST',
    headers: { cookie },
  });

  if (!res.ok) {
    return {
      redirect: { destination: '/account/login', permanent: false },
    };
  }

  const { accessToken } = await res.json();
  // Use accessToken para chamar sua API protegida no SSR.
  return { props: {} };
};
```

Para app router (server components), use cookies() de next/headers
para ler o cookie e chamar /api/auth/refresh no server.

## Testes manuais sugeridos
1) Login valido: deve setar cookie HttpOnly e redirecionar.
2) Chamada protegida: usar fetchWithAuth e validar 200.
3) Expirar access token: simular 401 e verificar refresh automatico.
4) Logout: deve limpar cookie e remover access token em memoria.

## Boas praticas
- Access token curto (5-15 min). Refresh token mais longo.
- HTTPS em producao.
- Rotacao de refresh token e revogacao no auth server como proximo passo.
