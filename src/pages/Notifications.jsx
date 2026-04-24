import { FileText, Download } from 'lucide-react'
import styles from './Page.module.css'

const notifications = [
  { title: 'Information Bulletin for PGCET 2026', size: '2.4 MB' },
  { title: 'Notification regarding Admission to MBA/MCA/M.Tech', size: '2.4 MB' },
  { title: 'Public Notice: Extension of Application Deadline', size: '1.1 MB' },
  { title: 'Guidelines for Scribe/Compensatory Time', size: '0.8 MB' },
  { title: 'Exam Centre Allocation Notification', size: '1.5 MB' },
  { title: 'Important Instructions for Candidates', size: '0.6 MB' },
]

export default function Notifications() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>
          <span className={styles.pageBar} />
          Official Notifications
        </h2>
        <div className={styles.fileList}>
          {notifications.map((item, i) => (
            <div key={i} className={styles.fileItem}>
              <div className={styles.fileLeft}>
                <FileText size={22} className={styles.fileIcon} />
                <span className={styles.fileName}>{item.title}</span>
              </div>
              <div className={styles.fileRight}>
                <Download size={15} />
                PDF ({item.size})
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
