import styles from './Page.module.css'

export default function Admissions() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>
          <span className={styles.pageBar} />
          Admissions 2026
        </h2>
        <div className={styles.twoCol}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Eligibility Criteria</h3>
            <ul className={styles.list}>
              <li>Bachelor's degree with minimum 50% marks (45% for reserved categories).</li>
              <li>Valid domicile certificate for state quota seats.</li>
              <li>Completion of degree from a recognized university.</li>
            </ul>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Application Process</h3>
            <ol className={styles.numberedList}>
              <li>Online Registration and Profile Creation.</li>
              <li>Filling of Academic and Personal details.</li>
              <li>Uploading of required documents (Photo, Signature).</li>
              <li>Payment of Application Fee.</li>
              <li>Submission and Printing of Application Form.</li>
            </ol>
          </div>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Course-wise Fee Structure</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Course</th>
                <th>General Category</th>
                <th>Reserved Category</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>MBA</td><td>₹650</td><td>₹500</td></tr>
              <tr><td>MCA</td><td>₹650</td><td>₹500</td></tr>
              <tr><td>M.E. / M.Tech.</td><td>₹650</td><td>₹500</td></tr>
              <tr><td>M.Arch.</td><td>₹650</td><td>₹500</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
