import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonThumbnail,
  IonImg,
  IonSpinner,
} from '@ionic/react';
import { useProjects } from '../hooks/useWordPress';
import './Tab1.css';

const Tab1: React.FC = () => {
  const { projects, loading } = useProjects();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Projects</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Projects</IonTitle>
          </IonToolbar>
        </IonHeader>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
            <IonSpinner />
          </div>
        ) : (
          <IonList>
            {projects.map((project) => (
              <IonItem key={project.id}>
                {project.acf.project_image && (
                  <IonThumbnail slot="start">
                    <IonImg src={project.acf.project_image} />
                  </IonThumbnail>
                )}
                <IonLabel>
                  <h2>{project.title.rendered}</h2>
                  <p>{project.acf.technologies}</p>
                  <p><small>{project.acf.status}</small></p>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab1;