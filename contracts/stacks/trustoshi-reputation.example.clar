;; Example Clarity contract - deploy to testnet/mainnet and set:
;; NEXT_PUBLIC_STACKS_REPUTATION_CONTRACT_ADDRESS + _NAME

(define-constant PROTOCOL_VERSION u1)

(define-read-only (get-protocol-version)
  PROTOCOL_VERSION)

;; Extend with maps for reputation scores keyed by principal or hash.
