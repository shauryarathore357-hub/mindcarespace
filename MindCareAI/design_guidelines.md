# Mental Health Support Platform Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from calm, trustworthy healthcare platforms like Headspace, Calm, and modern therapy platforms. Focus on creating a safe, welcoming environment that reduces anxiety and promotes trust.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: Soft sage green (140 25% 85%) for backgrounds, calming blue (210 35% 65%) for primary actions
- Dark Mode: Deep navy (220 30% 15%) backgrounds, soft teal (180 25% 70%) for primary elements

**Supporting Colors:**
- Neutral grays: (220 10% 95%) to (220 15% 20%) for text hierarchy
- Success: Gentle green (150 30% 60%)
- Warning: Warm orange (35 45% 65%)
- Avoid red - use soft coral (15 40% 70%) for necessary alerts

### B. Typography
- Primary: Inter or Poppins from Google Fonts for modern, accessible readability
- Headings: Semi-bold (600) for trust and authority
- Body: Regular (400) and medium (500) weights
- Generous line spacing (1.6-1.8) for comfortable reading

### C. Layout System
**Spacing Units**: Consistent use of Tailwind units 4, 8, 12, and 16 (p-4, m-8, gap-12, py-16)
- Generous whitespace to reduce visual stress
- Maximum content width of 1200px for readability
- Mobile-first responsive design

### D. Component Library

**Navigation:**
- Clean header with subtle shadow
- Sticky navigation with smooth transitions
- Breadcrumbs for complex flows like personality tests

**Forms:**
- Rounded input fields (rounded-lg) with soft focus states
- Large, accessible buttons with gentle hover effects
- Multi-step forms with clear progress indicators

**Cards & Containers:**
- Soft shadows (shadow-sm to shadow-lg)
- Rounded corners (rounded-xl) for friendliness
- Subtle borders in light gray

**Interactive Elements:**
- Emotion detection: Live camera feed with overlay indicators
- Chat interface: Bubble design with gentle animations
- Progress bars for personality tests with calming colors

### E. Page-Specific Design

**Landing Page:**
- Hero section with calming gradient background (soft blues to greens)
- Large hero image of diverse people in peaceful, supportive settings
- Maximum 4 sections: Hero, Features, How It Works, CTA
- Testimonial cards with soft styling
- Primary CTA buttons with outline variants over hero imagery (blurred backgrounds)

**Dashboard:**
- Grid layout for emotion history charts
- Card-based design for personality results
- Quick access to chat companion
- Subtle data visualizations in calming colors

**Chat Interface:**
- Clean bubble design with user/AI differentiation
- Typing indicators and smooth message animations
- Calm background patterns or gradients

## Images
- **Hero Image**: Large, prominent image showing diverse individuals in supportive, peaceful environments (therapy sessions, meditation, friendly conversations)
- **Feature Icons**: Simple, line-based icons representing emotions, personality traits, and chat features
- **Avatar Placeholders**: Soft, friendly default avatars for user profiles and AI companion
- **Background Elements**: Subtle geometric patterns or soft gradients to add visual interest without distraction

## Accessibility & Emotional Safety
- High contrast ratios for all text
- Large touch targets (minimum 44px)
- Clear visual hierarchy to reduce cognitive load
- Consistent dark mode implementation across all components
- Gentle, non-jarring animations (fade-ins, subtle slides)
- Privacy-focused design language to build trust

This design creates a professional yet approachable mental health platform that prioritizes user comfort and trust while maintaining modern web standards.