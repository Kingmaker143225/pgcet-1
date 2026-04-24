import styles from './Page.module.css'

export default function About() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>
          <span className={styles.pageBar} />
          About PGCET
        </h2>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Overview</h3>
          <p className={styles.text}>
            The Post Graduate Common Entrance Test (PGCET) is a state-level entrance examination conducted by the Government of Karnataka's Examination Authority under the Higher Education Department. It serves as the gateway for admission to postgraduate professional programmes.
          </p>
        </div>
        <div className={styles.twoCol}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Courses Covered</h3>
            <ul className={styles.list}>
              <li>Master of Business Administration (MBA)</li>
              <li>Master of Computer Applications (MCA)</li>
              <li>Master of Engineering (M.E.)</li>
              <li>Master of Technology (M.Tech.)</li>
              <li>Master of Architecture (M.Arch.)</li>
            </ul>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Conducting Authority</h3>
            <p className={styles.text}>
              Karnataka Examination Authority (KEA) under the Department of Higher Education, Government of Karnataka is responsible for conducting PGCET and managing the entire admission process including counseling and seat allotment.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
