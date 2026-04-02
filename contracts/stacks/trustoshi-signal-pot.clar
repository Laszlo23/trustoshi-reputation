;; Trustoshi Signal Pot - STX donations (Stacks).
;; Deploy with Clarinet / stacks-cli; set env for your frontend contract id + name.

(define-constant ERR_ZERO u401)
(define-constant ERR_NOT_OWNER u403)

(define-data-var pot-owner principal tx-sender)
(define-data-var total-stx uint u0)
(define-data-var round-id uint u0)

(define-map donor-totals principal uint)

(define-read-only (get-total)
  (var-get total-stx))

(define-read-only (get-round)
  (var-get round-id))

(define-read-only (get-donor-total (who principal))
  (default-to u0 (map-get? donor-totals who)))

(define-read-only (get-owner)
  (var-get pot-owner))

;; Transfer STX from caller into contract balance; track totals.
(define-public (donate (amount uint))
  (begin
    (asserts! (> amount u0) (err ERR_ZERO))
    (try! (stx-transfer? amount tx-sender (as-contract tx-sender)))
    (var-set total-stx (+ (var-get total-stx) amount))
    (map-set donor-totals tx-sender (+ (get-donor-total tx-sender) amount))
    (ok true)))

(define-public (advance-round)
  (begin
    (asserts! (is-eq tx-sender (var-get pot-owner)) (err ERR_NOT_OWNER))
    (var-set round-id (+ (var-get round-id) u1))
    (ok (var-get round-id))))

(define-public (set-owner (new-owner principal))
  (begin
    (asserts! (is-eq tx-sender (var-get pot-owner)) (err ERR_NOT_OWNER))
    (var-set pot-owner new-owner)
    (ok true)))

;; Owner sends pot STX to a treasury address (principal).
(define-public (withdraw (amount uint) (recipient principal))
  (begin
    (asserts! (is-eq tx-sender (var-get pot-owner)) (err ERR_NOT_OWNER))
    (asserts! (<= amount (var-get total-stx)) (err ERR_ZERO))
    (try! (as-contract (stx-transfer? amount tx-sender recipient)))
    (var-set total-stx (- (var-get total-stx) amount))
    (ok true)))
