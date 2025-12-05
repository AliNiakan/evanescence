import { useState, useEffect } from 'react'
import './AlbumSection.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import '../styles/global.css'
import { Autoplay, EffectCoverflow } from 'swiper/modules';

const AlbumSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const albums = [
    {
      id: 1,
      title: 'Fallen',
      year: 2003,
      tracks: [
        'Going Under',
        'Bring Me to Life',
        'Everybody’s Fool',
        'My Immortal',
        'Haunted',
        'Tourniquet',
        'Imaginary',
        'Taking Over Me',
        'Hello',
        'My Last Breath',
        'Whisper'
      ],
      imageUrl: '/albumImages/fallen.jpeg',
      albumUrl: 'https://open.spotify.com/album/02w1xMzzdF2OJxTeh1basm'
    },
    {
      id: 2,
      title: 'Anywhere but Home',
      year: 2004,
      tracks: [
        'Haunted',
        'Going Under',
        'Taking Over Me',
        'Everybody\'s Fool',
        'Thoughtless',
        'My Last Breath',
        'Farther Away',
        'Breathe No More',
        'My Immortal',
        'Bring Me to Life',
        'Tourniquet',
        'Imaginary',
        'Whisper',
        'Missing'
      ],
      imageUrl: '/albumImages/anywhere.jpeg',
      albumUrl: 'https://open.spotify.com/album/5SpQ4sf9sXFWHgUKYCZSDF'
    },
    {
      id: 3,
      title: 'The Bitter Truth',
      year: 2021,
      tracks: [
        'Killing Inside',
        'Use My Voice',
        'Take Cover',
        'Far From Heaven',
        'The Game Is Over',
        'Lose Control',
        'Wasted on You',
        'The Bitter Truth',
        'Let You Go',
        'Blind Belief',
        'Yeah Right',
        'Metaphora'
      ],
      imageUrl: '/albumImages/bitter.png',
      albumUrl: 'https://open.spotify.com/album/1Z6rvvQMOMZw2DgyF4CQ9t'
    },
    {
      id: 4,
      title: 'Lost Whispers',
      year: 2016,
      tracks: [
        'Lost Whispers (Intro)',
        'Even In Death (2016 Version)',
        'Missing',
        'Farther Away',
        'Breathe No More',
        'Together Again',
        "The Last Song I'm Wasting on You",
        'A New Way to Bleed',
        'Say You Will',
        'Disappear',
        'Secret Door',
        'Lost Whispers'
      ],
      imageUrl: '/albumImages/lost.jpg',
      albumUrl: 'https://open.spotify.com/album/55VNOaV0zcQqGSrjOBHKVG'
    },
    {
      id: 5,
      title: 'The Open Door',
      year: 2006,
      tracks: [
        'Sweet Sacrifice',
        'Call Me When You\'re Sober',
        'Weight of the World',
        'Lithium',
        'Cloud Nine',
        'Snow White Queen',
        'Lacrymosa',
        'Like You',
        'Lose Control',
        'Missing',
        'Your Star',
        'All That I\'m Living For',
        'Good Enough'
      ],
      imageUrl: '/albumImages/opendoor.jpg',
      albumUrl: 'https://open.spotify.com/album/3lFQ9ihSNR5YD0yi0yTzdC'
    },
    {
      id: 6,
      title: 'Synthesis',
      year: 2017,
      tracks: [
        'Overture',
        'Never Go Back',
        'Hi-Lo',
        'My Heart Is Broken',
        'Bring Me to Life',
        'Disappear',
        'World So Cold',
        'My Immortal',
        'The Change',
        'Use My Voice',
        'Missing',
        'Erised',
        'Lost in Paradise',
        'Your Star',
        'The End of the Dream',
        'Imperfection'
      ],
      imageUrl: '/albumImages/syn.jpg',
      albumUrl: 'https://open.spotify.com/album/3kGK5hw7ldSXMOg8tTwHJK'
    },
    {
      id: 7,
      title: 'Evanescence (Self-titled)',
      year: 2011,
      tracks: [
        'What You Want',
        'Made of Stone',
        'The Other Side',
        'Swimming Home',
        'End of the Dream',
        'Oceans',
        'The Change',
        'My Heart Is Broken',
        'The Last Song I\'m Wasting on You',
        'Lost in Paradise',
        'Erase This',
        'The Only Time'
      ],
      imageUrl: '/albumImages/self.jpg',
      albumUrl: 'https://open.spotify.com/album/3U85Q4GtR0I3VwgDOKHttO'
    },
    {
      id: 8,
      title: 'Synthesis Live',
      year: 2018,
      tracks: [
        'Overture / Never Go Back',
        'Lacrymosa',
        'End of the Dream',
        'My Heart Is Broken',
        'Lithium',
        'Bring Me to Life',
        'Unraveling',
        'Imaginary',
        'Secret Door',
        'Hi-Lo',
        'Lost in Paradise',
        'Your Star',
        'My Immortal',
        'The In-Between',
        'Imperfection',
        'Speak to Me',
        'Good Enough',
        'Swimming Home'
      ],
      imageUrl: '/albumImages/synlive.jpg',
      albumUrl: 'https://open.spotify.com/album/12NBjimNnuWAP0OXIlwyrZ'
    },
    {
      id: 9,
      title: 'Fallen (Deluxe)',
      year: 2023,
      tracks: [
        'Going Under',
        'Bring Me To Life',
        'Everybody\'s Fool',
        'My Immortal',
        'Haunted',
        'Tourniquet',
        'Imaginary',
        'Taking Over Me',
        'Hello',
        'My Last Breath',
        'Whisper',
        'My Immortal (Band Version)',
        'Farther Away',
        'Breathe No More',
        'Missing',
        'My Immortal (Strings Version)',
        'Bring Me To Life (Demo 2002)'
      ],
      imageUrl: '/albumImages/fallendeluxe.jpg',
      albumUrl: 'https://open.spotify.com/album/1l60K3wSsZjJDfeAvnkZw5'
    },
  ];

  return (
    <div className='section album-section' id='albums'>
      <h1 className='album-section-title'>Albums</h1>
      <Swiper
        modules={[Autoplay, EffectCoverflow]}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        effect="coverflow"
        watchSlidesProgress={true}
        speed={800}
        spaceBetween={30}
        loop={true}
        centeredSlides={true}
        coverflowEffect={{
          rotate: 0,     
          stretch: 0,     
          depth: 150,    
          modifier: 1.2,   
          slideShadows: false
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 2 },
          900: { slidesPerView: 3 }
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {albums.map((album) => (
          <SwiperSlide key={album.id}>
            <a href={album.albumUrl} target='_blank'>
              <img src={album.imageUrl} alt={album.title} />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="album-information fade-animation" key={activeIndex}>
        <h2 className="album-title">{albums[activeIndex]?.title}</h2>
        <p className="album-year-tracks fade-animation" key={activeIndex}>
          {albums[activeIndex]?.year} • {albums[activeIndex]?.tracks.length} tracks
        </p>
      </div>
      <div className="track-list">
        <ul className="fade-animation" key={activeIndex}>
          {albums[activeIndex]?.tracks.map((track, index) => (
            <li style={{ "--index": index }} key={index}>{track}</li>
          ))}
        </ul>
      </div>

    </div>

  )
}

export default AlbumSection;
