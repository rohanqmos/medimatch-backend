/**
 * ADDING IMAGES TO MEDIMATCH - PRACTICAL GUIDE
 * Step-by-step instructions for replacing emoji placeholders
 */

# 🖼️ Adding Images to MediMatch Welcome Screen

Your Welcome Screen currently uses emoji placeholders. This guide shows how to add real images.

---

## 📂 Current Setup

**Welcome Screen Location:** `src/screens/auth/WelcomeScreen.tsx`

**Current Grid (3x3 emojis):**
```
👨‍⚕️  👰   👨‍⚕️
💑   👩‍⚕️  💒
👨‍⚕️ 👩‍⚕️  🤵
```

---

## 🎯 Goal

Replace emojis with professional images:
- Doctors in uniforms
- Couples/Marriage photos
- Medical professionals
- Healthcare settings

---

## 3️⃣ Methods to Add Images

### ✅ Method 1: Local Files (RECOMMENDED)

**Best for:** Production apps, best image quality

**Step 1: Create Assets Folder**
```
src/assets/images/
├── doctor-1.jpg
├── doctor-2.jpg
├── couple-1.jpg
├── couple-2.jpg
├── couple-3.jpg
├── wedding-1.jpg
├── medical-1.jpg
├── medical-2.jpg
└── medical-3.jpg
```

**Step 2: Update WelcomeScreen.tsx**

Find this section:
```typescript
const imageEmojis = [
  '👨‍⚕️', '👰', '👨‍⚕️',
  '💑', '👩‍⚕️', '💒',
  '👨‍⚕️', '👩‍⚕️', '🤵',
];
```

Replace entire renderImageGrid function with:
```typescript
const images = [
  require('../../assets/images/doctor-1.jpg'),
  require('../../assets/images/couple-1.jpg'),
  require('../../assets/images/doctor-2.jpg'),
  require('../../assets/images/couple-2.jpg'),
  require('../../assets/images/medical-1.jpg'),
  require('../../assets/images/wedding-1.jpg'),
  require('../../assets/images/doctor-3.jpg'),
  require('../../assets/images/medical-2.jpg'),
  require('../../assets/images/couple-3.jpg'),
];

const renderImageGrid = () => {
  return (
    <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
      {images.map((image, index) => (
        <View key={index} style={styles.gridContainer}>
          {images.slice(index * 3, (index + 1) * 3).map((img, i) => (
            <View key={`${index}-${i}`} style={styles.gridRow}>
              {[0, 1, 2].map(j => {
                const imageIndex = index * 3 + i * 3 + j;
                if (imageIndex >= images.length) return null;
                
                return (
                  <Image
                    key={`img-${imageIndex}`}
                    source={images[imageIndex]}
                    style={styles.gridImage}
                    resizeMode="cover"
                  />
                );
              })}
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};
```

**Step 3: Get Images**

Option A - Free Stock Photos:
```
1. Visit https://unsplash.com
2. Search: "doctor", "couple", "wedding", "healthcare"
3. Download high-quality images
4. Place in src/assets/images/
```

Option B - Search Terms for Stock Sites:
- Unsplash: "professional doctor", "couple wedding", "medical team"
- Pexels: "healthcare professionals", "marriage celebration"
- Pixabay: "doctor", "couple", "hospital"

**Image Naming Convention:**
```
doctor-[number].jpg       → Professional doctors
couple-[number].jpg       → Couples & partners
wedding-[number].jpg      → Wedding/marriage scenes
medical-[number].jpg      → Hospital/medical settings
```

---

### ✅ Method 2: Remote URLs (Quick Testing)

**Best for:** Rapid testing, no file management

**Update WelcomeScreen.tsx:**

```typescript
const imageUrls = [
  // Replace with actual image URLs
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1583255099967-3d4c67acc229?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1537904404a330b43e79b6f7f00d4de5beb63e90?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1606885226101-44a0b27b330d?w=400&h=400&fit=crop',
];

const renderImageGrid = () => {
  return (
    <View style={styles.imageGrid}>
      {imageUrls.map((url, index) => (
        <Image
          key={index}
          source={{ uri: url }}
          style={styles.gridImage}
          resizeMode="cover"
        />
      ))}
    </View>
  );
};
```

**Pro Tip:** Use Unsplash API for free images:
```
https://source.unsplash.com/[width]x[height]?query=[search-term]

Examples:
- https://source.unsplash.com/150x150?doctor
- https://source.unsplash.com/150x150?wedding
- https://source.unsplash.com/150x150?couple
```

---

### ✅ Method 3: Dynamic URLs + Search

**Best for:** Dynamic content, API-driven

```typescript
const getImageUrl = (topic: string, imageNumber: number) => {
  const queries = ['doctor', 'wedding', 'couple', 'healthcare'];
  const query = queries[imageNumber % queries.length];
  return `https://source.unsplash.com/150x150?${query}`;
};

const imageUrls = Array(9)
  .fill(0)
  .map((_, index) => getImageUrl('medical', index));
```

---

## 📋 Complete Code Examples

### Example 1: Using Local Images

```typescript
// src/screens/auth/WelcomeScreen.tsx

import React from 'react';
import { View, StyleSheet, Image } from 'react-native';

const WelcomeScreen = () => {
  const images = [
    require('../../assets/images/doctor-1.jpg'),
    require('../../assets/images/couple-1.jpg'),
    require('../../assets/images/doctor-2.jpg'),
    require('../../assets/images/couple-2.jpg'),
    require('../../assets/images/medical-1.jpg'),
    require('../../assets/images/wedding-1.jpg'),
    require('../../assets/images/doctor-3.jpg'),
    require('../../assets/images/medical-2.jpg'),
    require('../../assets/images/couple-3.jpg'),
  ];

  return (
    <View style={styles.container}>
      <View style={styles.imageGrid}>
        {images.map((image, index) => (
          <Image
            key={index}
            source={image}
            style={styles.gridImage}
            resizeMode="cover"
          />
        ))}
      </View>
      {/* Rest of screen */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  imageGrid: {
    height: height / 2,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridImage: {
    width: width / 3,
    height: width / 3,
    borderColor: '#fff',
    borderWidth: 2,
  },
});

export default WelcomeScreen;
```

### Example 2: Using Remote URLs

```typescript
// src/screens/auth/WelcomeScreen.tsx

const imageUrls = [
  'https://source.unsplash.com/150x150?doctor',
  'https://source.unsplash.com/150x150?wedding',
  'https://source.unsplash.com/150x150?couple',
  'https://source.unsplash.com/150x150?healthcare',
  'https://source.unsplash.com/150x150?doctor,professional',
  'https://source.unsplash.com/150x150?marriage,celebration',
  'https://source.unsplash.com/150x150?medical',
  'https://source.unsplash.com/150x150?couple,happy',
  'https://source.unsplash.com/150x150?wedding,ceremony',
];

const renderImageGrid = () => {
  return (
    <View style={styles.imageGrid}>
      {imageUrls.map((url, index) => (
        <Image
          key={index}
          source={{ uri: url }}
          style={styles.gridImage}
          resizeMode="cover"
        />
      ))}
    </View>
  );
};
```

---

## 🎨 Image Size Guidelines

**For 3x3 Grid (9 images):**
- Each image: `width/3` × `width/3` (responsive)
- On 375px phone: ~125px × 125px
- On 414px phone: ~138px × 138px

**Recommended Image Specs:**
- Format: JPG (compressed) or PNG (transparency)
- Size: 200×200px to 300×300px minimum
- File Size: <100KB per image recommended
- Aspect Ratio: 1:1 (square)

---

## 📥 Image Download Checklist

### Download from These Sites:
- ✅ Unsplash (unsplash.com)
- ✅ Pexels (pexels.com)
- ✅ Pixabay (pixabay.com)
- ✅ Freepik (freepik.com)
- ✅ Unsplash API (programmatic)

### Search Terms:
```
For Doctors:
- "professional doctor"
- "medical professional"
- "surgeon"
- "healthcare worker"
- "doctor portrait"

For Couples:
- "couple wedding"
- "happy couple"
- "wedding ceremony"
- "bride groom"
- "couple holding hands"

For Medical:
- "healthcare"
- "medical team"
- "hospital"
- "stethoscope"
- "medical professionals"
```

---

## ⚠️ Important Notes

### File Organization
```
src/
├── assets/
│   └── images/
│       ├── doctor-1.jpg
│       ├── doctor-2.jpg
│       ├── couple-1.jpg
│       ├── couple-2.jpg
│       ├── couple-3.jpg
│       ├── wedding-1.jpg
│       ├── medical-1.jpg
│       ├── medical-2.jpg
│       └── medical-3.jpg
```

### Performance Tips
1. **Compress Images** - Use tinypng.com or similar
2. **Use JPG for Photos** - Smaller file size
3. **Use PNG for Icons** - Supports transparency
4. **Optimize Size** - Keep under 100KB per image
5. **Cache Images** - React Native caches by default

### Error Handling
```typescript
// Add error handler for remote images
<Image
  source={{ uri: url }}
  style={styles.gridImage}
  resizeMode="cover"
  onError={(error) => {
    console.log('Image loading error:', error);
    // Show placeholder or fallback
  }}
/>
```

---

## 🧪 Testing Your Images

### Step 1: Test Local Images
1. Place images in `src/assets/images/`
2. Update WelcomeScreen.tsx with require paths
3. Run app: `npm start`
4. Check Welcome Screen displays correctly

### Step 2: Test Remote Images
1. Update WelcomeScreen with image URLs
2. Run app: `npm start`
3. Check images load from network
4. Monitor network tab in debugger

### Step 3: Optimize
1. Reduce file sizes if loading is slow
2. Add loading indicators if needed
3. Test on slow 3G network

---

## 🔄 Current Emoji vs New Images

**Before (Current - Emojis):**
```
👨‍⚕️  👰   👨‍⚕️
💑   👩‍⚕️  💒
👨‍⚕️ 👩‍⚕️  🤵
```

**After (With Real Images):**
```
[Doctor Photo]  [Couple Photo]   [Doctor Photo]
[Couple Photo]  [Wedding Photo]  [Medical Photo]
[Doctor Photo]  [Medical Photo]  [Couple Photo]
```

---

## 💡 Pro Tips

**Tip 1:** Use Image Caching
```typescript
Image.prefetch('https://example.com/image.jpg');
```

**Tip 2:** Add Loading State
```typescript
const [isLoading, setIsLoading] = useState(true);

<Image
  source={{ uri: url }}
  onLoadEnd={() => setIsLoading(false)}
/>
{isLoading && <ActivityIndicator />}
```

**Tip 3:** Add Placeholder Colors
```typescript
style={{
  ...styles.gridImage,
  backgroundColor: '#f0f0f0',
}}
```

**Tip 4:** Gradient Overlay
```typescript
import LinearGradient from 'react-native-linear-gradient';

<LinearGradient colors={['transparent', 'rgba(0,0,0,0.3)']}>
  <Image source={image} />
</LinearGradient>
```

---

## 📞 Troubleshooting

### Problem: Images not showing
```
✓ Check file paths are correct
✓ Ensure files exist in src/assets/images/
✓ Check require() statements syntax
✓ Try using Image.resolveAssetSource()
```

### Problem: Remote images slow to load
```
✓ Use smaller image files
✓ Use image caching
✓ Add ActivityIndicator while loading
✓ Use Image.prefetch() to preload
```

### Problem: Memory issues with many images
```
✓ Use smaller resolution images
✓ Compress images before adding
✓ Load images progressively
✓ Use image URL caching headers
```

---

## 📚 Complete Updated File

Here's the complete WelcomeScreen with image support:

[See DESIGN_IMPLEMENTATION.md for code examples]

---

**Ready to Add Images? Follow These Steps:**

1. ✅ Download 9 images (doctors, couples, weddings)
2. ✅ Place in `src/assets/images/`
3. ✅ Update WelcomeScreen.tsx with require() paths
4. ✅ Test on simulator
5. ✅ Optimize if needed
6. ✅ Deploy!

---

**That's it! 🎉 Your MediMatch app will look professional and polished!**

Questions? Check the code examples above or refer to DESIGN_IMPLEMENTATION.md
