import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { DashboardView } from './components/DashboardView'
import { ProjectView } from './components/ProjectView'
import { UserProvider } from './contexts/UserContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [currentProject, setCurrentProject] = useState(null)

  const handleViewChange = (view, project = null) => {
    setCurrentView(view)
    setCurrentProject(project)
  }

  return (
    <UserProvider>
      <AppShell currentView={currentView} onViewChange={handleViewChange}>
        {currentView === 'dashboard' && (
          <DashboardView onProjectSelect={(project) => handleViewChange('project', project)} />
        )}
        {currentView === 'project' && (
          <ProjectView 
            project={currentProject} 
            onBack={() => handleViewChange('dashboard')}
          />
        )}
      </AppShell>
    </UserProvider>
  )
}

export default App