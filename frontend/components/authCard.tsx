export default function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="
      w-full max-w-md rounded-2xl
      border border-gray-200 bg-white p-8
      shadow-sm
      dark:border-white/10 dark:bg-[#111827]
      flex flex-col justify-center items-center
    ">
      <h1 className="text-2xl font-semibold">
        {title}
      </h1>

      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {subtitle}
      </p>

      <div className="mt-6 space-y-4">
        {children}
      </div>

      <p className="mt-6 text-center text-xs text-gray-400">
        Nexira uses encrypted, secure medical-grade infrastructure.
      </p>
    </div>
  );
}
