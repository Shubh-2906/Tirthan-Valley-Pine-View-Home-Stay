# Tirthan Valley Pine View Home Stay — website starter

## Run locally
Open `index.html` in a browser, or serve this folder with a local static server:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Included
- Responsive hospitality website with home, stay, gallery, experiences, booking enquiry, location and FAQ sections.
- All seven supplied property photographs in `assets/`.
- Date validation and guest enquiry form.
- WhatsApp deep-link support after the owner configures a number in `admin.html`.
- Gallery lightbox.
- Basic admin demo with enquiry display and CSV export.

## Important production work still required
This is a front-end starter/demo, not a live hotel reservation/payment platform. Enquiries are saved only in the visitor's browser localStorage and are not delivered to the property unless WhatsApp is configured. The admin page is not authenticated and is not safe to expose as a real management portal.

Before launch:
1. Confirm actual room names, inventory, amenities, prices, property address, map pin, policies, email, phone and WhatsApp number with the owner.
2. Connect a persistent database and secure admin authentication with role-based access.
3. Implement server-side availability checks and reservation conflict prevention.
4. Add Razorpay on the server: create orders server-side, verify signatures and webhooks server-side, and never trust browser success messages or payment screenshots.
5. Add email/SMS notifications, privacy policy, terms, cancellation/refund policy and backups.
6. Replace demo text and placeholder content with owner-approved information.

## Payment integration
No payment gateway is activated and no payment is collected by this starter. To enable UPI/QR and automatic verification, the owner must provide/activate a Razorpay merchant account and configure API credentials and webhook secrets in a secure server environment. Never put secrets in frontend JavaScript.
