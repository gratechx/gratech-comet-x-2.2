# ✅ Gratech Comet-X Deployment Checklist

Use this checklist to ensure all components are properly configured and deployed.

## 🔐 1. Prerequisites Setup

### Azure OIDC Configuration
- [ ] Created Azure AD App Registration
- [ ] Noted Application (client) ID
- [ ] Noted Directory (tenant) ID
- [ ] Noted Subscription ID
- [ ] Added Federated Credential with correct subject:
  ```
  repo:Grar00t/gratech-comet-x:ref:refs/heads/main
  ```
- [ ] Assigned Contributor role to Service Principal
- [ ] Verified OIDC connection with smoke test workflow

### GitHub Secrets
- [ ] `AZURE_CLIENT_ID` - Set ✓
- [ ] `AZURE_TENANT_ID` - Set ✓
- [ ] `AZURE_SUBSCRIPTION_ID` - Set ✓
- [ ] `X_API_KEY` - Set (if using X integration) ✓
- [ ] `X_API_SECRET` - Set (if using X integration) ✓
- [ ] `X_ACCESS_TOKEN` - Set (if using X integration) ✓
- [ ] `X_ACCESS_SECRET` - Set (if using X integration) ✓
- [ ] `X_BEARER_TOKEN` - Set (if using X integration) ✓
- [ ] `X_CLIENT_ID` - Set (if using X integration) ✓
- [ ] `X_CLIENT_SECRET` - Set (if using X integration) ✓

### GitHub Variables (Optional)
- [ ] `AZURE_RESOURCE_GROUP` - Set (default: rg-gratech-comet)
- [ ] `AZURE_STORAGE_ACCOUNT` - Set (default: stgratechcometweb)
- [ ] `AZURE_LOCATION` - Set (default: eastus)

---

## 🚀 2. Deployment Configuration

### GitHub Pages
- [ ] Enabled in repository settings (Settings → Pages)
- [ ] Source set to "GitHub Actions"
- [ ] Workflow file exists: `.github/workflows/pages.yml`
- [ ] Landing page exists: `docs/public/index.html`
- [ ] First deployment successful
- [ ] Site accessible at: https://grar00t.github.io/gratech-comet-x/
- [ ] SSL certificate valid (automatic via GitHub)

### Azure Static Web Apps
- [ ] Workflow file exists: `.github/workflows/azure-static-web.yml`
- [ ] OIDC secrets configured
- [ ] Resource group created in Azure
- [ ] Storage account created with static website enabled
- [ ] First deployment successful
- [ ] Site accessible at Azure Storage endpoint
- [ ] Verified $web container has content

### Azure Front Door (Optional - Advanced)
- [ ] Front Door profile created
- [ ] Endpoint configured
- [ ] Origin group pointing to storage account
- [ ] Route configured with HTTPS redirect
- [ ] Custom domain added (if applicable)
- [ ] DNS CNAME record configured
- [ ] SSL certificate provisioned
- [ ] WAF policy created and attached
- [ ] Verified site accessible through Front Door

---

## 🔒 3. Security Configuration

### Branch Protection
- [ ] Run setup script: `./scripts/setup-branch-protection.sh`
- [ ] OR manually configured at GitHub Settings → Branches
- [ ] Require pull request reviews enabled (1 approval)
- [ ] Required status checks configured:
  - [ ] CodeQL
  - [ ] CI-CD (CometX) - Azure OIDC
  - [ ] Security Scan (Trivy)
  - [ ] GitHub Pages deploy
  - [ ] Azure Static Web deploy
- [ ] Enforce for administrators enabled
- [ ] Block force pushes enabled
- [ ] Block branch deletion enabled
- [ ] Require conversation resolution enabled

### Security Scanning
- [ ] CodeQL workflow running successfully
- [ ] Trivy security scan running successfully
- [ ] Security tab showing scan results
- [ ] No CRITICAL vulnerabilities unresolved
- [ ] Dependabot enabled and configured
- [ ] Dependabot alerts reviewed

---

## 🔄 4. CI/CD Workflows

### Verify All Workflows Pass
- [ ] **CodeQL Analysis** - ✅ Passing
  - URL: https://github.com/Grar00t/gratech-comet-x/actions/workflows/codeql-analysis.yml
  - Last run: [Date]
  - Status: [Pass/Fail]

- [ ] **CI-CD Azure OIDC** - ✅ Passing
  - URL: https://github.com/Grar00t/gratech-comet-x/actions/workflows/deploy.yml
  - Last run: [Date]
  - Status: [Pass/Fail]

- [ ] **Docker → GHCR** - ✅ Passing
  - URL: https://github.com/Grar00t/gratech-comet-x/actions/workflows/docker-publish-ghcr.yml
  - Last run: [Date]
  - Status: [Pass/Fail]
  - Image available: `ghcr.io/grar00t/gratech-comet-x:latest`

- [ ] **Security Scan (Trivy)** - ✅ Passing
  - URL: https://github.com/Grar00t/gratech-comet-x/actions/workflows/security-trivy-sarif.yml
  - Last run: [Date]
  - Status: [Pass/Fail]
  - SARIF uploaded to Security tab

- [ ] **GitHub Pages** - ✅ Passing
  - URL: https://github.com/Grar00t/gratech-comet-x/actions/workflows/pages.yml
  - Last run: [Date]
  - Status: [Pass/Fail]
  - Deployment URL: https://grar00t.github.io/gratech-comet-x/

- [ ] **Azure Static Web** - ✅ Passing
  - URL: https://github.com/Grar00t/gratech-comet-x/actions/workflows/azure-static-web.yml
  - Last run: [Date]
  - Status: [Pass/Fail]
  - Deployment URL: [Azure Storage Endpoint]

- [ ] **OIDC Smoke Test** (Manual trigger) - ✅ Passing
  - URL: https://github.com/Grar00t/gratech-comet-x/actions/workflows/oidc-smoke-test.yml
  - Last run: [Date]
  - Status: [Pass/Fail]

---

## 🌐 5. DNS & Custom Domain (Optional)

### Azure DNS Configuration
- [ ] DNS zone created in Azure
- [ ] NS records added to domain registrar
- [ ] CNAME record for `www` pointing to Front Door
- [ ] CNAME record for `ai` pointing to Front Door
- [ ] TXT record for domain verification (_dnsauth)
- [ ] DNS propagation verified (24-48 hours)

### Custom Domain on Front Door
- [ ] Custom domain added to Front Door
- [ ] Domain validation completed
- [ ] SSL certificate provisioned
- [ ] HTTPS redirect working
- [ ] Site accessible at custom domain

---

## 📊 6. Monitoring & Verification

### Health Checks
```bash
# GitHub Pages
curl -I https://grar00t.github.io/gratech-comet-x/

# Azure Storage (replace with your account)
curl -I https://stgratechcometweb.z13.web.core.windows.net/

# Front Door (if configured)
curl -I https://ai.gratech.sa/
```

- [ ] GitHub Pages returns 200 OK
- [ ] Azure Storage returns 200 OK
- [ ] Front Door returns 200 OK (if configured)
- [ ] All pages load correctly
- [ ] Status badges display on README

### Status Badges Verification
Check README.md badges at: https://github.com/Grar00t/gratech-comet-x

- [ ] CI-CD Azure OIDC badge shows status
- [ ] CodeQL badge shows status
- [ ] Docker GHCR badge shows status
- [ ] Security Scan badge shows status
- [ ] GitHub Pages badge shows status
- [ ] Azure Static Web badge shows status

---

## 📝 7. Documentation Review

### Required Documentation
- [ ] README.md - Complete and up to date
- [ ] DEPLOYMENT_GUIDE.md - Reviewed
- [ ] docs/SETUP_GUIDE.md - Reviewed
- [ ] docs/AZURE_FRONTDOOR_SETUP.md - Reviewed (if using Front Door)
- [ ] SECURITY.md - Reviewed
- [ ] PULL_REQUEST_TEMPLATE.md - Exists
- [ ] All documentation links working

---

## 🎯 8. Testing & Validation

### Manual Testing
- [ ] Push to main branch triggers workflows
- [ ] PR to main runs required checks
- [ ] PR requires approval before merge
- [ ] Landing page displays correctly
- [ ] All links on landing page work
- [ ] Status badges update correctly
- [ ] Azure deployment completes successfully
- [ ] GitHub Pages deployment completes successfully

### Security Testing
- [ ] No secrets exposed in code
- [ ] HTTPS enforced on all endpoints
- [ ] WAF protecting application (if Front Door enabled)
- [ ] No CRITICAL vulnerabilities in latest scan
- [ ] Dependabot PRs being generated

---

## 🔄 9. Ongoing Maintenance

### Weekly Tasks
- [ ] Review Dependabot PRs
- [ ] Check Security tab for new alerts
- [ ] Verify all workflows still passing
- [ ] Review workflow run logs for errors

### Monthly Tasks
- [ ] Review and update dependencies
- [ ] Rotate Azure credentials (if using static credentials)
- [ ] Review access logs (if configured)
- [ ] Update documentation as needed

### Quarterly Tasks
- [ ] Review and update security policies
- [ ] Review branch protection rules
- [ ] Audit Azure resource costs
- [ ] Update CI/CD workflows if needed

---

## 📞 10. Support & Resources

### Getting Help
- Review logs: `gh run view --log`
- Check workflow status: `gh run list`
- Azure CLI: `az --help`
- GitHub Actions docs: https://docs.github.com/actions

### Useful Commands
```bash
# List all workflow runs
gh run list

# Watch a workflow run
gh run watch

# View workflow logs
gh run view --log

# List secrets
gh secret list

# Trigger workflow manually
gh workflow run deploy.yml

# Check Azure resources
az group list
az storage account list
az afd profile list
```

---

## ✅ Final Verification

Once all items above are checked:

- [ ] All workflows passing ✅
- [ ] All deployments successful ✅
- [ ] Security scanning active ✅
- [ ] Branch protection enabled ✅
- [ ] Documentation complete ✅
- [ ] Monitoring configured ✅
- [ ] Team notified ✅

**Deployment Status**: 🎉 **COMPLETE** 🎉

---

**Checklist Version**: 1.0  
**Last Updated**: 2025-12-13  
**Maintainer**: Grar00t
