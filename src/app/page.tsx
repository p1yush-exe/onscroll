// app/page.tsx
import ImageScrub from '@/components/ImageScrub';

export default function HomePage() {
  return (
    <div>
      {/* ... other content ... */}

      <ImageScrub
        imagePath="/images/frames_copy/"
        numFrames={62}
        frameNamePrefix=""
        frameNameSuffix=".png"
        startIndex={1}
      />

      {/* ... other content ... */}
    </div>
  );
}