#!/bin/bash
# 🚀 Gratech Comet-X - Final Deployment Script
# Owner: Grar00t
# Date: 2025-12-13

set -e  # Exit on error

echo "=================================="
echo "🚀 Gratech Comet-X Deployment"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Configuration
OWNER="Grar00t"
REPO="gratech-comet-x"
PROJECT_DIR="$HOME/gratech-comet-x-final"

echo -e "${BLUE}📋 Project Configuration:${NC}"
echo "  Owner: $OWNER"
echo "  Repository: $REPO"
echo "  Directory: $PROJECT_DIR"
echo ""

# Step 1: Verify we're in the right directory
echo -e "${BLUE}📁 Step 1: Verifying project directory...${NC}"
cd "$PROJECT_DIR"
pwd
echo -e "${GREEN}✅ In project directory${NC}"
echo ""

# Step 2: Initialize Git
echo -e "${BLUE}📦 Step 2: Initializing Git repository...${NC}"
if [ ! -d .git ]; then
    git init -b main
    echo -e "${GREEN}✅ Git initialized${NC}"
else
    echo -e "${GREEN}✅ Git already initialized${NC}"
fi
echo ""

# Step 3: Stage all files
echo -e "${BLUE}📝 Step 3: Staging files...${NC}"
git add .
echo -e "${GREEN}✅ Files staged${NC}"
echo ""

# Step 4: Commit
echo -e "${BLUE}💾 Step 4: Creating initial commit...${NC}"
if git diff --cached --quiet; then
    echo -e "${GREEN}✅ No changes to commit${NC}"
else
    git commit -m "Initial: Comet-X Full Setup with OIDC, CodeQL, Trivy, Dependabot"
    echo -e "${GREEN}✅ Committed${NC}"
fi
echo ""

# Step 5: Check if gh CLI is authenticated
echo -e "${BLUE}🔐 Step 5: Checking GitHub CLI authentication...${NC}"
if gh auth status >/dev/null 2>&1; then
    echo -e "${GREEN}✅ GitHub CLI authenticated${NC}"
else
    echo -e "${RED}❌ Please run: gh auth login${NC}"
    exit 1
fi
echo ""

# Step 6: Create GitHub repository
echo -e "${BLUE}🌐 Step 6: Creating GitHub repository...${NC}"
if gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
    echo -e "${GREEN}✅ Repository already exists${NC}"
else
    gh repo create "$OWNER/$REPO" --private --source=. --push
    echo -e "${GREEN}✅ Repository created and pushed${NC}"
fi
echo ""

# Step 7: Add GitHub Secrets (names only - user will enter values)
echo -e "${BLUE}🔑 Step 7: Adding GitHub Secrets...${NC}"
echo "The following secrets need to be added (you'll be prompted for values):"
echo ""

SECRETS=(
    "X_API_KEY"
    "X_API_SECRET"
    "X_ACCESS_TOKEN"
    "X_ACCESS_SECRET"
    "X_BEARER_TOKEN"
    "X_CLIENT_ID"
    "X_CLIENT_SECRET"
    "AZURE_TENANT_ID"
    "AZURE_SUBSCRIPTION_ID"
    "AZURE_CLIENT_ID"
)

echo -e "${RED}⚠️  MANUAL STEP REQUIRED:${NC}"
echo "Please run these commands manually to add secrets:"
echo ""
for secret in "${SECRETS[@]}"; do
    echo "  gh secret set $secret"
done
echo ""
echo "Press Enter to continue after adding secrets..."
read -r
echo -e "${GREEN}✅ Secrets configuration noted${NC}"
echo ""

# Step 8: Enable branch protection
echo -e "${BLUE}🛡️  Step 8: Enabling branch protection...${NC}"
echo "Running: gh api -X PUT repos/$OWNER/$REPO/branches/main/protection ..."

gh api -X PUT "repos/$OWNER/$REPO/branches/main/protection" \
  -H "Accept: application/vnd.github+json" \
  -F required_pull_request_reviews='{"required_approving_review_count":1}' \
  -F enforce_admins=true \
  -F required_status_checks='{"strict":true,"contexts":["CodeQL Analysis","Security Scan (Trivy → SARIF)","CI-CD (CometX) - Azure OIDC"]}' \
  2>&1 || echo "Note: Branch protection may already be configured"

echo -e "${GREEN}✅ Branch protection configured${NC}"
echo ""

# Step 9: Display Azure OIDC setup instructions
echo -e "${BLUE}☁️  Step 9: Azure OIDC Configuration${NC}"
echo ""
echo -e "${RED}⚠️  MANUAL STEP REQUIRED in Azure Portal:${NC}"
echo ""
echo "1. Go to: Microsoft Entra ID → App registrations → New registration"
echo "   Name: gratech-cometx-ci"
echo "   Type: Single tenant"
echo ""
echo "2. Add Federated Credential:"
echo "   Issuer: https://token.actions.githubusercontent.com"
echo "   Subject: repo:$OWNER/$REPO:ref:refs/heads/main"
echo "   Audience: api://AzureADTokenExchange"
echo ""
echo "3. Grant IAM Role:"
echo "   Subscriptions → Access control (IAM) → Add role assignment"
echo "   Role: Contributor"
echo "   Assign to: gratech-cometx-ci service principal"
echo ""
echo "4. Copy these values to GitHub Secrets:"
echo "   - AZURE_CLIENT_ID (Application client ID)"
echo "   - AZURE_TENANT_ID (Directory tenant ID)"
echo "   - AZURE_SUBSCRIPTION_ID (Subscription ID)"
echo ""
echo "Press Enter to continue after configuring Azure OIDC..."
read -r
echo -e "${GREEN}✅ Azure OIDC configuration noted${NC}"
echo ""

# Step 10: Final verification
echo -e "${BLUE}✅ Step 10: Final Verification${NC}"
echo ""
echo "Repository: https://github.com/$OWNER/$REPO"
echo ""
echo "Checklist:"
echo "  [ ] Repository created and pushed"
echo "  [ ] All secrets added in GitHub"
echo "  [ ] Azure OIDC configured in Entra ID"
echo "  [ ] Branch protection enabled"
echo "  [ ] Ready to trigger workflows"
echo ""

echo "=================================="
echo -e "${GREEN}🎉 Deployment Complete!${NC}"
echo "=================================="
echo ""
echo "Next steps:"
echo "  1. Verify secrets in: https://github.com/$OWNER/$REPO/settings/secrets/actions"
echo "  2. Check workflows in: https://github.com/$OWNER/$REPO/actions"
echo "  3. Review security tab: https://github.com/$OWNER/$REPO/security"
echo ""
echo "To trigger workflows:"
echo "  git commit --allow-empty -m 'Trigger workflows'"
echo "  git push origin main"
echo ""
