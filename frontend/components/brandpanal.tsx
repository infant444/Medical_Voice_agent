// components/BrandPanel.tsx
export default function BrandPanel() {
  return (
    <div className="hidden md:flex w-1/2 flex-col justify-center rounded-l-2xl bg-gradient-to-br from-blue-600 to-blue-500 p-10 text-white">
      <h1 className="text-4xl font-bold"> Nexira</h1>

      <ul className="mt-6 ml-4 space-y-3 text-xl opacity-90">
        <li>✔ Data Analytics</li>
        <li>✔ Online Scheduling</li>
        <li>✔ OSHA Surveillance</li>
        <li>✔ Secure Reporting</li>
      </ul>
    </div>
  );
}
