"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Play,
  CheckCircle,
  Circle,
  Moon,
  Sun,
  BookOpen,
  Layers,
  Zap,
  Palette,
  Grid3X3,
  Eye,
  Users,
  ArrowRight,
  Clock,
  Star,
  X,
  Award
} from "lucide-react"

interface Lesson {
  id: string
  title: string
  duration: string
  completed: boolean
  description: string
  videoId?: string
}

interface Module {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  lessons: Lesson[]
  color: string
  gradient: string
}

export default function FigmaTutorial() {
  const [darkMode, setDarkMode] = useState(false)
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set())
  const [activeModule, setActiveModule] = useState("basics")
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const modules: Module[] = [
    {
      id: "basics",
      title: "Basics",
      description: "Master fundamentals",
      icon: <BookOpen className="h-5 w-5" />,
      color: "from-blue-500 to-blue-600",
      gradient: "bg-gradient-to-r from-blue-500 to-blue-600",
      lessons: [
        {
          id: "basics-1",
          title: "Getting Started",
          duration: "8m",
          completed: false,
          description: "Account setup and interface overview",
          videoId: "dXQ7IHkTiMM",
        },
        {
          id: "basics-2",
          title: "Interface Tour",
          duration: "12m",
          completed: false,
          description: "Navigate tools and panels",
          videoId: "FTFaQWZBqQ8",
        },
        {
          id: "basics-3",
          title: "Essential Tools",
          duration: "15m",
          completed: false,
          description: "Shapes, text, and drawing tools",
          videoId: "3q3FV65ZrUs",
        },
        {
          id: "basics-4",
          title: "Layer Management",
          duration: "10m",
          completed: false,
          description: "Organize and structure designs",
          videoId: "wvFd-z7jSaA",
        },
      ],
    },
    {
      id: "design",
      title: "Design",
      description: "UI/UX principles",
      icon: <Palette className="h-5 w-5" />,
      color: "from-purple-500 to-pink-500",
      gradient: "bg-gradient-to-r from-purple-500 to-pink-500",
      lessons: [
        {
          id: "design-1",
          title: "Color Theory",
          duration: "18m",
          completed: false,
          description: "Build effective color palettes",
          videoId: "AvgCkHrcj90",
        },
        {
          id: "design-2",
          title: "Typography",
          duration: "16m",
          completed: false,
          description: "Font hierarchy and spacing",
          videoId: "agbh1wbfJt8",
        },
        {
          id: "design-3",
          title: "Layout Systems",
          duration: "20m",
          completed: false,
          description: "Grids and alignment principles",
          videoId: "n_V_aLqYPI0",
        },
        {
          id: "design-4",
          title: "Visual Hierarchy",
          duration: "14m",
          completed: false,
          description: "Guide user attention effectively",
          videoId: "qZWDJqY27bw",
        },
      ],
    },
    {
      id: "components",
      title: "Components",
      description: "Reusable systems",
      icon: <Layers className="h-5 w-5" />,
      color: "from-green-500 to-emerald-500",
      gradient: "bg-gradient-to-r from-green-500 to-emerald-500",
      lessons: [
        {
          id: "components-1",
          title: "First Component",
          duration: "12m",
          completed: false,
          description: "Create reusable elements",
          videoId: "k74IrUNaJVk",
        },
        {
          id: "components-2",
          title: "Component Variants",
          duration: "16m",
          completed: false,
          description: "Multiple states and options",
          videoId: "y29Xwt9dET0",
        },
        {
          id: "components-3",
          title: "Auto Layout",
          duration: "22m",
          completed: false,
          description: "Responsive component design",
          videoId: "TyaGpGDFczw",
        },
        {
          id: "components-4",
          title: "Design System",
          duration: "25m",
          completed: false,
          description: "Complete system creation",
          videoId: "EK-pHkc5EL4",
        },
      ],
    },
    {
      id: "prototyping",
      title: "Prototyping",
      description: "Interactive designs",
      icon: <Zap className="h-5 w-5" />,
      color: "from-orange-500 to-red-500",
      gradient: "bg-gradient-to-r from-orange-500 to-red-500",
      lessons: [
        {
          id: "prototyping-1",
          title: "Basic Prototyping",
          duration: "14m",
          completed: false,
          description: "Clickable prototypes",
          videoId: "X5qiBwqptek",
        },
        {
          id: "prototyping-2",
          title: "Advanced Interactions",
          duration: "18m",
          completed: false,
          description: "Overlays and smart animate",
          videoId: "6Id4INKEwb8",
        },
        {
          id: "prototyping-3",
          title: "Micro-interactions",
          duration: "16m",
          completed: false,
          description: "Delightful animations",
          videoId: "uDqjIdI4JfA",
        },
        {
          id: "prototyping-4",
          title: "Mobile Prototyping",
          duration: "20m",
          completed: false,
          description: "Touch and gesture interactions",
          videoId: "NtnVaIxiaS0",
        },
      ],
    },
  ]

  const toggleLessonComplete = (lessonId: string) => {
    const newCompleted = new Set(completedLessons)
    if (newCompleted.has(lessonId)) {
      newCompleted.delete(lessonId)
    } else {
      newCompleted.add(lessonId)
    }
    setCompletedLessons(newCompleted)
  }

  const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0)
  const completedCount = completedLessons.size
  const progressPercentage = (completedCount / totalLessons) * 100

  const currentModule = modules.find((m) => m.id === activeModule)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Floating Header */}
      <header className="sticky top-4 z-50 mx-4 mb-8">
        <div className="mx-auto max-w-7xl">
          <div className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border border-white/20 dark:border-slate-700/50 rounded-2xl shadow-2xl shadow-slate-900/10 dark:shadow-black/20">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <Grid3X3 className="h-5 w-5 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900"></div>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                      Figma Mastery
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{completedCount}/{totalLessons} completed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:block">
                    <Progress value={progressPercentage} className="w-24 h-2" />
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setDarkMode(!darkMode)} 
                    className="rounded-xl h-10 w-10 p-0 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
              <Award className="h-4 w-4" />
              Professional Course
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-slate-200 dark:to-white bg-clip-text text-transparent">
              Master Figma
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From zero to professional designer
            </p>
          </div>

          {/* Progress Card */}
          <div className="max-w-sm mx-auto">
            <Card className="backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border-white/20 dark:border-slate-700/50 shadow-xl">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Progress</span>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} className="h-3 bg-slate-200 dark:bg-slate-700" />
                <div className="flex items-center justify-center gap-6 mt-4 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    Interactive
                  </div>
                  <div className="flex items-center gap-1">
                    <Play className="h-4 w-4" />
                    Video Based
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Module Navigation */}
        <Tabs value={activeModule} onValueChange={setActiveModule} className="w-full">
          <div className="mb-8">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto p-2 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 rounded-2xl shadow-lg">
              {modules.map((module) => (
                <TabsTrigger 
                  key={module.id} 
                  value={module.id} 
                  className="flex flex-col items-center gap-2 py-4 px-3 rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-slate-800 data-[state=active]:shadow-lg transition-all duration-200"
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${module.color} text-white shadow-md`}>
                    {module.icon}
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-sm">{module.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">{module.description}</div>
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {modules.map((module) => (
            <TabsContent key={module.id} value={module.id}>
              <div className="grid gap-8 lg:grid-cols-4">
                {/* Module Overview */}
                <div className="lg:col-span-1">
                  <Card className="backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border-white/20 dark:border-slate-700/50 shadow-xl sticky top-24">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${module.color} flex items-center justify-center mb-4 shadow-lg`}>
                        {module.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{module.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-6">{module.description}</p>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Module Progress</span>
                            <span className="text-sm text-slate-500">
                              {module.lessons.filter((l) => completedLessons.has(l.id)).length}/{module.lessons.length}
                            </span>
                          </div>
                          <Progress
                            value={
                              (module.lessons.filter((l) => completedLessons.has(l.id)).length /
                                module.lessons.length) *
                              100
                            }
                            className="h-2"
                          />
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">
                          {module.lessons.reduce((acc, lesson) => {
                            const minutes = parseInt(lesson.duration)
                            return acc + minutes
                          }, 0)}min total
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Lessons Grid */}
                <div className="lg:col-span-3">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {module.lessons.map((lesson, index) => (
                      <Card
                        key={lesson.id}
                        className="group cursor-pointer backdrop-blur-xl bg-white/40 dark:bg-slate-900/40 border-white/20 dark:border-slate-700/50 hover:bg-white/60 dark:hover:bg-slate-900/60 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 overflow-hidden"
                        onClick={() => setSelectedLesson(lesson)}
                      >
                        <CardContent className="p-0">
                          <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                  {lesson.title}
                                </h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                                  {lesson.description}
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  toggleLessonComplete(lesson.id)
                                }}
                                className="rounded-full p-2 h-8 w-8 ml-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                              >
                                {completedLessons.has(lesson.id) ? (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                ) : (
                                  <Circle className="h-4 w-4 text-slate-400" />
                                )}
                              </Button>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {lesson.duration}
                                </Badge>
                                {lesson.videoId && (
                                  <Badge variant="outline" className="text-xs px-2 py-1">
                                    <Play className="h-3 w-3 mr-1" />
                                    Video
                                  </Badge>
                                )}
                              </div>
                              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Resources Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            Essential Resources
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Users className="h-6 w-6" />,
                title: "Community",
                description: "Free templates & resources",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                icon: <Eye className="h-6 w-6" />,
                title: "Free Images",
                description: "Unsplash integration",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                icon: <Zap className="h-6 w-6" />,
                title: "Plugins",
                description: "Workflow enhancers",
                gradient: "from-green-500 to-emerald-500"
              }
            ].map((resource, index) => (
              <Card key={index} className="group backdrop-blur-xl bg-white/40 dark:bg-slate-900/40 border-white/20 dark:border-slate-700/50 hover:bg-white/60 dark:hover:bg-slate-900/60 hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${resource.gradient} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    {resource.icon}
                  </div>
                  <h4 className="font-semibold text-lg mb-2">{resource.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">{resource.description}</p>
                  <Button variant="outline" size="sm" className="rounded-full">
                    Explore
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Lesson Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-5xl max-h-[90vh] backdrop-blur-xl bg-white/95 dark:bg-slate-900/95 border-white/20 dark:border-slate-700/50 shadow-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-200 dark:border-slate-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{selectedLesson.title}</CardTitle>
                  <CardDescription className="mt-2 flex items-center gap-4">
                    <span>{selectedLesson.duration}</span>
                    <span>•</span>
                    <span>{currentModule?.title}</span>
                  </CardDescription>
                </div>
                <Button 
                  variant="ghost" 
                  onClick={() => setSelectedLesson(null)} 
                  className="rounded-full h-10 w-10 p-0"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <div className="grid lg:grid-cols-3 h-[70vh]">
              {/* Video Section */}
              <div className="lg:col-span-2 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                {selectedLesson.videoId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${selectedLesson.videoId}`}
                    title={selectedLesson.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                ) : (
                  <div className="text-center text-slate-500">
                    <Play className="h-16 w-16 mx-auto mb-4" />
                    <p className="text-lg">Video Coming Soon</p>
                  </div>
                )}
              </div>

              {/* Lesson Details */}
              <div className="p-6 bg-white dark:bg-slate-900 overflow-y-auto">
                <h3 className="text-lg font-semibold mb-4">About this lesson</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">{selectedLesson.description}</p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Duration</span>
                    <span className="text-slate-600 dark:text-slate-400">{selectedLesson.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Status</span>
                    <Badge variant={completedLessons.has(selectedLesson.id) ? "default" : "secondary"}>
                      {completedLessons.has(selectedLesson.id) ? "Completed" : "Not Started"}
                    </Badge>
                  </div>
                </div>

                <Button
                  onClick={() => toggleLessonComplete(selectedLesson.id)}
                  className="w-full rounded-xl"
                  variant={completedLessons.has(selectedLesson.id) ? "secondary" : "default"}
                >
                  {completedLessons.has(selectedLesson.id) ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Incomplete
                    </>
                  ) : (
                    <>
                      <Circle className="h-4 w-4 mr-2" />
                      Mark Complete
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}