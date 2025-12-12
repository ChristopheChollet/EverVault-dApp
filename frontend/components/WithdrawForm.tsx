// frontend/components/WithdrawForm.tsx
"use client";
import { Button } from "@/components/ui/button";
import { useWriteContract, useReadContract, useWaitForTransactionReceipt, useAccount } from "wagmi";
import { contractAbi } from "@/constants";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function WithdrawForm({ contractAddress }: { contractAddress: string }) {
  const [shares, setShares] = useState("");
  const { address } = useAccount();

  const { data: balance } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: contractAbi as any,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
  });

  const { data: hash, isPending, writeContract } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  useEffect(() => {
    if (isSuccess) {
      toast.success("Retrait réussi !");
    }
  }, [isSuccess]);

  const handleWithdraw = () => {
    if (!shares) return;
    writeContract({
      address: contractAddress as `0x${string}`,
      abi: contractAbi as any,
      functionName: "withdraw",
      args: [BigInt(shares)],
    } as any);
  };

  return (
    <div className="space-y-4">
      <p>Ton solde: {balance?.toString() ?? "0"}</p>
      <input
        type="number"
        placeholder="Nombre de parts"
        value={shares}
        onChange={(e) => setShares(e.target.value)}
        disabled={isPending || isConfirming}
        className="w-full px-3 py-2 border rounded-md"
      />
      <Button 
        variant="default" 
        size="default"
        className=""
        onClick={handleWithdraw} 
        disabled={isPending || isConfirming || !shares}
      >
        {isPending ? "En attente..." : isConfirming ? "Confirmation..." : "Retirer"}
      </Button>
    </div>
  );
}
