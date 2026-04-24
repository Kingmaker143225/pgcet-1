import styles from './Page.module.css'

const dates = [
  { event: 'Commencement of Online Registration', date: 'Oct 01, 2026' },
  { event: 'Last Date for Registration & Fee Payment', date: 'Oct 31, 2026' },
  { event: 'Edit Window for Application Form', date: 'Nov 02 – Nov 05, 2026' },
  { event: 'Release of Hall Tickets', date: 'Nov 15, 2026' },
  { event: 'Examination Date (MBA/MCA)', date: 'Nov 25, 2026' },
  { event: 'Examination Date (M.Tech/M.Arch)', date: 'Nov 26, 2026' },
  { event: 'Provisional Answer Key Release', date: 'Nov 30, 2026' },
  { event: 'Last Date for Objection on Answer Key', date: 'Dec 05, 2026' },
  { event: 'Declaration of Results', date: 'Dec 20, 2026' },
  { event: 'Rank Card Download', date: 'Dec 22, 2026' },
  { event: 'Commencement of Counseling', date: 'Jan 10, 2027' },
]

export default function ImportantDates() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>
          <span className={styles.pageBar} />
          Important Dates
        </h2>
        <div className={styles.card}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {dates.map((row, i) => (
                <tr key={i}>
                  <td>{row.event}</td>
                  <td>{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
