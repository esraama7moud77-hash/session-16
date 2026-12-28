import LoginForm from "../components/LoginForm";

export default function Login() {
  return (
    <main className="min-h-screen p-5 bg-[#eee] md:p-12.5 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold">Welcome Back!</h1>
      <LoginForm />
    </main>
  );
}
