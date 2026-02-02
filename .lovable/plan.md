
# Integrate AWS Lambda API Endpoint

## Overview
Connect the contact form to the AWS Lambda API endpoint at `https://aozhskzhl0.execute-api.us-east-1.amazonaws.com/prod` to send form submissions via email using Amazon SES.

## Current State
- The form currently simulates submission with a `setTimeout` (line 77)
- Form data includes: `name`, `email`, `phone`, `countryCode`, `message`
- The `fullPhoneNumber` is already being constructed by combining dial code with phone digits

## Changes Required

### File: `src/components/ContactSection.tsx`

Replace the simulated submission with an actual API call:

1. **Remove the simulated delay** (line 76-77)

2. **Add the fetch call to the Lambda endpoint** with:
   - Method: `POST`
   - Headers: `Content-Type: application/json`
   - Body: JSON containing `name`, `email`, `phone` (full international number), and `message`

3. **Add error handling** with try/catch to:
   - Show error toast if the API call fails
   - Reset the submitting state on error
   - Log the error for debugging

## Code Changes

The `handleSubmit` function will be updated from:

```typescript
// Simulate form submission
await new Promise((resolve) => setTimeout(resolve, 1500));

setIsSubmitting(false);
setIsSubmitted(true);
toast({
  title: 'Message sent!',
  description: `We'll contact you at ${fullPhoneNumber}`,
});
```

To:

```typescript
try {
  const response = await fetch('https://aozhskzhl0.execute-api.us-east-1.amazonaws.com/prod', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: formData.name,
      email: formData.email,
      phone: fullPhoneNumber,
      message: formData.message,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to send message');
  }

  setIsSubmitting(false);
  setIsSubmitted(true);
  toast({
    title: 'Message sent!',
    description: `We'll contact you at ${fullPhoneNumber}`,
  });
  
  setTimeout(() => {
    setIsSubmitted(false);
    setFormData({ name: '', email: '', phone: '', countryCode: 'US', message: '' });
  }, 3000);
  
} catch (error) {
  console.error('Error sending message:', error);
  setIsSubmitting(false);
  toast({
    title: 'Error',
    description: 'Failed to send message. Please try again.',
    variant: 'destructive',
  });
}
```

## Data Sent to Lambda

The API will receive:

| Field | Value | Example |
|-------|-------|---------|
| name | User's full name | "John Doe" |
| email | User's email | "john@example.com" |
| phone | Full international number | "+919876543210" |
| message | User's message | "I'm interested in bulk orders..." |

## Important Note on CORS

Make sure your AWS Lambda function handles CORS properly. It should:
1. Handle `OPTIONS` preflight requests
2. Return these headers on all responses:
   - `Access-Control-Allow-Origin: *`
   - `Access-Control-Allow-Headers: Content-Type`
   - `Access-Control-Allow-Methods: POST, OPTIONS`

If you get CORS errors after deployment, you'll need to update the Lambda function to include proper CORS handling as discussed earlier.
