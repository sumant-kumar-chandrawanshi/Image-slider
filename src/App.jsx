import ImageSlider from './components/ImageSlider';
import './App.css';

// image from local assets (uncomment to use local images)

import image from './assets/cloth1.jpg';
import image2 from './assets/cloth2.png';
import image3 from './assets/cloth3.jpg';
import image4 from './assets/cloth4.jpeg';

function App() {
  const images = [
    {
      url: image,
      alt: 'Mountain landscape'
    },
    {
      url: image2,
      alt: 'Forest path'
    },
    {
      url: image3,
      alt: 'Ocean sunset'
    },
    {
      url: image4,
      alt: 'Northern lights'
    }
  ];
// local images end here

// // image from online URLs

// function App() {
//   const images = [
//     {
//       url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
//       alt: 'Mountain landscape'
//     },
//     {
//       url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
//       alt: 'Forest path'
//     },
//     {
//       url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
//       alt: 'Ocean sunset'
//     },
//     {
//       url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
//       alt: 'Northern lights'
//     }
//   ];

// online images end here



  return (
    <div className="App">
      <h1>Image Slider</h1>
      <ImageSlider images={images} />
    </div>
  );
}

export default App;