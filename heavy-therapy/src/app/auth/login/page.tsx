import { LoginForm } from '@/components/auth/LoginForm';
import { GoogleLoginButton } from '@/components/auth/GoogleLoginButton';
export default function LoginPage(){ return <main className="px-[6vw] pb-24 pt-36"><h1 className="heavy-title mb-8 text-center text-6xl">Login</h1><div className="mx-auto max-w-md"><LoginForm/><div className="mt-4"><GoogleLoginButton/></div></div></main>; }
