# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a single-page HTML memorial website for the "東吳校友弦誦合唱團" (Soochow Alumni Choir) 10th Anniversary Concert held on December 21, 2025. The site is a standalone HTML file with embedded CSS and JavaScript, designed to showcase concert photos, behind-the-scenes stories, and audience feedback.

**Main file**: [concert_memory.html](concert_memory.html)

## Technical Stack

- **Pure HTML5** with embedded CSS and JavaScript (no build process)
- **Tailwind CSS** via CDN (https://cdn.tailwindcss.com)
- **Lucide Icons** via CDN (https://unpkg.com/lucide@latest)
- **Google Fonts**: Noto Serif TC and Noto Sans TC
- **Gemini AI API** for generating audience feedback (optional feature)

## Architecture

### Single-File Structure

The entire website is contained in one HTML file with three main sections:

1. **Head Section** (lines 3-103):
   - External CDN imports (Tailwind, Lucide, Google Fonts)
   - Embedded custom styles including animations, color scheme, and responsive design
   - Key design tokens: `#0f172a` (slate-900 background), `#fbbf24` (gold accent)

2. **Body/Markup** (lines 104-372):
   - Navigation bar with smooth scroll anchors
   - Hero section with concert title and date
   - Polish section (behind-the-scenes story from the conductor)
   - Gallery section (masonry photo layout)
   - Feedback section (audience testimonials)
   - Footer

3. **JavaScript Logic** (lines 375-631):
   - **Line 379**: `apiKey` variable for Gemini API (user must fill this in)
   - Loader animation control
   - Smooth scroll behavior fix for Google Sites embedding
   - Feedback card rendering system
   - Gemini AI integration for generating feedback based on keywords
   - Intersection Observer for fade-in animations

### Key Features

**Image Hosting**: All photos use external URLs (duk.tw shortlinks). When images fail to load, fallback placeholders are displayed using `onerror` handlers.

**AI Feedback Generator**: Currently hidden (line 338: `class="hidden"`). When enabled and API key is provided, users can input keywords to generate AI-written audience feedback using Google's Gemini 2.5 Flash model.

**Responsive Design**: Mobile-first approach with breakpoints:
- Base: mobile
- `md:` tablet (768px+)
- `lg:` desktop (1024px+)
- `xl:` large desktop (1280px+)

**Animation System**: Uses Intersection Observer to trigger `.fade-in-up` animations when elements scroll into view. Staggered delays create a cascading effect (e.g., lines 480, 256, 265).

## Common Modifications

### Updating Photos

To add/replace gallery images, edit the `#gallery` section (lines 239-323). Each image uses this structure:

```html
<div class="rounded-2xl overflow-hidden group fade-in-up delay-XXX relative">
    <img src="URL" alt="description" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
         onerror="fallback code">
    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
        <span class="text-white font-serif text-lg">Caption</span>
    </div>
</div>
```

Adjust `lg:col-span-X` and `lg:row-span-X` classes to control grid layout.

### Adding Feedback Testimonials

Edit the `feedbacks` array in JavaScript (lines 414-465):

```javascript
{
    author: "Name (Role)",
    content: "Testimonial text...",
    tag: "Category",
    highlight: true,  // Optional: featured styling
    long: true        // Optional: spans 2 columns
}
```

### Enabling AI Feedback Generator

1. Uncomment/remove `hidden` class from line 338
2. Obtain Google Gemini API key from https://aistudio.google.com/
3. Insert key into `apiKey` variable at line 379

### Color Scheme Customization

Primary colors are defined in CSS custom classes (lines 20-25):
- `.text-gold` and `.bg-gold`: `#fbbf24` (amber-500)
- Background: `#0f172a` (slate-900)
- Accents: `#1e293b` (slate-800), `#475569` (slate-600)

## Deployment

This is a static HTML file that can be:
- Opened directly in a browser (file://)
- Hosted on any web server
- Embedded in Google Sites (smooth scroll anchors are iframe-compatible)

**No build process required**. Simply edit the HTML file and refresh the browser.

## Important Notes

- The conductor's letter (lines 196-201) is a key emotional anchor for the site
- All external dependencies are loaded via CDN - requires internet connection
- Image URLs use temporary shortlinks (duk.tw) - consider replacing with permanent hosting
- The site is fully self-contained except for external images and API calls
