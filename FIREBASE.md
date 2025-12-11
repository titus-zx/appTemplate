# SmartApp Template

## Firebase Hosting

This project is configured for Firebase Hosting.

### Deployment

```bash
# Login to Firebase
firebase login

# Initialize (first time only)
firebase init hosting

# Deploy
firebase deploy
```

### Access URLs

After deployment, your app will be accessible at:
- `https://your-project.web.app/index.html`
- `https://your-project.web.app/home.html`
- `https://your-project.web.app/sales.html`
- `https://your-project.web.app/customers.html`
- `https://your-project.web.app/products.html`

### Configuration

The `firebase.json` file is configured to:
- Serve files from the `src` directory
- Allow direct access to all `.html` files
- Cache static assets (JS, CSS, HTML) for 5 minutes
- Preserve clean URLs without redirects

This matches the local development server behavior where you can access any HTML file directly.
