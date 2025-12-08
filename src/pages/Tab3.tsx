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
import { useContacts } from '../hooks/useWordPress';
import './Tab3.css';

const Tab3: React.FC = () => {
  const { contacts, loading } = useContacts();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Contacts</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Contacts</IonTitle>
          </IonToolbar>
        </IonHeader>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
            <IonSpinner />
          </div>
        ) : (
          <IonList>
            {contacts.map((contact) => (
              <IonItem key={contact.id}>
                {contact.acf.contact_photo && (
                  <IonThumbnail slot="start">
                    <IonImg src={contact.acf.contact_photo} />
                  </IonThumbnail>
                )}
                <IonLabel>
                  <h2>{contact.acf.first_name} {contact.acf.last_name}</h2>
                  <p>{contact.acf.company}</p>
                  <p><small>{contact.acf.email}</small></p>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Tab3;