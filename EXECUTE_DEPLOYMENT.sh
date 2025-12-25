#!/bin/bash
set -e

echo "=== 🚀 Gratech Comet-X - Full Deployment ==="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 Step 1: Initialize Git Repository${NC}"
git init -b main
git add .
git commit -m "Initial: Gratech Comet-X Full Setup

- Three-Lobe Architecture (Executive/Sensory/Cognitive)
- GitHub Actions Workflows (CodeQL, Azure OIDC, Trivy, Docker)
- Dependabot with groups
- Security policies
- Branch protection ready"

echo -e "${GREEN}✅ Git initialized${NC}"
echo ""

echo -e "${BLUE}📋 Step 2: Create GitHub Repository${NC}"
echo "Command to execute manually:"
echo "gh repo create Grar00t/gratech-comet-x --private --source=. --push"
echo ""

echo -e "${BLUE}�� Step 3: Add GitHub Secrets${NC}"
echo "Execute these commands to add secrets (you'll be prompted for values):"
echo ""
echo "gh secret set X_API_KEY"
echo "gh secret set X_API_SECRET"
echo "gh secret set X_ACCESS_TOKEN"
echo "gh secret set X_ACCESS_SECRET"
echo "gh secret set X_BEARER_TOKEN"
echo "gh secret set X_CLIENT_ID"
echo "gh secret set X_CLIENT_SECRET"
echo "gh secret set AZURE_TENANT_ID"
echo "gh secret set AZURE_SUBSCRIPTION_ID"
echo "gh secret set AZURE_CLIENT_ID"
echo ""

echo -e "${BLUE}📋 Step 4: Enable Branch Protection${NC}"
echo "Command to execute after pushing to GitHub:"
echo ""
cat << 'PROTECTION'
gh api -X PUT repos/Grar00t/gratech-comet-x/branches/main/protection \
  -H "Accept: application/vnd.github+json" \
  -F required_pull_request_reviews='{"required_approving_review_count":1}' \
  -F enforce_admins=true \
  -F required_status_checks='{"strict":true,"contexts":["CodeQL Analysis","Security Scan (Trivy)","CI-CD (CometX) - Azure OIDC"]}'
PROTECTION
echo ""

echo -e "${BLUE}📋 Step 5: Azure OIDC Setup${NC}"
echo "In Azure Portal:"
echo "1. Microsoft Entra ID → App registrations → New registration"
echo "2. Name: gratech-cometx-ci"
echo "3. Add Federated Credential:"
echo "   - Issuer: https://token.actions.githubusercontent.com"
echo "   - Subject: repo:Grar00t/gratech-comet-x:ref:refs/heads/main"
echo "   - Audience: api://AzureADTokenExchange"
echo "4. Grant 'Contributor' role on subscription"
echo ""

echo -e "${GREEN}=== ✅ Setup Complete! ===${NC}"
echo ""
echo "Next steps:"
echo "1. Review the files created"
echo "2. Execute the commands above manually"
echo "3. Verify workflows in GitHub Actions"
echo "4. Check Security tab for CodeQL and Trivy results"
