import styles from '../styles/Contatti.module.css';

const contatti = {
  address: "Via Roma 10, Milano",
  phone: "+39 345 678 9012",
  email: "info@greengarden.it"
};

export default function Contatti() {
  return (
    <div className={styles.container}>
      <h1>Contatti</h1>
      <div className={styles.contactInfo}>
        <p><strong>Indirizzo:</strong> {contatti.address}</p>
        <p><strong>Telefono:</strong> <a href={`tel:${contatti.phone}`}>{contatti.phone}</a></p>
        <p><strong>Email:</strong> <a href={`mailto:${contatti.email}`}>{contatti.email}</a></p>
      </div>
    </div>
  );
}