import Main from '@src/components/layout/Main';
import AuthLeftSection from '@src/features/auth/components/AuthLeftSection';
import LoginForm from '@src/features/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <Main className='flex h-screen'>
      <AuthLeftSection
        title='Your next chapter starts here.'
        subtitle='Join thousands of readers tracking their journeys and discovering their next favorite story.'
      />
      <LoginForm />
    </Main>
  );
}
