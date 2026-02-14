Write-Host "Deploying SarahWebsite to Netlify..." -ForegroundColor Cyan
Write-Host "If this is your first deploy, Netlify will ask you to log in once." -ForegroundColor Yellow
npx --yes netlify-cli deploy --prod --dir .
