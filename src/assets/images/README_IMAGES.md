# Welcome Screen Images

## Setup Instructions

To add real images to the carousel, follow these steps:

### 1. Add Your Images
Place your images in this folder (`src/assets/images/`) with these names:
- `sample1.png` - First couple/wedding photo
- `sample2.png` - Second couple/wedding photo
- `sample3.png` - Third couple/wedding photo
- `sample4.png` - Fourth couple/wedding photo

### 2. Image Requirements
- **Format**: PNG or JPG
- **Dimensions**: Minimum 600x300px (landscape)
- **Aspect Ratio**: 16:9 or similar landscape
- **Size**: Each image should be under 500KB for optimal performance

### 3. Add More Images
To add more than 4 images, edit `src/screens/auth/WelcomeScreen.tsx`:

```javascript
const carouselImages = [
  require('../../assets/images/sample1.png'),
  require('../../assets/images/sample2.png'),
  require('../../assets/images/sample3.png'),
  require('../../assets/images/sample4.png'),
  require('../../assets/images/sample5.png'), // Add more
  require('../../assets/images/sample6.png'),
];
```

### 4. Customize Rotation Speed
To change the scroll interval (currently 2 seconds), modify `WelcomeScreen.tsx`:

```javascript
<ImageCarousel 
  images={carouselImages}
  autoScroll={true}
  scrollInterval={3000} // Change 2000 to your desired milliseconds
/>
```

## Features
✅ Auto-rotates through images every 2 seconds
✅ Smooth animation between images
✅ Dot indicators show current image
✅ Responsive design for all screen sizes
✅ No manual scrolling needed

## Once You Add Images
The carousel will automatically display them with smooth transitions and dot indicators at the bottom!
