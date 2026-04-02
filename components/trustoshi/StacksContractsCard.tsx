"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  hasStacksReputationContract,
  hasStacksVaultContract,
  stacksNetworkName,
  stacksReputation,
  stacksVault,
} from "@/lib/stacks/env";
import { readReputationProtocolVersion } from "@/lib/stacks/read-reputation";
import { getLocalStorage } from "@stacks/connect";
import { toast } from "sonner";

export function StacksContractsCard() {
  const [readResult, setReadResult] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const rep = hasStacksReputationContract();
  const vault = hasStacksVaultContract();

  const senderHint = () => {
    const stx = getLocalStorage()?.addresses?.stx?.[0]?.address;
    return stx ?? stacksReputation.address ?? "";
  };

  const onRead = async () => {
    setBusy(true);
    setReadResult(null);
    try {
      const v = await readReputationProtocolVersion(senderHint());
      if (v == null) {
        toast.message("Read skipped", {
          description: rep
            ? "Function missing or RPC error — align get-protocol-version with your Clarity contract."
            : "Set Stacks reputation contract env vars.",
        });
      } else {
        setReadResult(String(v));
        toast.success("Read-only call succeeded");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="border-violet-500/25">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-violet-200">
          Stacks ({stacksNetworkName}) · Clarity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-xs text-muted-foreground">
        <p>
          Reputation contract:{" "}
          <span className="font-mono text-[10px] text-foreground">
            {rep ? `${stacksReputation.address}.${stacksReputation.name}` : "—"}
          </span>
        </p>
        <p>
          Vault contract:{" "}
          <span className="font-mono text-[10px] text-foreground">
            {vault ? `${stacksVault.address}.${stacksVault.name}` : "—"}
          </span>
        </p>
        <Button
          type="button"
          size="sm"
          variant="outlineStrong"
          className="w-full border-violet-500/35 text-violet-200 hover:bg-violet-500/10"
          disabled={busy || !rep}
          onClick={onRead}
        >
          {busy ? "Reading…" : "Read protocol version (demo)"}
        </Button>
        {readResult != null && (
          <p className="rounded-md border border-border bg-muted/30 px-2 py-1 font-mono text-[11px] text-foreground">
            get-protocol-version → {readResult}
          </p>
        )}
        <p className="text-[10px] leading-relaxed">
          Wire <code className="text-muted-foreground">callTrustVault</code> from the client when your vault Clarity
          API is ready.
        </p>
      </CardContent>
    </Card>
  );
}
