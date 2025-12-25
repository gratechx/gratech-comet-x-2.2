#!/bin/bash
# Branch Protection Setup Script for Gratech Comet-X
# This script configures branch protection rules for the main branch

set -e

OWNER="Grar00t"
REPO="gratech-comet-x"
BRANCH="main"

echo "🔒 Setting up branch protection for ${OWNER}/${REPO}:${BRANCH}"
echo ""

# Check if gh CLI is installed
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI (gh) is not installed"
    echo "Please install it from: https://cli.github.com/"
    exit 1
fi

# Check if authenticated
if ! gh auth status &> /dev/null; then
    echo "❌ Not authenticated with GitHub CLI"
    echo "Please run: gh auth login"
    exit 1
fi

echo "✅ GitHub CLI is installed and authenticated"
echo ""

# Configure branch protection
echo "📋 Configuring branch protection rules..."
echo ""

# Note: Using gh api because gh repo edit doesn't support all protection options
gh api -X PUT "/repos/${OWNER}/${REPO}/branches/${BRANCH}/protection" \
  -H "Accept: application/vnd.github+json" \
  -f required_status_checks[strict]=true \
  -f required_status_checks[contexts][]=CodeQL \
  -f required_status_checks[contexts][]=build-deploy \
  -f required_status_checks[contexts][]=build-scan-push \
  -f required_status_checks[contexts][]=Security Scan \(Trivy\) \
  -f required_status_checks[contexts][]=deploy \
  -f enforce_admins=true \
  -f required_pull_request_reviews[required_approving_review_count]=1 \
  -f required_pull_request_reviews[dismiss_stale_reviews]=true \
  -f required_pull_request_reviews[require_code_owner_reviews]=false \
  -f required_pull_request_reviews[require_last_push_approval]=true \
  -f restrictions=null \
  -f allow_force_pushes=false \
  -f allow_deletions=false \
  -f block_creations=false \
  -f required_conversation_resolution=true \
  -f lock_branch=false \
  -f allow_fork_syncing=true

echo ""
echo "✅ Branch protection rules configured successfully!"
echo ""
echo "📋 Protection rules applied:"
echo "  • Require pull request reviews (1 approval required)"
echo "  • Dismiss stale reviews on new commits"
echo "  • Require approval of the most recent push"
echo "  • Required status checks:"
echo "    - CodeQL"
echo "    - build-deploy (CI-CD Azure OIDC)"
echo "    - build-scan-push (Docker GHCR)"
echo "    - Security Scan (Trivy)"
echo "    - deploy (GitHub Pages + Azure Static Web)"
echo "  • Enforce rules for administrators"
echo "  • Require conversation resolution before merging"
echo "  • Block force pushes"
echo "  • Block branch deletion"
echo ""
echo "🎉 Branch protection setup complete!"
echo ""
echo "You can view the settings at:"
echo "https://github.com/${OWNER}/${REPO}/settings/branches"
