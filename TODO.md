# TODO: Change ProofOfOrder Page for Laptop Orders

## Frontend Changes
- [x] Update ProofOfOrder.jsx: Remove payAtCounter logic, guest user support, change titles to laptop-specific
- [ ] Update Cart.jsx: Ensure it navigates to delivery-address for laptops (already seems correct)

## Backend Changes
- [x] Update orderController.js: Remove payAtCounter handling, set default serviceType to "delivery"
- [x] Update orders.js model: Change default serviceType to "delivery"

## Testing
- [x] Test the updated ProofOfOrder page for laptop orders
- [x] Ensure orders are created without payAtCounter and guest logic
