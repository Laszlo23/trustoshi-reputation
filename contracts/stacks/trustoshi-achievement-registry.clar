;; On-chain registry for achievement / ordinal commitment hashes (Stacks).
;; Bitcoin ordinals are inscribed on L1; store keccak-equivalent buff32 anchors here for app indexers.

(define-constant ERR_ALREADY u1)
(define-constant ERR_NOT_FOUND u2)
(define-constant ERR_NOT_OWNER u3)

(define-data-var registry-owner principal tx-sender)

(define-map records (buff 32)
  { submitter: principal, meta-hash: (buff 32), revoked: bool })

(define-read-only (get-record (commitment (buff 32)))
  (map-get? records commitment))

(define-read-only (get-owner)
  (var-get registry-owner))

(define-public (commit-achievement (commitment (buff 32)) (meta-hash (buff 32)))
  (begin
    (asserts! (is-none (map-get? records commitment)) (err ERR_ALREADY))
    (map-set records commitment {
      submitter: tx-sender,
      meta-hash: meta-hash,
      revoked: false
    })
    (ok true)))

(define-public (revoke (commitment (buff 32)))
  (begin
    (asserts! (is-eq tx-sender (var-get registry-owner)) (err ERR_NOT_OWNER))
    (match (map-get? records commitment)
      record (begin
        (map-set records commitment (merge record { revoked: true }))
        (ok true))
      (err ERR_NOT_FOUND))))

(define-public (set-owner (new-owner principal))
  (begin
    (asserts! (is-eq tx-sender (var-get registry-owner)) (err ERR_NOT_OWNER))
    (var-set registry-owner new-owner)
    (ok true)))
