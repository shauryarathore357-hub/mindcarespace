import { AuthForms } from '../AuthForms';

export default function AuthFormsExample() {
  return (
    <AuthForms
      onLogin={(email, password) => console.log('Login:', { email, password })}
      onSignup={(name, email, password) => console.log('Signup:', { name, email, password })}
    />
  );
}