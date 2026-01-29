

## Update Contact Information

I'll update the ContactSection component with the new email and add two phone numbers.

### Changes to Make

**File: `src/components/ContactSection.tsx`**

1. **Update email address** from `info@elvantaspices.com` to `contact@elvantaspices.com`

2. **Add Phone icon import** from lucide-react

3. **Add two phone number entries** with clickable tel: links:
   - +1 647 569 2444
   - +1 437-662-9568

### Updated Contact Info Section

The contact info area (lines 84-99) will be updated to include:
- Email: contact@elvantaspices.com
- Phone 1: +1 647 569 2444  
- Phone 2: +1 437-662-9568

Each contact method will have:
- An icon in a styled container
- A label (e.g., "Email us at", "Call us at")
- A clickable link (`mailto:` for email, `tel:` for phone numbers)

