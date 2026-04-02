;; Example vault - wire NEXT_PUBLIC_STACKS_VAULT_* after deploy.
;; Expose functions your app calls via callTrustVault() / stx_callContract.

(define-public (ping)
  (ok true))
