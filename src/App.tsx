import React from 'react'
import { SearchInterface } from './components/SearchInterface'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>AI Music Search</h1>
        <p className={styles.subtitle}>Discover music with the power of AI</p>
      </header>
      
      <main className={styles.main}>
        <SearchInterface />
      </main>
      
      <footer className={styles.footer}>
        <p>&copy; 2024 AI Music Search. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App