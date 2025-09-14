import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'creator@example.com',
    subscriptionTier: 'free', // free, pro, creator
    createdAt: new Date(),
  })

  const [drawings, setDrawings] = useState([])
  const [projects, setProjects] = useState([])

  const addDrawing = (drawing) => {
    const newDrawing = {
      drawingId: Date.now().toString(),
      userId: user.userId,
      fileName: drawing.file.name,
      tags: drawing.tags || [],
      file: drawing.file,
      preview: drawing.preview,
      createdAt: new Date(),
    }
    setDrawings(prev => [...prev, newDrawing])
    return newDrawing
  }

  const updateDrawing = (drawingId, updates) => {
    setDrawings(prev =>
      prev.map(drawing =>
        drawing.drawingId === drawingId
          ? { ...drawing, ...updates }
          : drawing
      )
    )
  }

  const deleteDrawing = (drawingId) => {
    setDrawings(prev => prev.filter(drawing => drawing.drawingId !== drawingId))
  }

  const createProject = (projectData) => {
    const newProject = {
      projectId: Date.now().toString(),
      userId: user.userId,
      projectName: projectData.name,
      drawingOrder: [],
      animationSettings: {
        template: 'slideIn',
        speed: 1,
        loop: true,
      },
      createdAt: new Date(),
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev =>
      prev.map(project =>
        project.projectId === projectId
          ? { ...project, ...updates }
          : project
      )
    )
  }

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(project => project.projectId !== projectId))
  }

  const upgradeSubscription = (tier) => {
    setUser(prev => ({ ...prev, subscriptionTier: tier }))
  }

  const value = {
    user,
    drawings,
    projects,
    addDrawing,
    updateDrawing,
    deleteDrawing,
    createProject,
    updateProject,
    deleteProject,
    upgradeSubscription,
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}