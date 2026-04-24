import { FileText, Download } from 'lucide-react'
import styles from './Page.module.css'

const downloads = [
  { title: 'PGCET 2026 Application Form (Sample)', size: '0.4 MB' },
  { title: 'Syllabus – MBA Entrance', size: '0.9 MB' },
  { title: 'Syllabus – MCA Entrance', size: '0.8 MB' },
  { title: 'Syllabus – M.E./M.Tech. Entrance', size: '1.2 MB' },
  { title: 'Syllabus – M.Arch. Entrance', size: '0.7 MB' },
  { title: 'Previous Year Question Paper (2025)', size: '3.1 MB' },
  { title: 'Hall Ticket Instructions', size: '0.5 MB' },
  { title: 'Document Checklist for Counseling', size: '0.3 MB' },
]

export default function Downloads() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>
          <span className={styles.pageBar} />
          Downloads
        </h2>
        <div className={styles.fileList}>
          {downloads.map((item, i) => (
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
