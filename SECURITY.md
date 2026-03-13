# Security Notes

## Known Vulnerabilities

The project currently has 17 npm vulnerabilities (3 moderate, 14 high) in development dependencies:

- Most vulnerabilities are in `react-scripts` and its transitive dependencies
- These are development-time dependencies and do not affect production builds
- Running `npm audit fix --force` would break the build (downgrades to react-scripts@0.0.0)

### Recommendations:
1. Consider migrating to Vite or Next.js for better security and performance
2. For production, ensure you're serving the built static files, not running dev server
3. Monitor for updates to react-scripts that address these vulnerabilities

## Production Security Checklist:
- [ ] Change JWT_SECRET to a strong random value
- [ ] Update CORS origins to production domains only
- [ ] Enable HTTPS
- [ ] Set secure database credentials
- [ ] Configure proper email service credentials
- [ ] Enable rate limiting on API endpoints
- [ ] Add input validation and sanitization
- [ ] Implement proper session management
- [ ] Add security headers (CSP, HSTS, etc.)
