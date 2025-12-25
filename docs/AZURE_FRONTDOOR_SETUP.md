# Azure Front Door Setup Guide

## Overview
This guide will help you set up Azure Front Door with CDN for the Gratech Comet-X project, including custom domain configuration and SSL certificates.

## Prerequisites
- Azure subscription with OIDC configured
- Azure CLI installed locally (for manual setup)
- GitHub secrets configured:
  - `AZURE_CLIENT_ID`
  - `AZURE_TENANT_ID`
  - `AZURE_SUBSCRIPTION_ID`

## Setup Steps

### 1. Create Azure Front Door Profile

```bash
# Set variables
RESOURCE_GROUP="rg-gratech-comet"
LOCATION="eastus"
FRONTDOOR_NAME="fd-gratech-comet"
STORAGE_ACCOUNT="stgratechcometweb"

# Get storage account web endpoint
STORAGE_ENDPOINT=$(az storage account show -n $STORAGE_ACCOUNT -g $RESOURCE_GROUP --query "primaryEndpoints.web" -o tsv | sed 's|https://||' | sed 's|/||')

# Create Front Door profile
az afd profile create \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --sku Standard_AzureFrontDoor

# Create endpoint
az afd endpoint create \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --endpoint-name "comet-x" \
  --enabled-state Enabled

# Create origin group
az afd origin-group create \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --origin-group-name "storage-origin-group" \
  --probe-path "/" \
  --probe-protocol Https \
  --probe-interval-in-seconds 100 \
  --probe-request-type GET \
  --sample-size 4 \
  --successful-samples-required 3 \
  --additional-latency-in-milliseconds 50

# Create origin
az afd origin create \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --origin-group-name "storage-origin-group" \
  --origin-name "storage-origin" \
  --host-name $STORAGE_ENDPOINT \
  --origin-host-header $STORAGE_ENDPOINT \
  --priority 1 \
  --weight 1000 \
  --enabled-state Enabled \
  --http-port 80 \
  --https-port 443

# Create route
az afd route create \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --endpoint-name "comet-x" \
  --route-name "default-route" \
  --origin-group "storage-origin-group" \
  --supported-protocols Https \
  --link-to-default-domain Enabled \
  --forwarding-protocol HttpsOnly \
  --https-redirect Enabled
```

### 2. Add Custom Domain (Optional)

```bash
# Set your custom domain
CUSTOM_DOMAIN="ai.gratech.sa"  # or www.gratech.sa

# Add custom domain
az afd custom-domain create \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --custom-domain-name "gratech-custom" \
  --host-name $CUSTOM_DOMAIN \
  --minimum-tls-version TLS12 \
  --certificate-type ManagedCertificate

# Get validation token
VALIDATION_TOKEN=$(az afd custom-domain show \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --custom-domain-name "gratech-custom" \
  --query "validationProperties.validationToken" -o tsv)

echo "Add this TXT record to your DNS:"
echo "Name: _dnsauth.$CUSTOM_DOMAIN"
echo "Value: $VALIDATION_TOKEN"
```

### 3. Configure DNS

For your custom domain (e.g., gratech.sa):

```bash
# Create DNS zone (if not exists)
az network dns zone create \
  --resource-group $RESOURCE_GROUP \
  --name "gratech.sa"

# Get Front Door endpoint hostname
FD_HOSTNAME=$(az afd endpoint show \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --endpoint-name "comet-x" \
  --query "hostName" -o tsv)

# Add CNAME record for www
az network dns record-set cname set-record \
  --resource-group $RESOURCE_GROUP \
  --zone-name "gratech.sa" \
  --record-set-name "www" \
  --cname $FD_HOSTNAME

# For apex domain (@), you'll need to:
# 1. Get the Front Door IP addresses
# 2. Add A records or use ALIAS records (if your DNS provider supports them)
```

### 4. Enable WAF (Web Application Firewall)

```bash
# Create WAF policy
az network front-door waf-policy create \
  --resource-group $RESOURCE_GROUP \
  --name "gratechWafPolicy" \
  --sku Standard_AzureFrontDoor \
  --mode Prevention

# Add managed rule set (OWASP)
az network front-door waf-policy managed-rules add \
  --resource-group $RESOURCE_GROUP \
  --policy-name "gratechWafPolicy" \
  --type DefaultRuleSet \
  --version 1.0

# Add bot protection
az network front-door waf-policy managed-rules add \
  --resource-group $RESOURCE_GROUP \
  --policy-name "gratechWafPolicy" \
  --type Microsoft_BotManagerRuleSet \
  --version 1.0

# Associate WAF with Front Door endpoint
WAF_POLICY_ID=$(az network front-door waf-policy show \
  --resource-group $RESOURCE_GROUP \
  --name "gratechWafPolicy" \
  --query "id" -o tsv)

az afd security-policy create \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --security-policy-name "waf-security-policy" \
  --domains "/subscriptions/$(az account show --query id -o tsv)/resourceGroups/$RESOURCE_GROUP/providers/Microsoft.Cdn/profiles/$FRONTDOOR_NAME/afdEndpoints/comet-x" \
  --waf-policy $WAF_POLICY_ID
```

### 5. Configure Caching Rules

```bash
# Update route with caching
az afd route update \
  --resource-group $RESOURCE_GROUP \
  --profile-name $FRONTDOOR_NAME \
  --endpoint-name "comet-x" \
  --route-name "default-route" \
  --enable-caching true \
  --query-string-caching-behavior IgnoreQueryString \
  --compression-settings '{"contentTypesToCompress":["text/html","text/css","application/javascript","application/json"],"isCompressionEnabled":true}'
```

## GitHub Actions Integration

The repository includes a workflow that automatically deploys to Azure Storage. To extend it with Front Door:

1. Add the Front Door configuration to your Azure setup
2. The static website will be served through Front Door automatically
3. GitHub Actions will deploy to Storage, and Front Door will cache and serve it

## Verification

After setup, verify your deployment:

```bash
# Check Front Door endpoint
curl -I https://$FD_HOSTNAME

# Check custom domain (after DNS propagation)
curl -I https://$CUSTOM_DOMAIN

# Verify SSL certificate
openssl s_client -connect $CUSTOM_DOMAIN:443 -servername $CUSTOM_DOMAIN < /dev/null
```

## URLs After Setup

- **Azure Storage Direct**: `https://<storage-account>.z13.web.core.windows.net/`
- **Front Door Endpoint**: `https://comet-x-<hash>.z01.azurefd.net/`
- **Custom Domain**: `https://ai.gratech.sa/` (or your configured domain)
- **GitHub Pages**: `https://grar00t.github.io/gratech-comet-x/`

## Security Considerations

1. **Always use HTTPS**: Front Door enforces HTTPS by default
2. **Enable WAF**: Protects against common web attacks
3. **Use Managed Certificates**: Automatic renewal
4. **Configure CORS**: If needed for API calls
5. **Set up monitoring**: Azure Monitor + Application Insights

## Cost Estimation

- **Front Door Standard**: ~$35/month + data transfer
- **Azure Storage**: ~$0.02/GB/month
- **DNS Zone**: ~$0.50/month per zone

## Troubleshooting

### Custom domain validation fails
- Ensure DNS TXT record is added correctly
- Wait for DNS propagation (up to 48 hours)
- Verify with: `nslookup -type=TXT _dnsauth.yourdomain.com`

### SSL certificate not provisioning
- Ensure custom domain is validated
- Check that domain points to Front Door endpoint
- Wait for certificate provisioning (can take up to 24 hours)

### 404 errors on Front Door
- Verify origin is healthy
- Check origin host header matches storage endpoint
- Ensure static website is enabled on storage account

## Additional Resources

- [Azure Front Door Documentation](https://docs.microsoft.com/en-us/azure/frontdoor/)
- [Custom Domain Configuration](https://docs.microsoft.com/en-us/azure/frontdoor/front-door-custom-domain)
- [WAF Policies](https://docs.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview)
