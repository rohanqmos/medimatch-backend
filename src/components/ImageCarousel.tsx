import React, { useState, useEffect, useRef } from 'react';
import { View, Image, ScrollView, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface ImageCarouselProps {
  images: any[];
  autoScroll?: boolean;
  scrollInterval?: number;
  height?: number;
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  autoScroll = true,
  scrollInterval = 3000,
  height = 380,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const currentIndexRef = useRef(0);
  const isAutoScrolling = useRef(false);

  useEffect(() => {
    if (!autoScroll || images.length === 0) return;

    const interval = setInterval(() => {
      const nextIndex = (currentIndexRef.current + 1) % images.length;
      currentIndexRef.current = nextIndex;
      isAutoScrolling.current = true;
      setCurrentIndex(nextIndex);

      scrollRef.current?.scrollTo({
        x: nextIndex * SCREEN_WIDTH,
        y: 0,
        animated: true,
      });

      setTimeout(() => {
        isAutoScrolling.current = false;
      }, 600);
    }, scrollInterval);

    return () => clearInterval(interval);
  }, [autoScroll, scrollInterval, images.length]);

  return (
    <View style={{ width: SCREEN_WIDTH, height }}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        decelerationRate={0}
        snapToInterval={SCREEN_WIDTH}
        snapToAlignment="start"
        disableIntervalMomentum={true}
        onMomentumScrollEnd={(e) => {
          if (isAutoScrolling.current) return;
          const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
          currentIndexRef.current = idx;
          setCurrentIndex(idx);
        }}
        style={{ width: SCREEN_WIDTH, height }}
      >
        {images.map((img, index) => (
          <Image
            key={index}
            source={img}
            style={{ width: SCREEN_WIDTH, height }}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={{
        position: 'absolute',
        bottom: 12,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
      }}>
        {images.map((_, i) => (
          <View key={i} style={{
            width: currentIndex === i ? 24 : 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: currentIndex === i ? '#fff' : 'rgba(255,255,255,0.5)',
          }} />
        ))}
      </View>
    </View>
  );
};

export default ImageCarousel;
