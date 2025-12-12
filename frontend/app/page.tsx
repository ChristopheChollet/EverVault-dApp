// frontend/app/page.tsx
import Header from "@/components/Header";
import DepositForm from "@/components/DepositForm";
import WithdrawForm from "@/components/WithdrawForm";

export default function Home() {
  const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <Header />
      <main className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">EverVault</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Déposer</h2>
            <DepositForm contractAddress={contractAddress} />
          </div>
          <div className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Retirer</h2>
            <WithdrawForm contractAddress={contractAddress} />
          </div>
        </div>
      </main>
    </div>
  );
}
