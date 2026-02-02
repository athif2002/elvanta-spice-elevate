
# Update API Endpoint URL

## Overview
Update the AWS Lambda API endpoint in the contact form to use the new resource path.

## Change Required

### File: `src/components/ContactSection.tsx`

**Line 77** - Update the fetch URL from:
```typescript
'https://aozhskzhl0.execute-api.us-east-1.amazonaws.com/prod'
```
to:
```typescript
'https://aozhskzhl0.execute-api.us-east-1.amazonaws.com/prod/elvanta_resource'
```

This is a single-line change that updates the API endpoint to the correct resource path.
