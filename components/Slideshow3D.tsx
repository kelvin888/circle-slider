"use client";
import React, { useEffect, useRef } from 'react';
import styles from './Slideshow3D.module.css';

const defaultImages = [
  'https://framerusercontent.com/images/0SE7AXQ2fF2cbI9VpejbLJajyDM.jpeg',
  'https://framerusercontent.com/images/57FQ23G8YHiC363dq9ZuPtwr0.jpeg',
  'https://framerusercontent.com/images/U9l9kstfWWpRl449CvhR4d0JeT0.jpeg',
  'https://framerusercontent.com/images/kbNFZce57OnBXCn4MAJiLPGO7XA.jpeg',
  'https://framerusercontent.com/images/VGtYWf0GDjuYy6su9d25bNj39w.jpeg',
  'https://framerusercontent.com/images/2oXDTiWOk4Nv4eP6dJOIJaKnvE.jpeg',
  'https://framerusercontent.com/images/QxNLs6KRLKF2Ez6aHcc8gZgMHFI.jpeg',
  'https://framerusercontent.com/images/nDrewfow2YN710qbCwekZ125Fg.jpeg',
  'https://framerusercontent.com/images/Pce8zh8gSMxh8wVYEHEOy4SvVc.jpeg',
  'https://framerusercontent.com/images/sHEb4U6G3rUiHgH4ZDlRM19I5S4.jpeg',
  'https://framerusercontent.com/images/6mmjFHOHpG2hp6goATRJeAR6M.jpeg',
  'https://framerusercontent.com/images/SQfk5KKyL6UHiGpazb6E0fPxH8.jpeg',
];

export interface Slideshow3DProps {
  images?: string[];
  height?: number;
  width?: number;
  speed?: number;
}

export const Slideshow3D: React.FC<Slideshow3DProps> = ({
  images = defaultImages,
  height = 500,
  width = 1200,
  speed = 15,
}) => {
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rotation = 0;
    let frameId: number;
    
    const animate = () => {
      rotation += speed / 60;
      rotation = rotation % 360;
      if (circleRef.current) {
        circleRef.current.style.transform = `rotateY(${rotation}deg)`;
      }
      frameId = requestAnimationFrame(animate);
    };

    // Start animation after a short delay
    const timeoutId = setTimeout(() => {
      animate();
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [speed]);

  // Create image pairs - each "side" has 2 images facing opposite directions
  const imagePairs = [];
  for (let i = 0; i < images.length; i += 2) {
    imagePairs.push({
      image1: images[i],
      image2: images[i + 1] || images[0], // fallback to first image if odd number
    });
  }

  // Define the rotation angles for each pair (matching the original)
  const angles = [90, 120, 150, 180, 60, 30];

  return (
    <div className={styles.slideshowWrapper} style={{ height, width }}>
      <div className={styles.framerMain}>
        <div className={styles.sliderContainer}>
          <div className={styles.circle} ref={circleRef}>
            {imagePairs.slice(0, 6).map((pair, index) => (
              <div
                key={index}
                className={styles.imageGroup}
                style={{ transform: `rotateY(${angles[index]}deg)` }}
              >
                <div className={styles.imageItem} style={{ transform: 'rotateY(90deg)' }}>
                  <div className={styles.imageWrapper}>
                    <img src={pair.image1} alt={`Slide ${index * 2 + 1}`} />
                  </div>
                </div>
                <div className={styles.imageItem} style={{ transform: 'rotateY(-90deg)' }}>
                  <div className={styles.imageWrapper}>
                    <img src={pair.image2} alt={`Slide ${index * 2 + 2}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};