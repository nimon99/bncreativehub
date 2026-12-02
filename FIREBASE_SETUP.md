# Firebase setup

The storefront and owner dashboard use Firebase's modular Web SDK 10.12.2 from Google's CDN. Serve the site over HTTPS (or localhost during development); opening the HTML files directly with `file://` does not support Firebase's module imports.

## Connect your Firebase project

1. Create a Firebase project and register a Web app.
2. Enable **Authentication → Email/Password**, create the owner's account, and enable **Cloud Firestore** and **Cloud Storage**.
3. Copy the Web app configuration from **Project settings → Your apps** into `firebase-config.js`. The web config is public client configuration; never put a service-account key in this project.
4. Deploy the included security rules from the project directory with the Firebase CLI:

   ```text
   firebase deploy --only firestore:rules,storage
   ```

5. In Firebase Authentication, copy the owner's **UID**. In Firestore, create `admins/{UID}` (the document ID must be the UID) with an `admin: true` field. The rules deliberately prohibit creating or editing admin records from the public client.
6. Publish the site to your HTTPS host. Sign in at `/admin.html`; create collections and products in the dashboard. The storefront listens to Firestore in real time, so banner, theme, store details, visible products, and collections update without a GitHub deployment.

## Data written by the dashboard

- `products/{productId}`: `title`, `description`, `category`, `price`, `discountPrice`, `sizes`, `stock`, `rating`, `reviewCount`, `reviews`, `images`, `badge`, and `isVisible`.
- `categories/{categoryId}`: `name`, `note`, `imageUrl`, and `isVisible`.
- `siteSettings/storefront`: `banner`, `theme`, `store`, and `about` maps.
- `orders/{orderId}`: existing order records with `customerId` (when available), `customerName`, `email`, `items`, `total`, `status`, and `createdAt`.
- `customers/{customerId}`: customer records with `uid`, `name`, `email`, `phone`, and `address`.
- `products/`, `categories/`, and `site/` in Storage: uploaded public storefront images. Uploads are restricted to image files under 10 MB by the included Storage rules.

Orders and customer records are read from Firestore and can be managed by the owner dashboard. The current storefront's checkout remains a demo and does not create orders or collect payment. Connect a trusted checkout/payment backend before accepting real customer orders; do not loosen Firestore rules to let unauthenticated visitors write arbitrary order documents.
