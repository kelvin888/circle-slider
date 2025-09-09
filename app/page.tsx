import React from 'react';
import { Slideshow3D } from '../components/Slideshow3D';

export default function Home() {
  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <Slideshow3D />
    </main>
  );
}
