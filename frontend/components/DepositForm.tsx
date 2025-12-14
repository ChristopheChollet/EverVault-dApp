// frontend/components/DepositForm.tsx
"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { contractAbi } from "@/constants";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function DepositForm({ contractAddress }: { contractAddress: string }) {
  const [amount, setAmount] = useState("");
  const { data: hash, isPending, writeContract } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  useEffect(() => {
    if (isSuccess) toast.success("Dépôt réussi !");
  }, [isSuccess]);

  const handleDeposit = () => {
    if (!amount) return;
    writeContract({
      address: contractAddress as `0x${string}`,
      abi: contractAbi as any,
      functionName: "deposit",
      args: [BigInt(parseFloat(amount) * 1e6)],
    } as any);
  };

  return (
    <div className="space-y-4">
      <Input
        type="number"
        placeholder="Montant en USDC"  // ✅ Label intégré dans le placeholder
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        disabled={isPending || isConfirming}
        className="w-full px-3 py-2 border rounded-md bg-gray-800"
      />
      <Button
        variant="default"
        size="default"
        onClick={handleDeposit}
        disabled={isPending || isConfirming || !amount}
        className="w-full bg-blue-600 hover:bg-blue-700"
      >
        {isPending ? "En attente..." : isConfirming ? "Confirmation..." : "Déposer"}
      </Button>
    </div>
  );
}
