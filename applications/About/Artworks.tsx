import { SubViewParams } from './AboutView';
import { ProjectPage } from './ProjectComponents';
import getPublicPath from '@/lib/getPublicPath';

export function ProjectArtworks(params: SubViewParams) {
  const artworks = [
    'IMG_3196.jpeg',
    'IMG_1394.jpeg',
    'IMG_2466.jpeg',
    'IMG_2605.jpeg',
    'IMG_2813.jpeg',
    'IMG_2832.PNG',
    'IMG_2838.jpeg',
    'IMG_2839.jpeg',
    'IMG_2841.jpeg',
    'IMG_2842.jpeg'
  ];

  const content = (
    <div>
      <p style={{ fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
        A collection of artworks created for exploration, experimentation, and fun.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.5rem',
        alignItems: 'start'
      }}>
        {artworks.map((fileName) => (
          <figure
            key={fileName}
            style={{
              margin: 0,
              padding: '0.75rem',
              background: '#f5f5f5',
              border: '1px solid #d8d8d8'
            }}
          >
            <img
              src={getPublicPath(`/images/Artworks/${fileName}`)}
              alt="Artwork by Hayley Bloch"
              draggable={false}
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
                maxHeight: '520px',
                objectFit: 'contain'
              }}
            />
          </figure>
        ))}
      </div>
    </div>
  );

  return <ProjectPage title="For Fun: Artworks" content={content} params={params} />;
}
